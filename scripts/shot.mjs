/**
 * Responsive screenshots, driven over the Chrome DevTools Protocol.
 *
 *   node scripts/shot.mjs <url> [preset|WxH] ...
 *   node scripts/shot.mjs http://localhost:3000/events mobile desktop
 *
 * Chrome's `--window-size` flag cannot produce a viewport narrower than about
 * 485px on Windows — it clamps to the OS minimum window size — so a plain
 * `--screenshot` run silently renders the *desktop* layout and crops it, which
 * makes a phone layout impossible to check. CDP's
 * `Emulation.setDeviceMetricsOverride` sets the real CSS viewport, so this is
 * the only way to see what a phone actually gets.
 *
 * Uses Node's built-in WebSocket — no dependency, nothing to install.
 * Screenshots land in scripts/_shots/ (gitignored).
 */
import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const CHROME =
  process.env.CHROME_PATH ??
  join(
    process.env.LOCALAPPDATA ?? "",
    "Google/Chrome/Application/chrome.exe",
  );

const PRESETS = {
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, mobile: true },
  "mobile-sm": { width: 320, height: 640, deviceScaleFactor: 2, mobile: true },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 2, mobile: true },
  laptop: { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false },
  desktop: { width: 1440, height: 950, deviceScaleFactor: 1, mobile: false },
};

const OUT = "scripts/_shots";
const PORT = 9333;
const PROFILE = join(process.env.TEMP ?? ".", "rupaworks-shot-profile");

const url = process.argv[2] ?? "http://localhost:3000/";
const wanted = process.argv.slice(3);
const sizes = (wanted.length ? wanted : ["mobile", "desktop"]).map((name) => {
  if (PRESETS[name]) return { name, ...PRESETS[name] };
  const m = /^(\d+)x(\d+)$/.exec(name);
  if (!m) throw new Error(`unknown size: ${name}`);
  return {
    name,
    width: +m[1], height: +m[2],
    deviceScaleFactor: 2, mobile: +m[1] < 900,
  };
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function chromeReady() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${PORT}/json/version`);
      if (res.ok) return;
    } catch {}
    await sleep(250);
  }
  throw new Error("Chrome did not expose a debugging port");
}

/** Minimal CDP client over Node's built-in WebSocket. */
function connect(wsUrl) {
  const ws = new WebSocket(wsUrl);
  const pending = new Map();
  let id = 0;
  const ready = new Promise((res, rej) => {
    ws.addEventListener("open", () => res());
    ws.addEventListener("error", rej);
  });
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    const p = pending.get(msg.id);
    if (!p) return;
    pending.delete(msg.id);
    if (msg.error) p.reject(new Error(msg.error.message));
    else p.resolve(msg.result);
  });
  return {
    ready,
    send(method, params = {}) {
      const msgId = ++id;
      return new Promise((resolve, reject) => {
        pending.set(msgId, { resolve, reject });
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    },
    close: () => ws.close(),
  };
}

mkdirSync(OUT, { recursive: true });
rmSync(PROFILE, { recursive: true, force: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  "--disable-gpu",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${PROFILE}`,
  "--no-first-run",
  "--window-size=1400,1000",
  "about:blank",
], { stdio: "ignore" });

try {
  await chromeReady();
  const tab = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: "PUT" })).json();
  const cdp = connect(tab.webSocketDebuggerUrl);
  await cdp.ready;
  await cdp.send("Page.enable");

  for (const size of sizes) {
    await cdp.send("Emulation.setDeviceMetricsOverride", {
      width: size.width,
      height: size.height,
      deviceScaleFactor: size.deviceScaleFactor,
      mobile: size.mobile,
    });
    await cdp.send("Page.navigate", { url });
    await sleep(1800);

    // Walk the page so lazy-loaded images below the fold actually decode,
    // then return to the top before capturing.
    await cdp.send("Runtime.evaluate", {
      expression: `(async () => {
        const step = window.innerHeight;
        for (let y = 0; y < document.body.scrollHeight; y += step) {
          window.scrollTo(0, y);
          await new Promise(r => setTimeout(r, 120));
        }
        window.scrollTo(0, 0);
        await Promise.all([...document.images]
          .filter(i => !i.complete)
          .map(i => new Promise(r => { i.onload = i.onerror = r; })));
      })()`,
      awaitPromise: true,
    });
    await sleep(600);

    const { result } = await cdp.send("Runtime.evaluate", {
      expression: `(() => {
        const d = document.documentElement;
        const over = [...document.querySelectorAll('*')]
          .filter(el => {
            const r = el.getBoundingClientRect();
            // decorative marks are meant to bleed past the edge and are clipped
            return r.width > 0 && r.right > d.clientWidth + 1 &&
                   !el.closest('[aria-hidden="true"]');
          })
          .slice(0, 6)
          .map(el => Math.round(el.getBoundingClientRect().right) + 'px ' + el.tagName + '.' + String(el.className).slice(0, 60));
        return JSON.stringify({ vw: d.clientWidth, scrollW: d.scrollWidth, over });
      })()`,
      returnByValue: true,
    });
    const info = JSON.parse(result.value);
    const bleeds = info.scrollW > info.vw + 1;
    console.log(
      `${size.name.padEnd(10)} vw=${info.vw} scrollW=${info.scrollW}` +
        (bleeds ? "  <-- HORIZONTAL OVERFLOW" : "  ok") +
        (info.over.length ? `\n            ${info.over.join("\n            ")}` : ""),
    );

    const shot = await cdp.send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
    });
    const file = `${OUT}/${size.name}.png`;
    writeFileSync(file, Buffer.from(shot.data, "base64"));
    console.log(`            -> ${file}`);
  }
  cdp.close();
} finally {
  chrome.kill();
}

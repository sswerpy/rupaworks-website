import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/content";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Share card, generated at build time. Brand tokens are inlined as literals
 * here because Satori resolves neither Tailwind classes nor CSS variables —
 * these must stay in step with the @theme block in app/globals.css.
 */
const NAVY = "#0f1a2e";
const LIME = "#c4f000";
const ORANGE = "#f5893f";
const SKY = "#4fa8e0";
const CREAM = "#e8f2d8";

/**
 * Satori cannot fetch by URL during static generation, so the mark is inlined
 * as a data URI read from disk at build time.
 */
const mark = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/logo-mark.png"),
).toString("base64")}`;

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: NAVY,
          padding: 80,
          position: "relative",
        }}
      >
        {/* Starburst accents, drawn as plain divs — Satori has no SVG filters. */}
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 320,
            height: 320,
            borderRadius: 999,
            background: LIME,
            opacity: 0.10,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -40,
            width: 240,
            height: 240,
            borderRadius: 999,
            background: SKY,
            opacity: 0.12,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mark} width={112} height={112} alt="" />
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>
            <span style={{ color: LIME }}>upa</span>
            <span style={{ color: CREAM }}>Works</span>
          </div>
        </div>

        <div style={{ display: "flex", marginTop: 16, fontSize: 48, color: ORANGE }}>
          {site.tagline}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 40,
            fontSize: 28,
            color: CREAM,
            opacity: 0.7,
            maxWidth: 900,
          }}
        >
          Free art workshops for students, run by students — {site.locality},{" "}
          {site.country}
        </div>
      </div>
    ),
    size,
  );
}

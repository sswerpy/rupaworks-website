# ANIMATION-SPEC.md — Scroll & Motion Direction

## Reference

Visual/motion inspiration: [Kage](https://mengto.github.io/kage/) — a chaptered scroll narrative site. **Do not replicate it in full.** Kage runs a live WebGL/Three.js 3D scene behind every section plus 4–5 parallax layers per chapter, which is too heavy for this project and risks jank on lower-end devices/mobile. This spec keeps roughly half or less of Kage's techniques — the two or three effects with the best visual-payoff-to-cost ratio — and explicitly drops the rest.

## What to Build (in scope)

### 1. Two-layer parallax (per section, max)
Use the existing doodle/scribble line art and star-burst PNG assets as parallax elements. Background layer moves slowest, one foreground accent layer moves faster/opposite. That's it — **two layers, not four or five.**
- Implement with Framer Motion `useScroll` + `useTransform`, animating `transform: translateY()` only.
- Do NOT introduce a WebGL/Three.js canvas anywhere in this project.

### 2. Staggered section entrance reveal
As each section scrolls into view, its heading/cards/content fade + slide in with a short stagger between elements (e.g. 60–100ms offset per child).
- Use Framer Motion `whileInView` with `viewport={{ once: true }}` (don't re-trigger every scroll pass — cheaper and less distracting).
- One entrance animation per section — not per individual sub-element beyond the stagger group.

### 3. Thin scroll-progress indicator
A slim fixed bar (2–4px) at the top of the viewport that fills as the user scrolls through the page. Cheap (`scaleX` transform driven by `useScroll`), gives a sense of journey/progress similar to Kage's "raising the mountain temple 0%" counter, without the cost.

## What to Explicitly Skip (out of scope — do not build)

- ❌ Live WebGL/Three.js background scene of any kind
- ❌ More than 2 parallax depth layers per section
- ❌ Chapter/dot side-navigation with active-state tracking
- ❌ Per-scroll re-triggering animations (`once: true` everywhere — animate on first entry only)
- ❌ Animated numeric counters (Kage's "1611 / Hall raised" style stat count-up) — nice but not worth the added complexity for v1
- ❌ Any canvas-based particle or ambient background effect

## Performance Guardrails (non-negotiable, applies to all of the above)

- Animate `transform`/`opacity` only — never `width`/`height`/`top`/`left`
- Every scroll listener must be throttled/passive (Framer Motion's `useScroll` handles this correctly by default — don't hand-roll a custom scroll listener)
- Test on an actual mid-range mobile device or Chrome's CPU throttling (4x slowdown) before considering a section done — not just on a fast desktop
- All motion must degrade gracefully under `prefers-reduced-motion`: parallax layers become static, entrance reveals become instant opacity swaps, progress bar can stay (it's not disorienting motion)
- If a section feels janky even after using only the effects above, cut the parallax on that section entirely before adding any workaround — simpler and static beats laggy and fancy

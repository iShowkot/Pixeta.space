# Pixeta audit — 30 Nov 2026

Audit of the Figma Make export at commit `8316508` (tagged `pre-rebuild` locally), done before the ground-up rebuild. Each finding lists where it was and what the rebuild does about it.

Severity: **Critical** = broken feature, data loss or security hole · **Major** = wrong result or blocks a group of users · **Minor** = polish or edge case.

## 1. Build and project health

| # | Sev | Finding | Fix in rebuild |
|---|-----|---------|----------------|
| 1.1 | Critical | `npm i` (the README's own instruction) fails: `package.json` has invalid alias keys like `"@emotion/react@11.14.0": "npm:…"` (`EINVALIDPACKAGENAME`). Only pnpm could install it. | Clean `package.json`, npm lockfile, `npm ci` in CI. |
| 1.2 | Major | `react` / `react-dom` are only *optional peer* dependencies, not real dependencies. | Proper dependencies. |
| 1.3 | Minor | 127 of 170 source files are unreachable: 48 shadcn/ui components, ~60 Figma imports, `OriginalApp.tsx`, a Supabase edge function that only answers `/health`, and 2.8 MB of unused PNGs. About 40 npm packages are unused (MUI, Emotion, Radix, recharts, react-dnd…). | Removed. |
| 1.4 | Minor | No TypeScript check, tests or CI. The code had type errors (`pixelSize` undefined, `<style jsx>`). | `tsc --noEmit`, Vitest engine tests, GitHub Actions. |
| 1.5 | Minor | `Orbit` font is referenced everywhere, but `fonts.css` is empty, so every label silently falls back to a system sans-serif. | Self-hosted Orbit via `@fontsource/orbit`. |
| 1.6 | Minor | Dozens of emoji `console.log` lines on every render, slider move and download, plus global debug helpers (`window.playMusic`, `fixDropboxUrls`…). | Removed. |

## 2. State and interaction

| # | Sev | Finding | Fix |
|---|-----|---------|-----|
| 2.1 | Critical | `Functions` is declared **inside** `App`, so every state change creates a new component type and React unmounts and remounts the whole control panel. Effects: the grid slider stops after the first step of a drag, the color picker closes after the first color change, and open dropdowns snap shut. `SpaceControl` repeats the pattern with 12 nested components. | All components are module-level. One reducer holds app state. |
| 2.2 | Critical | Side effects (downloads, `setTimeout(processPixelation)`, nested `setDownloadCount`) run **inside `setState` updaters**. That is unsafe and double-fires under React StrictMode or concurrent rendering. | Effects run in handlers and hooks only. |
| 2.3 | Major | Re-pixelation runs on every slider pixel and every color-picker mouse move, with no cancellation. Older results can arrive after newer ones and overwrite them. | Request IDs drop stale results. Work is scheduled per animation frame. |
| 2.4 | Major | You can't pick the same file twice in a row, because the input value is never reset. | Input reset after each pick. |
| 2.5 | Major | Drag and drop only works on the empty canvas. Once a file is loaded, dropping a new one does nothing. | The whole canvas area is always a drop zone. |
| 2.6 | Major | Uploading a photo silently forces grid size to 40, and an SVG uploaded afterward keeps 40. | Photos *suggest* 40 once; the user's slider value is respected afterward. |
| 2.7 | Major | Changing **Colors: N** only changes the number of swatches shown. The palette used for pixelation keeps the old colors until one is edited. | The palette is resized together with the count. |
| 2.8 | Major | Every Space-tab change permanently sets `backgroundColor` to palette color 1. | Background is only set by presets and Fill. |
| 2.9 | Minor | `Ctrl+Shift+I` (the browser DevTools shortcut) toggles a leftover "IMMUTABLE MODE" debug state. | Removed. |
| 2.10 | Minor | Export buttons (PNG/JPEG/GIF/Copy) and the about/how-to links toggle a sticky "active" green state on each click. | Buttons are plain actions. |

## 3. Pixelation engine

| # | Sev | Finding | Fix |
|---|-----|---------|-----|
| 3.1 | Critical | SVGs without `width`/`height` (common for icons) can load at 0×0 in some browsers. Aspect ratio becomes `NaN` and `getImageData` throws. | Intrinsic size comes from `viewBox`, with a 512 fallback. |
| 3.2 | Critical | Clearing all swatches gives an empty palette, and `findClosestColor` crashes on `undefined`. | An empty palette keeps original colors (pixelate only). |
| 3.3 | Major | Pixels with alpha 1–49 skip quantization and keep their **original** colors. That's the faint gray/pink fringe around results. | Alpha is thresholded at 50%. Every visible pixel is a palette color. |
| 3.4 | Major | In "replace" mode the background is painted first and then **quantized**. The Alien preset's light-blue background turns green. | Background is applied after quantizing and never recolored. |
| 3.5 | Major | "Remove Transparency" does nothing (transparent pixels stay transparent). "Fill with White" fills with palette color 1. | Fill uses white or the preset background. Remove flattens onto white and quantizes. |
| 3.6 | Major | Color parsing ignores 3-digit hex, `rgb()` and decimal `hsl()`, so those colors become black. | Full parser, unit-tested. |
| 3.7 | Minor | Unknown shape falls back to `fillRect(…, pixelSize, pixelSize)`, where `pixelSize` is undefined (a ReferenceError). | Exhaustive shape switch. |
| 3.8 | Minor | Gradient and smart transparency modes normalize by `gridSize` instead of the real width/height. They're also unreachable from the UI. | Removed. |
| 3.9 | Minor | Preview canvas ignores `devicePixelRatio`, so it looks blurry on Retina screens. | DPR-aware. |

## 4. Export

| # | Sev | Finding | Fix |
|---|-----|---------|-----|
| 4.1 | Major | The size selector (Original, 16, 32, 64, 128) isn't connected. PNG/JPEG/GIF are always 512px and SVG is always 400px. | Size applies to all formats. "Original" uses the source's size. |
| 4.2 | Major | JPEG export of transparent art comes out with a **black** background. | Flattened onto the fill color or white. |
| 4.3 | Major | The GIF worker is fetched from jsDelivr at runtime. Offline, or behind CSP, encoding falls back to the main thread or fails. | Worker bundled with the app. |
| 4.4 | Major | GIF "pulse" and "drift" effects do nothing, because `putImageData` ignores `globalAlpha` and transforms. Glitter and flicker use `Math.random()`, so the GIF doesn't loop cleanly. | Shared deterministic frame painter for preview and GIF. |
| 4.5 | Major | After a GIF downloads, the toast says "SVG Copied to your clipboard". | Correct per-action messages. |
| 4.6 | Minor | `URL.revokeObjectURL` runs right after `a.click()` with the anchor not in the DOM, which fails in Firefox and older Safari. | Anchor attached; revoke deferred. |
| 4.7 | Minor | SVG export writes `rgba()` on every pixel. | Hex fill plus `fill-opacity` only when needed. |

## 5. Security

| # | Sev | Finding | Fix |
|---|-----|---------|-----|
| 5.1 | Critical | Uploaded SVG is injected with `dangerouslySetInnerHTML`. `<script>`, `onload=` and `<foreignObject>` in a file **run in the page** (XSS). The SVG's own `<style>` also leaks into the app's CSS. | SVG is sanitized and shown through `<img src=blob:>`, which never runs scripts. |
| 5.2 | Minor | "Say Hello" uses `window.open` without `noopener`. | Real link with `rel="noopener noreferrer"`. |

## 6. Accessibility (WCAG 2.2 AA)

| # | Sev | Criterion | Finding | Fix |
|---|-----|-----------|---------|-----|
| 6.1 | Critical | 2.1.1 Keyboard | Only 7 elements can be focused. Tabs, presets, Surprise me, the grid slider, all four Space dropdowns, the shape picker, color swatches, the empty upload area and the hue/saturation picker are `<div onClick>`, so none of them work by keyboard. | Native buttons, ARIA tabs, listbox, slider and radio-group patterns with arrow keys. |
| 6.2 | Critical | 4.1.2 Name, Role, Value | Nothing announces state: tabs, selected preset, grid value, dropdown values, shape, sound on/off. The sound button has no name. | Roles, names and `aria-*` state on every control. |
| 6.3 | Critical | 2.3.1 Three Flashes | "Electric Flicker" flashes about 6.7 times a second (SVG `0.15s`) and is on by default in the Electric preset. | Slowed to at most 1 flash a second, low contrast. |
| 6.4 | Major | 1.3.4 Orientation | Portrait phones get the whole app rotated 90°, which forces landscape. | Stacked layout in portrait, nothing rotated. |
| 6.5 | Major | 1.4.3 Contrast | `#5b5b5b` text on black is about 3.1:1, `#4d4d56` about 2.5:1, and toast green `#108317` on `#192123` about 3.4:1. All need 4.5:1. | Brightened to ≥4.5:1, keeping the same hues. |
| 6.6 | Major | 2.4.7 / 2.4.11 Focus | Links blur themselves on mouse-down and nothing has a focus style. | Visible green focus ring on everything. |
| 6.7 | Major | 2.2.2 Pause, Stop, Hide | Starfield, frequency bars, coordinates, typing prompt and preview animation run forever, and `prefers-reduced-motion` is ignored. | Reduced motion respected. The preview has a pause control. |
| 6.8 | Major | 4.1.2 / 2.4.3 | About and How-to aren't dialogs: no `role="dialog"`, no focus move or trap, focus isn't returned. Text appears letter by letter, and the action button stays hidden for 8+ seconds. | Accessible modal dialog. Full text is available to screen readers immediately. |
| 6.9 | Major | 1.1.1 Non-text | The pixelated result canvas and the uploaded image have no useful text alternative. | Labelled images with live status. |
| 6.10 | Major | 4.1.3 Status | "Processing…", errors and GIF progress aren't announced. | Polite live region. Progress uses `role="progressbar"`. |
| 6.11 | Major | 2.5.8 Target Size | Sound toggle is 16×16, shape options 18×18, and the swatch clear button is 16×16 and only appears on hover. | At least 24×24. Clear is also reachable by keyboard (Delete). |
| 6.12 | Minor | 3.1.1 / content | Typo "pixelete", and the How-to text is wrong: it says grid 8–80 (it's 8–160), "Cross" shape (doesn't exist), "up to 8 colors" (max 4), and Transparency/Quality option names that don't match the menus. | Copy corrected. |
| 6.13 | Minor | 1.4.2 Audio | Music start is retried at 0.5s, 1.5s, 3s and 5s, even when sound is off (stale closure). | Music only starts on the first interaction when sound is on. The preference is remembered. |

## 7. Layout

| # | Sev | Finding | Fix |
|---|-----|---------|-----|
| 7.1 | Major | The 1280×720 stage is shifted up 128px inside `overflow:hidden`. On 1366×768 and smaller laptop screens the top is cut off and can't be scrolled to. | Stage scales to fit the viewport. |
| 7.2 | Minor | The "upload something" prompt is clipped at 267px and only ever shows "< upload som". | Container sized to fit the text. |
| 7.3 | Minor | The shape picker is flipped with `scale-y(-1)`, so the triangle and star icons render upside down relative to the output. | Same visual order, icons drawn as exported. |

# Pixeta

Turn any SVG icon or image into pixel art, right in the browser. Pick a grid size, palette, pixel shape, background and ambient animation, then export SVG, PNG, JPEG, animated GIF, or copy the SVG code. Nothing is uploaded anywhere.

**Live:** https://ishowkot.github.io/pixeta/

## Develop

```bash
npm install
npm run dev        # http://localhost:5173/pixeta/
npm test           # engine + state unit tests (Vitest)
npm run build      # typecheck + production build → dist/
```

## How it's built

- **Vite + React 18 + TypeScript**, Tailwind CSS v4, self-hosted Orbit font.
- `src/lib/` is the engine: plain functions you can test without a browser.
  - `quantize.ts` maps sampled pixels onto the palette (brightness bands) and applies the background mode.
  - `svg.ts`, `render.ts`, `animate.ts`, `export.ts` turn the grid into SVG, canvas, animation frames and files.
  - `gif.worker.ts` encodes GIFs off the main thread with an exact palette (via `gifenc`).
  - `source.ts` loads files and sanitises SVGs. They're shown through `<img>`, which never runs scripts.
- `src/state/store.tsx` is a single reducer. The result is derived from state, so it can't go stale.
- `src/components/` is the UI, rebuilt from the Figma design with accessible markup: tabs, listbox, slider, radio group, modal dialogs and live announcements.

## Accessibility

Targets WCAG 2.2 AA. Everything works by keyboard, text meets 4.5:1 contrast (checked in `engine.test.ts`), reduced motion is respected, and animations never flash more than once a second. Phones get a stacked layout instead of a forced rotation. See [docs/AUDIT.md](docs/AUDIT.md) for the full audit this rebuild fixes.

## Deploy

Every push to `main` runs tests, builds, and publishes to GitHub Pages (`.github/workflows/deploy.yml`). One-time setup: **Settings → Pages → Source: GitHub Actions**.

Custom domain later: add `public/CNAME` containing `pixeta.space`, set `PIXETA_BASE: /` in the workflow, and point the domain's DNS at GitHub Pages.

## Design

Original design: [Figma – Pixeta.space](https://www.figma.com/design/0RSNdWuh49CtlVjHFHFTkb/Pixeta.space)

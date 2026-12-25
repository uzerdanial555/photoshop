# PhotosbyDan photo editor

A simple photo editor that runs entirely in your browser. Photos are never uploaded.

- 12 filters and 4 one-tap looks
- Touch-ups: spots, skin, eyes, under-eyes, shine, teeth
- Makeup: contour, blush, lips, brows, eyeshadow, eyeliner, lashes
- Face finding (up to 30 faces) with one-tap touch-up and per-face fixes; no reshaping
- Glow effect, adjustments, crop, rotate, zoom
- Undo, compare, and full-size JPEG or PNG export
- Installs as a home screen app and opens offline

## Run it

Open `index.html` in a browser. There is nothing to install or build.

Face finding needs the web version (for example Vercel, or `python3 -m http.server`): it downloads about 18 MB from `vendor/` when you first press Find faces. Opened by double-click, everything else works.
The files in `vendor/` are cached for a year and requested with `?v=1.5.0`; change that version in `index.html` if you replace them.

Once opened from a website, the editor is kept for offline use by `sw.js`. Face finding works offline after its first download. If you change an icon or `manifest.webmanifest`, raise the number in `PAGE` in `sw.js`.

## Deploy to Vercel

Import this repository in Vercel and press Deploy. The settings are in `vercel.json`; no environment variables are needed.

## Tests

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/tests/>. All test images are generated in the page.

HEIC photos open only in browsers that support them, such as Safari.

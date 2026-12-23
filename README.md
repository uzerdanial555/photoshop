# Photo editor

A simple photo editor that runs entirely in your browser. Photos are never uploaded.

- 12 filters and 4 one-tap looks
- Touch-ups: spots, skin, eyes, under-eyes, shine, teeth
- Makeup: contour, blush, lips, brows
- Light effect, adjustments, crop, rotate, zoom
- Undo, compare, and full-size JPEG or PNG export

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Deploy to Vercel

Import this repository in Vercel and press Deploy. The settings are in `vercel.json`; no environment variables are needed.

## Tests

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000/tests/>. All test images are generated in the page.

HEIC photos open only in browsers that support them, such as Safari.

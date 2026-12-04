# Sreenand TP — Portfolio

A fast, zero-build static portfolio made for GitHub Pages. No Node, no Bun, no build step: the files in this folder are exactly what gets served.

## Publish on GitHub Pages

1. Create a GitHub repository (use `<your-username>.github.io` for a root address, or any name for `<your-username>.github.io/<repo>/`).
2. Upload **everything in this folder** to the repository root (extract the ZIP first, then upload the files — `index.html` must be at the top level). Keep the hidden `.nojekyll` file.
3. Go to **Settings → Pages**, set **Source** to **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. After a minute your site is live at the address shown on that page.

All paths are relative, so it works on both root and project-style addresses.

## Edit the content

- Text, skills and links: `index.html`
- Colours and layout: `assets/css/style.css` (colour tokens are at the top)
- Theme toggle and animations: `assets/js/main.js`
- Photo: replace `assets/img/portrait.webp` and `assets/img/portrait.png` (keep both; the PNG is the fallback for old browsers)

## Preview locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

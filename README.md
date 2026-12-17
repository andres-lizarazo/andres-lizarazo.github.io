# andres-lizarazo.github.io

Personal site of Andrés Lizarazo, BI & Analytics Manager in Bogotá: https://andres-lizarazo.github.io/

A single static page in English and Spanish. No build step and no external requests: the fonts are served from this repo.

## Files

| File | What it holds |
|---|---|
| `index.html` | The page, with the English copy |
| `scripts.js` | The Spanish copy, the language switch, and the current section in the nav |
| `style.css` | Fonts, color tokens (light and dark), and layout |
| `404.html` | The page GitHub Pages shows for a missing path |
| `favicon.svg` | The tab icon |
| `fonts/` | Source Serif 4 and IBM Plex Sans, under the SIL Open Font License |

## Editing the copy

Every translatable element in `index.html` has a `data-i18n` key. The English text is the element's own content, and the Spanish text is the entry with the same key in `ES` in `scripts.js`. When you add or rename a key, change both files.

The language follows the visitor's choice, saved in the browser, or else the browser's language.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

GitHub Pages publishes the `main` branch from the repository root. A push to `main` updates the live site.

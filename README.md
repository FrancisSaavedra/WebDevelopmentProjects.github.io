# Web Experiments

The project archive behind [francissaavedra.github.io](https://francissaavedra.github.io/): a shared home for small web builds and fan-made game interfaces.

## Entries

- **WBACT1** — now an alias that redirects into WBACT2.
- **WBACT2** — the Final Fantasy VII character index and dossier pages for Sephiroth, Cloud, and Tifa.
- **WBACT3** — the Elden Ring Codex, a live browser for bosses, weapons, armor, items, and more from the Elden Ring Fan API.

The root `index.html` now redirects to the Web Worlds index inside [francissaavedra.github.io](https://francissaavedra.github.io/#worlds). WBACT1 and WBACT2 are presented there as one FFVII entry.

## Stack

Static HTML, CSS, and JavaScript. No framework, build step, or package install is required. The shared design system lives in `assets/chrome.css`; shared reveal helpers live in `assets/chrome.js`. Fonts are self-hosted in `assets/fonts/`.

`PRODUCT.md` records the product truth and `DESIGN.md` records the visual system.

## Run locally

```powershell
python -m http.server 4174
```

Then open <http://127.0.0.1:4174>.

## Deploy

This repository is already a GitHub Pages site at `https://francissaavedra.github.io/WebDevelopmentProjects.github.io/`. Push to the default branch (`main`) and Pages serves the files directly. Keep the existing folder names (`WBACT1`, `WBACT2`, `WBACT3`) so shared links continue to work.

## Content notes

- Final Fantasy VII characters and artwork belong to Square Enix.
- Elden Ring data comes from the [Elden Ring Fan API](https://eldenring.fanapis.com/); this is an unofficial fan project, not affiliated with FromSoftware or Bandai Namco.
- Missing artwork is represented by a labelled placeholder rather than an invented asset.

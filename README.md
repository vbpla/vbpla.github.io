# Víctor Bresó Pla — Personal academic website

A simple, responsive, static research website inspired by the clear, text-first approach of johannbrehmer.de and spinjo.github.io.

## Contents

- `index.html`: About, research topics, publication list, CV, and contact information.
- `styles.css`: Site design and responsive layout.
- `script.js`: Optional publication-category filtering (the page itself remains readable without JavaScript).
- `cv.pdf`: Downloadable CV built from the latest CV source provided in this conversation.
- `cv.tex`: Editable LaTeX source for `cv.pdf`.
- `favicon.svg`: Minimal VB site icon.

The site requires no frameworks, JavaScript packages, databases, API keys, cookies, or paid hosting.

## Preview locally

Double-click `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Publish with GitHub Pages

1. On GitHub, create a **public** repository named `vbpla.github.io` (matching the existing GitHub username `vbpla`).
2. Upload the files in this folder **to the repository root** (not a nested directory) and commit them to the `main` branch.
3. In the repository, go to **Settings > Pages**. Set **Build and deployment > Source** to **Deploy from a branch**, branch `main`, directory `/(root)`; save.
4. Once GitHub finishes deployment, the site should be available at **https://vbpla.github.io/**.

This does not modify the GitHub account or publish anything automatically.

## Editing

- Update the bio and research directions directly in `index.html`.
- To add a publication, duplicate a `<article class="publication" ...>` block in `index.html`, update the year, title, authors, venue, links, and `data-tags` (`methods`, `theory`, `agents`, `physics`), and update the count in the "All" filter button.
- To update your CV, edit `cv.tex` and run `pdflatex -interaction=nonstopmode cv.tex` (usually twice). Replace `cv.pdf` with the resulting PDF.
- If you later want a portrait, the right-hand hero box can be replaced with an image. No photograph was assumed or sourced for this version.
- Email, Google Scholar, and GitHub links came from the CV you supplied. The page does not expose your phone number.
- The publication list currently includes the **13 papers** in your most recent supplied CV; it is manually maintained. Google Scholar is linked as the automatically updating version.

## CV provenance / edits

`cv.tex` is based on the latest CV LaTeX you provided (December 4, 2026). Only obvious typographical corrections were made to its text: "as least as ... available of training data" → "as little as 10% of the available training data", "integral study" → "systematic study", "Github" → "GitHub", and the NeurIPS 2024 proceedings volume → 37. No substantive research claims were added.

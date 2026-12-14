# Tianyi Lyu · 吕天一

[English](https://tianyilyu.github.io/?lang=en) · [简体中文](https://tianyilyu.github.io/?lang=zh) · [Gradient experiment](https://tianyilyu.github.io/?lang=en#trace) · [GitHub profile](https://github.com/tianyilyu)

My personal site covers LLM pretraining data, training dynamics and the open-source tools I use. It runs on static HTML, CSS and JavaScript with system fonts. No build step, tracking scripts or third-party runtime dependencies.

## Local preview

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/). GitHub Pages serves the root of `main` directly.

## Reading and sharing

- Use `?lang=en` or `?lang=zh` to share a language. An explicit link takes precedence over the saved language for that visit. The language switch updates the URL and the selected public CV.
- Link directly to `#paper`, `#trace`, `#projects`, `#experience` or `#education`. The gradient example uses three synthetic scalar contributions with equal weights. Move the slider to see how opposing contributions cancel.
- Each internship opens with a short story. Expand the technical details with a click or the keyboard, even with JavaScript disabled. Switching languages keeps the open sections in place.
- The first visit opens the page directly. The optional [typing intro](https://tianyilyu.github.io/?intro=1) skips playback for section links and reduced motion. Click the glasses cat to cycle through its statuses.
- The theme follows the system until manually selected. If browser storage is unavailable, the controls still work for the current page. With JavaScript disabled, English content and both public CVs remain available.

## Terminal

Press `/` or use the `>_` button. Try `trace`, `cat` or `help`. Tab completes a prefix. Up and Down recall commands and restore unfinished input. Escape, the backdrop and the close button dismiss the dialog.

| Command | Action |
| --- | --- |
| `help`, `hint` | List commands or see a few suggestions |
| `whoami`, `focus` | Show my background or research interests |
| `paper` | Open the InfiX-V1 paper, contributor list or model weights |
| `trace` | See a worked example and jump to the interactive version |
| `projects`, `experience` | Browse projects or internships |
| `links`, `cv` | Find contact links or both public résumé PDFs |
| `cat` | Change the glasses cat’s status |
| `lang [en\|zh]` | Toggle or select the language |
| `theme [light\|dark]` | Toggle or select the theme |
| `clear`, `close` | Clear the output or close the terminal |

## Maintenance

The English page in `index.html` supplies the default copy. Pair its `data-i18n` keys with Chinese text in `app.js`. Terminal-only strings live in `app.js` and both themes use `styles.css`. Update asset query versions when changing the script or stylesheet.

The [share card](assets/share.png) uses a 1200 × 630 PNG. Edit [the SVG source](assets/share.svg) and export at the same size. The lettering uses local fonts, so check the blue dot over the first **i** in Tianyi before updating both image URLs and their version in `index.html`.

Only sanitized, public PDFs belong in `assets/`. Check both rendered pages, extracted text, metadata and link targets before replacing a CV. Keep private contact details and source files outside the repository.

The optional browser check needs Python and Playwright with Chromium. It starts and stops its own loopback server. Run it from a virtual environment.

```sh
python -m pip install playwright
python -m playwright install chromium
python tests/smoke.py
```

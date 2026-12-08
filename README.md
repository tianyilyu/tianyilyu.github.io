# Tianyi Lyu

A bilingual personal website at [tianyilyu.github.io](https://tianyilyu.github.io), covering pretraining data, LLM infrastructure, research, and open-source work.

Plain HTML, CSS, and JavaScript with system fonts and no external dependencies or build step.

## Run locally

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open `http://127.0.0.1:8000`.

## Controls

- **EN / 中文** switches all interface copy and saves the language preference. Project names, organizations, and the report title retain their original names.
- **Light / Dark** switches the theme and saves the preference. The initial theme follows the system setting; system changes remain active until a theme is explicitly selected.
- **>_** or **/** opens the terminal. Escape, the close button, a backdrop click, or `close` closes it.
- The first visit per session opens a 1.65-second typing intro. **Enter page →** dismisses it immediately; typing completes the sequence. Closing points to the header terminal control for 2.2 seconds. Reduced motion skips the intro; mobile intro opening leaves the keyboard closed. Use `?intro=1` to replay it.
- The glasses-cat avatar and its status pill cycle through three bilingual statuses. The avatar blinks and tilts with reduced-motion support.
- **CV / 简历** opens the public résumé PDF in the selected language.
- **Tab** completes a command prefix. Up and Down navigate command history and restore an unfinished command.

| Command | Action |
| --- | --- |
| `help` | List available commands |
| `whoami` | Show a short introduction |
| `paper` | Show the InfiX-V1 report and model links |
| `projects` | Show the two open-source projects |
| `experience` | Show internship roles and dates |
| `links` | Show GitHub, arXiv, LinkedIn, and email |
| `cv` | Open links to both English and Chinese résumé PDFs |
| `lang [en|zh]` | Toggle the language or select it explicitly |
| `theme [light|dark]` | Toggle the theme or select it explicitly |
| `clear` | Clear terminal output; keep command history |
| `close` | Close the terminal and restore focus |

## Files

- `index.html` — semantic page, metadata, and terminal dialog.
- `styles.css` — responsive layout, themes, focus states, and reduced-motion support.
- `app.js` — translations, saved preferences, and terminal interactions.
- `favicon.svg` — theme-adaptive glasses-cat mascot.
- `assets/Tianyi-Lyu-CV.pdf`, `assets/Tianyi-Lyu-CV-ZH.pdf` — public résumé PDFs.
- `.nojekyll` — direct static serving on GitHub Pages.

Edit English and Chinese copy together in `app.js`. Keep the default English markup in `index.html` synchronized for readers without JavaScript.

## Publish

Use GitHub Pages **Deploy from a branch**, with **main** and **/ (root)**. The repository is ready for direct static hosting; publication is a separate manual step.

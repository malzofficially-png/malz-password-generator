![Password generator by MALZ OFFICIAL](assets/banner.svg)

# Password generator

Generate random passwords locally using Web Crypto.

[Open live demo](https://malzofficially-png.github.io/malz-password-generator/) · [Mobile screenshot](https://malzofficially-png.github.io/malz-password-generator/screenshots/mobile.png) · [Build status](https://github.com/malzofficially-png/malz-password-generator/actions)

![Desktop screenshot from Chrome](https://malzofficially-png.github.io/malz-password-generator/screenshots/desktop.png)

## Features

- Select one or more character sets, adjust the length and copy the result.
- Every selected group is required.
- Switch between light and dark themes. The browser remembers your choice.
- Use the same tool on a phone, tablet or desktop.

## Tech stack

HTML, CSS and JavaScript with Web Crypto and the Clipboard API. No build step is required.

## Installation

```sh
git clone https://github.com/malzofficially-png/malz-password-generator.git
cd malz-password-generator
python3 -m http.server 8000
```

Open [localhost](http://localhost:8000/) in a modern browser.

## Usage

Select one or more character sets, adjust the length and copy the result. Every selected group is required. Rejection sampling avoids modulo bias and discards candidates missing a required group. Generated values are never persisted. Clipboard access may require HTTPS.

## Folder structure

| Path | Purpose |
| --- | --- |
| `index.html` | Accessible markup, search and social metadata |
| `css/` | Color themes, motion and responsive layout |
| `js/` | Interactions and application logic |
| `assets/` | Original SVG artwork, icon and banner |
| `tests/` | Playwright browser checks |
| `.github/workflows/` | Tests and GitHub Pages deployment |
| `screenshots/` | Generated during deployment by headless Chrome |

## Tests and deployment

Install Node.js 22 and Google Chrome. From the project root, run

```sh
npm install --no-save --ignore-scripts playwright-core@1.55.0
CHROME=$(command -v google-chrome) node tests/browser.cjs
```

Set `CHROME` to the local browser executable if it is installed elsewhere. The workflow checks four viewport widths and both themes. On a successful push to `main`, it deploys the app and screenshots to GitHub Pages with the source set to GitHub Actions.

## License and author

[MIT](LICENSE) · [MALZ OFFICIAL](https://github.com/malzofficially-png).

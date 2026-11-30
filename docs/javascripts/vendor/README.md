# PDF export browser dependencies

These local distributions keep PDF export available without loading JavaScript from a CDN at export time.

| File | Version | Browser global | Upstream |
| --- | --- | --- | --- |
| `html-to-image-1.11.13.js` | 1.11.13 | `htmlToImage` | https://github.com/bubkoo/html-to-image |
| `jspdf-4.2.1.umd.min.js` | 4.2.1 | `jspdf.jsPDF` | https://github.com/parallax/jsPDF |

Downloads were obtained from the official npm package distributions through jsDelivr:

- https://cdn.jsdelivr.net/npm/html-to-image@1.11.13/dist/html-to-image.js
- https://cdn.jsdelivr.net/npm/html-to-image@1.11.13/LICENSE
- https://cdn.jsdelivr.net/npm/jspdf@4.2.1/dist/jspdf.umd.min.js
- https://cdn.jsdelivr.net/npm/jspdf@4.2.1/LICENSE

Both projects use the MIT license; see the adjacent license files.

SHA-256:

```text
a90b42909d80964269ef6d5f3d1e4a5a7e2a4c263a5d2a76a9e7151901343262  html-to-image-1.11.13.js
e6551fcdc32f09d6853b2c5126d18d01d9447e0da618a41a11ebeee0f6c20d54  jspdf-4.2.1.umd.min.js
```

The exporter uses only `getFontEmbedCSS`. It preserves the original CSS and DOM
for page rendering, avoiding computed-style cloning and font-size rounding.
Do not pass `preferredFontFormat`: the local font CSS already uses WOFF2, and
the upstream format filter can discard adjacent font-face sources.

## Export font assets

- `katex/katex.min.css`: KaTeX 0.16.11 distribution CSS, with its font-face sources reduced to local WOFF2 files. All 20 font files are in `katex/fonts/`. Source package: https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/ ; MIT license: `katex/LICENSE.txt`.
- `fonts.css`: local Fira Sans declarations for regular 400, bold 700 and italic 400, including the seven Unicode subsets supplied by Google Fonts v18. All 21 WOFF2 files are in `fonts/`; license: `fonts/FiraSans-OFL.txt`.
- Google Fonts source request: https://fonts.googleapis.com/css2?family=Fira+Sans:ital,wght@0,400;0,700;1,400&display=swap (modern-browser WOFF2 response). Font URLs were rewritten to adjacent local files.

The export frame can load these two stylesheets without cross-origin stylesheet or font embedding access.

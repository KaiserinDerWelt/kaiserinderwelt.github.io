# Personal website

Static site for GitHub Pages: plain HTML, CSS and three small scripts. No build step, one external request: GoatCounter for anonymous visitor statistics.

| Path | Content |
| --- | --- |
| `index.html` | German page (main language) |
| `en/index.html` | English page |
| `es/index.html` | Spanish page |
| `assets/style.css` | Styles for all pages |
| `assets/menu.js` | Mobile menu |
| `assets/counter.js` | Public visit counter in the footer |
| `assets/slip.js` | Approve/reject step on the routing slip |
| `assets/pug-de.svg`, `assets/pug-mx.svg` | Puggita: Bavarian on the German page, Mexican on the English and Spanish pages |
| `assets/fonts/` | Big Shoulders and Hanken Grotesk (SIL Open Font License), self-hosted |

Every text change must be made in all three HTML files.

When `style.css`, `menu.js`, `slip.js` or `counter.js` changes, raise the `?v=` number in all three HTML files. Otherwise browsers
can combine the new page with an old cached file.

Preview: `python3 -m http.server`, then open http://localhost:8000/

<p align="center"><a href="https://zaimzamzuri.my/"><picture><source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme: dark)" srcset=".github/readme/film-dark-still.webp"><source media="(prefers-reduced-motion: reduce)" srcset=".github/readme/film-light-still.webp"><source media="(prefers-color-scheme: dark)" srcset=".github/readme/film-dark.webp"><img src=".github/readme/film-light.webp" width="830" alt="Build it. Launch it. Own it. A short film: somebody names an idea My Shop. It runs on their own PC, gets sign-in, plans and a store, goes online at its own address, and makes its first sale."></picture></a></p>

# zaimzamzuri.my

The front page of nine free, open-source tools. You give an idea a name, and it goes through all of them: **[play with it](https://zaimzamzuri.my/)**.

## How it works

- `index.html` is the page, `style.css` its look in light and dark, `play.js` everything you can play with. Each tool has a chapter: a small demo, its measured figures, real screenshots and a way to its own page. No framework, no build step, no cookies, and nothing is loaded from anyone else.
- What a visitor types stays in the page. The figures in the small demos are examples.
- `features/` searches the features of all nine tools. It reads them live from each tool's own page, so it is never out of date. The lists of OLED Saver and DNS Picker are in `features/find.js`.
- After changing a question, run `python tools/faq.py`. It rewrites the questions for search engines from the page.
- `robots.txt` lists the sitemap of every tool, because search engines read it only here.
- The font is Figtree, under the SIL Open Font License.

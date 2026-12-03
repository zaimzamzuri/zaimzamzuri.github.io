# zaimzamzuri.github.io

The home page for my free, open-source tools, at **https://zaimzamzuri.github.io**:

- [Project OWN (Open Web Node)](https://zaimzamzuri.github.io/project-own/): a free server control panel for Debian and Ubuntu
- [OWN DevKit](https://zaimzamzuri.github.io/own-devkit/): a portable local web development environment for Windows
- [LaunchX](https://zaimzamzuri.github.io/launch-x/): a free SaaS starter in plain PHP
- [Riftline](https://zaimzamzuri.github.io/riftline/): lower your game ping, free
- [OLED Saver](https://zaimzamzuri.github.io/oled-saver/): burn-in protection for just your OLED
- [DNS Picker](https://zaimzamzuri.github.io/dns-picker/): the fastest DNS for your Windows PC

## How the page works

- `index.html` is the whole page: a newspaper front page in a day and a night edition, with the fonts in `fonts/` (Fraunces, Newsreader and Courier Prime, under the SIL Open Font License) and nothing loaded from anywhere else.
- **The index** (page 9) reads each tool's feature list live from that tool's own page on this site, so it never goes out of date. OLED Saver's and DNS Picker's lists are in the page itself, from their READMEs.
- After changing a question or an answer under **Letters**, run `python tools/faq.py`: it rewrites the FAQ data for search engines from the page.
- `img/social.png` is the picture shown when the page is shared, taken at 1200x630 from `social.html`.

It also holds `robots.txt`, which lists every project's sitemap for search engines (they read it only at the root of the address).

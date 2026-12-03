<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/masthead-dark.svg">
  <img src=".github/readme/masthead-light.svg" width="830" alt="zaimzamzuri. Free and open source: Windows, Linux servers, PHP. No accounts, no ads, no tracking. Six tools, every feature free. Build it. Launch it. Own it.">
</picture>

The front page for six free, open-source tools, printed in a day and a night edition: **[zaimzamzuri.github.io](https://zaimzamzuri.github.io)**

<a href="https://zaimzamzuri.github.io"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/readme/front-dark.webp"><img src=".github/readme/front-light.webp" width="830" alt="The front page of zaimzamzuri.github.io: the zaimzamzuri. nameplate, the headline Build it. Launch it. Own it., a deck about six free tools that ask no one to sign up, and the Inside column listing its eleven pages."></picture></a>

## Inside this edition

| | Tool | What it does for you |
|:--|:--|:--|
| **I** | [Project OWN (Open Web Node)](https://zaimzamzuri.github.io/project-own/) | A free control panel that turns a Debian or Ubuntu server into your own host |
| **II** | [OWN DevKit](https://zaimzamzuri.github.io/own-devkit/) | A portable local web development environment for Windows |
| **III** | [LaunchX](https://zaimzamzuri.github.io/launch-x/) | A finished SaaS starter in plain PHP |
| **IV** | [Riftline](https://zaimzamzuri.github.io/riftline/) | Lower your game ping, free |
| **V** | [OLED Saver](https://zaimzamzuri.github.io/oled-saver/) | Burn-in protection for just your OLED |
| **VI** | [DNS Picker](https://zaimzamzuri.github.io/dns-picker/) | The fastest DNS for your Windows PC, measured |

## How the page works

- `index.html` is the whole page: a newspaper front page in a day and a night edition, with the fonts in `fonts/` (Fraunces, Newsreader and Courier Prime, under the SIL Open Font License) and nothing loaded from anywhere else.
- **The index** (page 9) reads each tool's feature list live from that tool's own page on this site, so it never goes out of date. OLED Saver's and DNS Picker's lists are in the page itself, from their READMEs.
- After changing a question or an answer under **Letters**, run `python tools/faq.py`: it rewrites the FAQ data for search engines from the page.
- `img/social.png` is the picture shown when the page is shared, taken at 1200x630 from `social.html`.
- The masthead at the top of this README is drawn from the same fonts (as outlines, since GitHub shows README pictures without web fonts), in a day and a night edition that follow your GitHub theme.

It also holds `robots.txt`, which lists every project's sitemap for search engines (they read it only at the root of the address).

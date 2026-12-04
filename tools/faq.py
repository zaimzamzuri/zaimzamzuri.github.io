"""Rewrite the FAQPage JSON-LD in index.html from the page's own Letters.

Run it after changing a question or an answer on page 12:

    python tools/faq.py

It reads every <details class="letter"> (the <b> in its summary is the question,
the paragraphs in its <div> are the answer) and replaces the contents of
<script type="application/ld+json" id="faq-ld">, so search engines see exactly
what the page says. It changes nothing else.
"""
import html
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PAGE = os.path.join(HERE, '..', 'index.html')


def plain(fragment):
    text = re.sub(r'<[^>]+>', '', fragment)
    return re.sub(r'\s+', ' ', html.unescape(text)).strip()


def main():
    page = open(PAGE, encoding='utf-8').read()
    letters = re.findall(r'<details class="letter"><summary><b>(.*?)</b>.*?</summary><div>(.*?)</div></details>', page, flags=re.S)
    if not letters:
        sys.exit('No <details class="letter"> found: nothing written.')
    data = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': [
            {'@type': 'Question', 'name': plain(q),
             'acceptedAnswer': {'@type': 'Answer', 'text': ' '.join(plain(p) for p in re.findall(r'<p>(.*?)</p>', a, flags=re.S))}}
            for q, a in letters
        ],
    }
    body = json.dumps(data, ensure_ascii=False, indent=2).replace('</', '<\\/')
    new, n = re.subn(r'(<script type="application/ld\+json" id="faq-ld">\n).*?(\n</script>)',
                     lambda m: m.group(1) + body + m.group(2), page, count=1, flags=re.S)
    if n != 1:
        sys.exit('The faq-ld script block is missing: nothing written.')
    if '{{' in new:
        sys.exit('A {{placeholder}} is left in the page: nothing written.')
    open(PAGE, 'w', encoding='utf-8', newline='\n').write(new)
    print('FAQPage: %d questions' % len(letters))


if __name__ == '__main__':
    main()

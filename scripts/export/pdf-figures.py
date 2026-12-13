#!/usr/bin/env python3
"""Extract the figure images from a Claude Docs PDF export, in page order.

Usage: python3 scripts/export/pdf-figures.py <in.pdf> <out-dir>
Writes <out-dir>/fig-1.png, fig-2.png, ... and prints a JSON list of
{"file", "page", "width", "height", "text"} where text is the start of the
page's text (used to check that each image sits beside its caption).
Needs pypdf and Pillow (pip install pypdf pillow).
"""
import json
import pathlib
import sys

import pypdf

src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
reader = pypdf.PdfReader(str(src))
figs = []
for i, page in enumerate(reader.pages):
    images = list(page.images)
    if not images:
        continue
    text = ' '.join((page.extract_text() or '').split())[:600]
    for im in images:
        n = len(figs) + 1
        f = out / f'fig-{n}.png'
        im.image.save(f, 'PNG')
        figs.append({'file': str(f), 'page': i + 1, 'width': im.image.width,
                     'height': im.image.height, 'text': text})
print(json.dumps(figs))

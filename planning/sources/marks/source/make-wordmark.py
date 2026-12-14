"""The One breath wordmark for BHUMA (14 Dec 2026, BRND-14): letter paths and the breath line.
Same construction as the ANAPANA lockup in make-marks.py (section 5), with the still point over the U.
Needs Python 3 with fontTools and brotli (pip install --target <scratch> fonttools brotli; then PYTHONPATH=<scratch>).
Reads public/fonts/fraunces-normal.woff2 (the site's Fraunces, wght axis 300-400), instanced at wght 300.
Run: python3 make-wordmark.py        writes ../05-one-breath-lockup.svg and prints the values for src/components/Wordmark.astro.

Rules kept from the ANAPANA lockup: cap height 40, baseline 140, tracking 0.32em, rest line at cap * 1.5 above the
baseline (y 80), the Sinhagad key points (KEY, PLATEAU_X) for the climb, plateau and fall, slope from ve 2.1,
pause +-cap*0.17 (fine) or +-14.12 (nav), dot radius cap*0.068 (fine) or 5.4 (nav), 6-unit padding.
Changed for five letters: the massif spans 0.66 of the word (was 0.56 of seven letters), so the plateau covers the U
and the gaps either side and both rest lines stay visible; x = 0 is the ink centre of the U.
"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONT = os.path.join(HERE, '../../../../public/fonts/fraunces-normal.woff2')
KEY = dict(foot_l=-1500, pl_l=-470, pl_r=330, foot_r=1100, h=245); PLATEAU_X = -70
TEXT, CENTRE, CAP, BASE, TRACK, VE, MASSIF = 'BHUMA', 2, 40, 140, 0.32, 2.1, 0.66


def f(v):
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    return '0' if s in ('-0', '') else s


inst = instantiateVariableFont(TTFont(FONT), {'wght': 300})
GS, CM = inst.getGlyphSet(), inst.getBestCmap()
UPM, CAPH = inst['head'].unitsPerEm, inst['OS/2'].sCapHeight
s = CAP / CAPH; track = TRACK * UPM * s


def glyph(c, dx):
    g = GS[CM[ord(c)]]; pen = SVGPathPen(GS, ntos=f)
    g.draw(TransformPen(pen, (s, 0, 0, -s, dx, BASE)))
    bp = BoundsPen(GS); g.draw(bp); b = bp.bounds
    return pen.getCommands(), (dx + b[0] * s, dx + b[2] * s), g.width * s


# advance-based layout, then shift so the centre letter's ink centre is x = 0
x, raw = 0.0, []
for c in TEXT:
    _, (l, r), adv = glyph(c, x); raw.append((c, x, l, r)); x += adv + track
tw = x - track
uc = (raw[CENTRE][2] + raw[CENTRE][3]) / 2
letters, boxes = [], []
for c, x0, *_ in raw:
    d, box, _ = glyph(c, x0 - uc); letters.append(d); boxes.append(box)
x_left, x_right = boxes[0][0], boxes[-1][1]

m = tw * MASSIF / (KEY['foot_r'] - KEY['foot_l'])          # user units per metre of the profile
X = lambda xm: (xm - PLATEAU_X) * m                         # plateau centre at x = 0
yb = BASE - CAP * 1.5; yt = yb - KEY['h'] * VE * m
xl, xr, xa, xb = X(KEY['foot_l']), X(KEY['foot_r']), X(KEY['pl_l']), X(KEY['pl_r'])
up, dn = xa - xl, xr - xb


def line(gap):
    return (f'M{f(x_left)} {f(yb)}H{f(xl)}C{f(xl + up*0.5)} {f(yb)} {f(xa - up*0.42)} {f(yt)} {f(xa)} {f(yt)}H{f(-gap)}'
            f'M{f(gap)} {f(yt)}H{f(xb)}C{f(xb + dn*0.2)} {f(yt)} {f(xb + dn*0.32)} {f(yb)} {f(xr)} {f(yb)}H{f(x_right)}')


fine, nav = line(CAP * 0.17), line(14.12)
pad, sw, dot = 6, 1.6, CAP * 0.068
vb = (x_left - sw - pad, yt - dot - 1 - pad); vb = (*vb, x_right - x_left + 2 * (sw + pad), BASE + 1 + pad - vb[1])
VB = ' '.join(f(v) for v in vb)

svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{VB}" color="#174036" role="img" aria-labelledby="t d">\n'
       f'<title id="t">Bhuma one-breath wordmark</title>\n'
       f'<desc id="d">The one-breath line drawn over the BHUMA wordmark: a level rest, the climb, the summit, the fall and a '
       f'long rest. The pause on the summit is a still point set over the U, the centre letter, like a moon over a valley.</desc>\n'
       f'<path d="{fine}" fill="none" stroke="currentColor" stroke-width="{f(sw)}" stroke-linecap="round" stroke-linejoin="round"/>'
       f'<circle cx="0" cy="{f(yt)}" r="{f(dot)}" fill="currentColor"/>'
       f'<g fill="currentColor">' + ''.join(f'<path d="{d}"/>' for d in letters) + '</g>\n</svg>\n')
open(os.path.join(HERE, '..', '05-one-breath-lockup.svg'), 'w').write(svg)
print('viewBox', VB); print('dot', 0, f(yt)); print('fine', fine); print('nav ', nav)
print('ink boxes', [(f(a), f(b)) for a, b in boxes])

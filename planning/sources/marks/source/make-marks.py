"""Generate the Anapana mark explorations (planning/sources/marks/*.svg).
Needs Python 3 with numpy. Reads glyphs.json (Fraunces and Tiro outlines), counter.json (P counters) and
../sinhagad-profile.json from this folder. Run: python3 make-marks.py [outdir]   (default: the marks folder)
"""
import json, math, sys, os, re
import numpy as np

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
os.makedirs(OUT, exist_ok=True)
W_ = os.path.join(os.path.dirname(os.path.abspath(__file__)), '')
G = json.load(open(W_ + 'glyphs.json'))
PROF = json.load(open(W_ + '../sinhagad-profile.json'))

C = dict(basalt='#14181A', monsoon='#174036', ghat='#4C7A63', mist='#E9EEEA', chuna='#F7F6F1',
         brass='#B4873A', brass_d='#D6AE63')


def f(v):
    s = f'{v:.2f}'.rstrip('0').rstrip('.')
    return '0' if s == '-0' else s


def svg(vb, body, title, desc, color=C['monsoon'], extra='', w=None, h=None):
    wh = (f' width="{w}" height="{h}"' if w else '')
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{wh} color="{color}" role="img" '
            f'aria-labelledby="t d"{extra}>\n<title id="t">{title}</title>\n<desc id="d">{desc}</desc>\n{body}\n</svg>\n')


def save(name, text):
    open(os.path.join(OUT, name), 'w').write(text)


# ---------- glyph helpers (font units, y up) ----------
def scale_path(d, s, dx, dy, sy=None):
    """Transform an SVG path's absolute coordinates: x' = x*s+dx, y' = -y*sy+dy (flip)."""
    sy = s if sy is None else sy
    toks = re.findall(r'[MLQCHVZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?', d)
    out, nums, cmd = [], [], None
    def flush():
        if cmd == 'H': return ' '.join(f(v*s+dx) for v in nums)
        if cmd == 'V': return ' '.join(f(-v*sy+dy) for v in nums)
        pts = []
        for i in range(0, len(nums), 2):
            pts.append(f'{f(nums[i]*s+dx)} {f(-nums[i+1]*sy+dy)}')
        return ' '.join(pts)
    for t in toks:
        if t in 'MLQCHVZz':
            if cmd is not None:
                out.append(cmd + flush())
            cmd, nums = t, []
            if t in 'Zz':
                out.append('Z'); cmd = None
        else:
            nums.append(float(t))
    if cmd is not None:
        out.append(cmd + flush())
    return ''.join(out)


def word(text, font, cap, x0, base, track_em, center=None):
    """Lay out caps from extracted Fraunces glyphs. cap = cap height in user units. Returns (paths, boxes, width)."""
    g = G[font]; upm = g['upm']; s = cap / g['cap']; fs = upm * s  # font size in units
    adv = [g[c]['adv'] * s for c in text]
    width = sum(adv) + track_em * fs * (len(text) - 1)
    if center is not None:
        x0 = center - width / 2
    x, paths, boxes = x0, [], []
    for c, a in zip(text, adv):
        paths.append(scale_path(g[c]['d'], s, x, base))
        b = g[c]['bounds']; boxes.append((x + b[0]*s, base - b[3]*s, x + b[2]*s, base - b[1]*s))
        x += a + track_em * fs
    return paths, boxes, width


def om_path(font, height, cx, cy):
    """ॐ glyph scaled to a given height, centred on (cx, cy)."""
    g = G[font]['om']; b = g['bounds']; s = height / (b[3] - b[1])
    dx = cx - (b[0] + b[2]) / 2 * s; dy = cy + (b[1] + b[3]) / 2 * s
    return scale_path(g['d'], s, dx, dy), (b[2]-b[0])*s


# ---------- profile helpers ----------
def rdp(pts, eps):
    pts = np.asarray(pts, float)
    if len(pts) < 3: return pts
    a, b = pts[0], pts[-1]; ab = b - a; n = np.hypot(*ab)
    q = pts - a; d = np.abs(ab[0]*q[:,1]-ab[1]*q[:,0]) / n if n else np.hypot(q[:,0], q[:,1])
    i = int(np.argmax(d))
    if d[i] > eps:
        return np.vstack([rdp(pts[:i+1], eps)[:-1], rdp(pts[i:], eps)])
    return np.vstack([a, b])


def profile(half, ve, mpu, raw=False):
    """Profile points in user units: x from 0..2*half/mpu, y downward = -(z*ve)/mpu (relative)."""
    x = np.array(PROF['x']); z = np.array(PROF['z_raw' if raw else 'z'])
    m = (x >= -half) & (x <= half)
    return np.column_stack([(x[m] + half) / mpu, -z[m] * ve / mpu]), z[m]


# =====================================================================
# 1. Breath mark: a breath as a circle, in-arc and out-arc, two pauses, one still point
# =====================================================================
def arcs(cx, cy, r, gap_deg, ry=None):
    ry = ry or r
    g = math.radians(gap_deg)
    tx, ty = cx - r * math.sin(g), cy - ry * math.cos(g)
    bx, by = cx - r * math.sin(g), cy + ry * math.cos(g)
    left = f'M{f(tx)} {f(ty)}A{f(r)} {f(ry)} 0 0 0 {f(bx)} {f(by)}'
    right = f'M{f(2*cx-tx)} {f(ty)}A{f(r)} {f(ry)} 0 0 1 {f(2*cx-bx)} {f(by)}'
    return left, right


def breath_mark(sw=2.0, r=17, gap=20, dot=2.4, cls=False):
    l, rr = arcs(24, 24, r, gap)
    c1 = ' class="bm-in"' if cls else ''; c2 = ' class="bm-out"' if cls else ''
    return (f'<g fill="none" stroke="currentColor" stroke-width="{f(sw)}" stroke-linecap="round">'
            f'<path{c1} d="{l}"/><path{c2} d="{rr}"/></g>'
            f'<circle cx="24" cy="24" r="{f(dot)}" fill="currentColor"/>')


save('01-breath-mark.svg', svg('0 0 48 48', breath_mark(),
     'Anapana breath mark: the still point',
     'One breath drawn as a circle split in two: the left arc rises (in-breath), the right arc falls (out-breath), '
     'the two gaps are the pauses at the top and bottom of the breath, and the dot is the still point between them.'))
save('01-breath-mark-small.svg', svg('0 0 48 48', breath_mark(sw=3.6, r=16.5, gap=22, dot=3.4),
     'Anapana breath mark, small-size cut',
     'Heavier strokes and wider gaps for use at 16 to 32 pixels.'))

ANIM_CSS = '''<style>
  .bm-in, .bm-out { transform-box: view-box; transform-origin: 24px 24px; animation: bm-breathe 11s infinite; }
  .bm-in { --dx: -1.6px; } .bm-out { --dx: 1.6px; }
  /* 4 s in (expand), 1 s still, 6 s out (collapse); the still point never moves */
  @keyframes bm-breathe {
    0%    { transform: translateX(0) scale(.86); animation-timing-function: cubic-bezier(.4,0,.2,1); }
    36.4% { transform: translateX(var(--dx)) scale(1.06); }
    45.5% { transform: translateX(var(--dx)) scale(1.06); animation-timing-function: cubic-bezier(.4,0,.2,1); }
    100%  { transform: translateX(0) scale(.86); }
  }
  @media (prefers-reduced-motion: reduce) { .bm-in, .bm-out { animation: none; transform: none; } }
</style>'''
save('01-breath-mark-animated.svg', svg('-4 -4 56 56', ANIM_CSS + breath_mark(cls=True),
     'Anapana breath mark, breathing',
     'The two arcs open over four seconds, rest for one, and close over six. The still point does not move. '
     'Motion stops when the viewer has asked for reduced motion.'))


# =====================================================================
# 2. Mountain wordmark: A-N-A rising to a flat-topped P and falling (custom monoline caps)
# =====================================================================
def mountain_word(H=100, sw=5.8, heights=(0.58, 0.72, 0.86, 1.0, 0.86, 0.72, 0.58), gap=0.27,
                  a_ratio=0.86, n_ratio=0.66, p_w=0.56, bar=None):
    """Filled outlines (no strokes): flat baseline, exact heights, sharp peaks. Returns (body, width, height, p_counter)."""
    subs, x, base = [], 0.0, H
    p_counter = None
    for ch, hr in zip('ANAPANA', heights):
        h = H * hr; top = base - h
        if ch == 'A':
            w = h * a_ratio; cx = x + w / 2
            th = math.atan2(h, w / 2); dxb = sw / math.sin(th); dyt = sw / math.cos(th)
            subs.append(f'M{f(x)} {f(base)}L{f(cx)} {f(top)}L{f(x+w)} {f(base)}H{f(x+w-dxb)}L{f(cx)} {f(top+dyt)}L{f(x+dxb)} {f(base)}Z')
            if bar is not None:
                yb = base - bar * H
                if yb - sw / 2 > top + dyt + sw:
                    def inner(y):  # x of inner leg edges at height y
                        t = (base - y) / (h - dyt)
                        return x + dxb + (cx - x - dxb) * t, x + w - dxb - (x + w - dxb - cx) * t
                    l1, r1 = inner(yb - sw / 2); l2, r2 = inner(yb + sw / 2)
                    subs.append(f'M{f(l2)} {f(yb+sw/2)}L{f(l1)} {f(yb-sw/2)}H{f(r1)}L{f(r2)} {f(yb+sw/2)}Z')
            x += w
        elif ch == 'N':
            w = h * n_ratio
            ph = math.atan2(h, w); dw = sw / math.sin(ph)
            subs.append(f'M{f(x)} {f(base)}V{f(top)}H{f(x+sw)}V{f(base)}Z')
            subs.append(f'M{f(x+w-sw)} {f(base)}V{f(top)}H{f(x+w)}V{f(base)}Z')
            subs.append(f'M{f(x)} {f(top)}H{f(x+dw)}L{f(x+w)} {f(base)}H{f(x+w-dw)}Z')
            x += w
        else:  # P: stem and a bowl with a long flat top, the plateau
            w = H * p_w; bowl = h * 0.54; ro = bowl / 2; ri = ro - sw
            subs.append(f'M{f(x)} {f(top)}H{f(x+sw)}V{f(base)}H{f(x)}Z')
            subs.append(f'M{f(x)} {f(top)}H{f(x+w-ro)}A{f(ro)} {f(ro)} 0 0 1 {f(x+w-ro)} {f(top+bowl)}H{f(x)}Z'
                        f'M{f(x+sw)} {f(top+sw)}V{f(top+bowl-sw)}H{f(x+w-ro)}A{f(ri)} {f(ri)} 0 0 0 {f(x+w-ro)} {f(top+sw)}Z')
            p_counter = (x + sw, top + sw, x + w - sw, top + bowl - sw)
            x += w
        x += H * gap
    width = x - H * gap
    body = f'<path fill="currentColor" d="{"".join(subs)}"/>'
    return body, width, base, p_counter


mw_body, mw_w, mw_h, mw_p = mountain_word(bar=0.24)
save('02-mountain-wordmark.svg', svg(f'-6 -6 {f(mw_w+12)} {f(mw_h+12)}', mw_body,
     'Anapana mountain wordmark',
     'ANAPANA in thin capitals that rise A, N, A to a flat-topped P and fall A, N, A: the palindrome drawn as a hill '
     'with a plateau on top. One crossbar height runs through every A, like a contour line.'))
mw2_body, mw2_w, mw2_h, _ = mountain_word(bar=None)
save('02-mountain-wordmark-open.svg', svg(f'-6 -6 {f(mw2_w+12)} {f(mw2_h+12)}', mw2_body,
     'Anapana mountain wordmark, open A',
     'The same rising wordmark with open A forms, so each A reads as a peak.'))

# =====================================================================
# 3. Sinhagad skyline from elevation data, wordmark carved in negative
# =====================================================================
CNT = json.load(open(W_ + 'counter.json'))
PLATEAU_X = -70  # metres: middle of the flat summit (-470 m to +330 m in the profile)


def om_in_counter(font, cap, x_origin, base, scale_r=1.2):
    """Place the Om on the pole (largest inscribed circle) of the P counter. Returns (path, radius)."""
    g = G[font]; s = cap / g['cap']; c = CNT[font]
    cx = x_origin + c['pole'][0] * s; cy = base - c['pole'][1] * s; r = c['r'] * s
    op, _ = om_path('tiro', r * scale_r, cx, cy - r * 0.1)
    return op, r


def sinhagad(half=2500, ve=2.0, mpu=7.8, cap=27, track=0.28, font='fr500', om_mode=None, idsuf='', margin=0.5):
    pts, z = profile(half, ve, mpu)
    pts = rdp(pts, 0.22)
    top = pts[:, 1].min(); pts[:, 1] -= top
    Wd = pts[:, 0].max()
    plateau_x = (PLATEAU_X + half) / mpu
    # lay the word out once to find its extent, then set the foot so the profile clears every letter by `margin` caps
    _, boxes0, tw = word('ANAPANA', font, cap, 0, 0, track, center=plateau_x)
    xl, xr = boxes0[0][0] - cap * 0.3, boxes0[-1][2] + cap * 0.3
    seg = pts[(pts[:, 0] >= xl) & (pts[:, 0] <= xr)]
    ylow = max(seg[:, 1].max(), np.interp([xl, xr], pts[:, 0], pts[:, 1]).max())  # lowest skyline over the word
    base = ylow + cap * (1 + margin)
    hgt = base + cap * 0.42
    d = 'M0 ' + f(hgt) + 'L' + 'L'.join(f'{f(x)} {f(y)}' for x, y in pts) + f'L{f(Wd)} {f(hgt)}Z'
    paths, boxes, tw = word('ANAPANA', font, cap, 0, base, track, center=plateau_x)
    letters = ''.join(f'<path d="{p}"/>' for p in paths)
    extra = ''
    if om_mode:
        g = G[font]; s_ = cap / g['cap']
        x_origin = boxes[3][0] - g['P']['bounds'][0] * s_
        op, r = om_in_counter(font, cap, x_origin, base)
        # the Om is cut into the counter of the P: a fifth of the way (subtle) or right through (visible)
        extra = f'<path d="{op}" fill="#000"' + (' fill-opacity=".2"/>' if om_mode == 'subtle' else '/>')
    mid = f'sg{idsuf}'
    body = (f'<defs><mask id="{mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="{f(Wd)}" height="{f(hgt)}">'
            f'<rect width="{f(Wd)}" height="{f(hgt)}" fill="#fff"/><g fill="#000">{letters}</g>{extra}</mask></defs>'
            f'<path d="{d}" fill="currentColor" mask="url(#{mid})"/>')
    return body, Wd, hgt, boxes


sg_body, sg_w, sg_h, sg_boxes = sinhagad()
save('03-sinhagad-skyline.svg', svg(f'0 0 {f(sg_w)} {f(sg_h)}', sg_body,
     'Anapana on the Sinhagad skyline',
     'The skyline of Sinhagad as seen from Pune, drawn from open elevation data (heights doubled), with ANAPANA carved '
     'out of the hill and the P under the flat summit.'))

# =====================================================================
# 4. Hidden ॐ in the counter of the P (two strengths)
# =====================================================================
for mode in ('subtle', 'visible'):
    b, w_, h_, _ = sinhagad(om_mode=mode, idsuf=mode)
    save(f'04-om-{mode}.svg', svg(f'0 0 {f(w_)} {f(h_)}', b,
         f'Anapana on the Sinhagad skyline, with a {"barely visible" if mode=="subtle" else "visible"} Om in the P',
         'A very small Om carved in the counter of the P, '
         + ('cut only a fifth of the way, so it shows as a faint change of tone.' if mode == 'subtle' else 'cut right through, so it shows in the ground colour.')))

# =====================================================================
# 5. One breath: the breath trace and the Sinhagad profile are the same line.
#    Rest (horizon), in-breath (the climb), the still point (a gap on the plateau, one dot), out-breath (the fall), rest.
# =====================================================================
def massif(xa=-1750, xb=1450, sigma=45):
    """Real profile between the two feet of the summit massif, levelled so both feet sit on one horizon (z=0)."""
    x = np.array(PROF['x'], float); z = np.array(PROF['z_raw'], float)
    k = np.exp(-0.5 * (np.arange(-12, 13) * 10 / sigma) ** 2); k /= k.sum()
    z = np.convolve(np.pad(z, 12, mode='edge'), k, mode='valid')
    m = (x >= xa) & (x <= xb); x, z = x[m], z[m]
    z = z - np.interp(x, [xa, xb], [z[0], z[-1]])
    z = np.maximum(z, 0)
    return x, z


def one_breath_path(x0, x1, ybase, ve, tail, gap, eps=0.18, xa=-1750, xb=1450, sigma=45, tail_r=None, bead=False):
    """Line from x0 to x1 (user units). `tail` = length of the level rest line each side (user units)."""
    x, z = massif(xa, xb, sigma)
    tail_r = tail if tail_r is None else tail_r
    s = (x1 - x0 - tail - tail_r) / (xb - xa)
    X = x0 + tail + (x - xa) * s; Y = ybase - z * ve * s
    pts = rdp(np.column_stack([X, Y]), eps)
    pxu = x0 + tail + (PLATEAU_X - xa) * s
    pyu = float(np.interp(PLATEAU_X, x, ybase - z * ve * s))
    if bead:
        d = 'M' + f'{f(x0)} {f(ybase)}L' + 'L'.join(f'{f(a)} {f(b)}' for a, b in pts) + f'L{f(x1)} {f(ybase)}'
        return d, (pxu, pyu), s, (z.max() * ve * s)
    L = [(x0, ybase)] + [tuple(p) for p in pts if p[0] < pxu - gap]
    R = [tuple(p) for p in pts if p[0] > pxu + gap] + [(x1, ybase)]
    yl = float(np.interp(pxu - gap, X, Y)); yr = float(np.interp(pxu + gap, X, Y))
    d = ('M' + 'L'.join(f'{f(a)} {f(b)}' for a, b in L) + f'L{f(pxu-gap)} {f(yl)}'
         + f'M{f(pxu+gap)} {f(yr)}L' + 'L'.join(f'{f(a)} {f(b)}' for a, b in R))
    return d, (pxu, pyu), s, (z.max() * ve * s)


# Key points of the levelled profile, measured from the data (metres): climb starts -1500 (22 m), plateau -470 to +330
# (220 to 274 m, mean 245 m), fall 330 -> 700 (slope 0.7), rest by +1100 (9 m).
KEY = dict(foot_l=-1500, pl_l=-470, pl_r=330, foot_r=1100, h=245)


def drawn_line(x_left, x_right, x_foot_l, s, yb, ve, gap):
    """The one-breath line: level rest from x_left, eased climb to the plateau, a pause (gap) at the plateau centre,
    a quick fall that eases into a long tail, level rest to x_right. s = user units per metre."""
    k = KEY
    X = lambda xm: x_foot_l + (xm - k['foot_l']) * s
    xl, xr, xa, xb, px = X(k['foot_l']), X(k['foot_r']), X(k['pl_l']), X(k['pl_r']), X(PLATEAU_X)
    yt = yb - k['h'] * ve * s
    up = xa - xl; dn = xr - xb
    d = (f'M{f(x_left)} {f(yb)}H{f(xl)}C{f(xl + up*0.5)} {f(yb)} {f(xa - up*0.42)} {f(yt)} {f(xa)} {f(yt)}H{f(px - gap)}'
         f'M{f(px + gap)} {f(yt)}H{f(xb)}C{f(xb + dn*0.2)} {f(yt)} {f(xb + dn*0.32)} {f(yb)} {f(xr)} {f(yb)}H{f(x_right)}')
    return d, px, yt


def one_breath_symbol(sw=1.9, dot=2.0, gap=4.0, ve=4.0, tail=3.0, box=48):
    k = KEY; m = sw / 2 + 1
    s = (box - 2 * m - 2 * tail) / (k['foot_r'] - k['foot_l'])
    yb = box / 2 + k['h'] * ve * s / 2
    d, px, yt = drawn_line(m, box - m, m + tail, s, yb, ve, gap)
    return (f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="{f(sw)}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{f(px)}" cy="{f(yt)}" r="{f(dot)}" fill="currentColor"/>')


save('05-one-breath.svg', svg('0 0 48 48', one_breath_symbol(),
     'Anapana one-breath mark',
     'One line that is both a breath and the Sinhagad summit seen from Pune: level rest, the climb (in-breath), the flat '
     'summit, the fall (out-breath), level rest. The pause on the summit is a gap with one dot in it: the still point.'))
save('05-one-breath-small.svg', svg('0 0 48 48', one_breath_symbol(sw=3.4, dot=3.0, gap=6.3, ve=4.6, tail=1.0),
     'Anapana one-breath mark, small-size cut', 'Heavier line, taller relief and a wider pause for 16 to 32 pixels.'))


def one_breath_lockup(cap=40, track=0.32, font='fr300', ve=2.1, line_sw=1.6, massif=0.56):
    base = 140
    paths, boxes, tw = word('ANAPANA', font, cap, 0, base, track, center=0)
    pc = (boxes[3][0] + boxes[3][2]) / 2
    k = KEY
    x_left, x_right = boxes[0][0], boxes[-1][2]
    s = tw * massif / (k['foot_r'] - k['foot_l'])
    x_foot_l = pc - (PLATEAU_X - k['foot_l']) * s
    yb = base - cap - cap * 0.5
    d, px, yt = drawn_line(x_left, x_right, x_foot_l, s, yb, ve, cap * 0.17)
    dot = cap * 0.068
    top = yt - dot - 1
    body = (f'<path d="{d}" fill="none" stroke="currentColor" stroke-width="{f(line_sw)}" stroke-linecap="round" stroke-linejoin="round"/>'
            f'<circle cx="{f(px)}" cy="{f(yt)}" r="{f(dot)}" fill="currentColor"/>'
            f'<g fill="currentColor">' + ''.join(f'<path d="{p}"/>' for p in paths) + '</g>')
    return body, (x_left - line_sw, top, x_right - x_left + 2 * line_sw, base - top + 1)


lk_body, lk_vb = one_breath_lockup()
pad = 6
save('05-one-breath-lockup.svg', svg(f'{f(lk_vb[0]-pad)} {f(lk_vb[1]-pad)} {f(lk_vb[2]+2*pad)} {f(lk_vb[3]+2*pad)}', lk_body,
     'Anapana one-breath lockup',
     'The one-breath line drawn over the ANAPANA wordmark, with the pause on the summit set over the P, the axis of the palindrome.'))

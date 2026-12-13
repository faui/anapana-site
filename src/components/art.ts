// Deterministic, hand-tuned SVG atmospherics used wherever a photograph will later go.
// Each variant is a small landscape painted in the brand palette; it animates gently (CSS) and is honest about being art.

function rng(seed: number) {
  let s = seed | 0;
  return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const W = 1600, H = 1000;

// stepped Deccan-trap ridge: flat tops, short cliffs, occasional pinnacle
function ridge(seed: number, base: number, amp: number, rough = .55, pin = .12) {
  const r = rng(seed); let x = -.05, h = .35 + r() * .4; const pts: [number, number][] = [];
  while (x < 1.1) {
    const w = .03 + r() * .09; pts.push([x, h]); x += w; pts.push([x, h + (r() - .5) * .03]);
    x += .006 + r() * .025; h = clamp(h + (r() - .5) * rough, .08, 1);
    if (r() < pin) { pts.push([x, h]); x += .004; const ph = h + .1 + r() * .16; pts.push([x, ph]); x += .008 + r() * .01; pts.push([x, ph - .01]); x += .004; }
  }
  let d = `M-40 ${H + 40}`;
  for (const [px, py] of pts) d += `L${(px * W).toFixed(0)} ${(base * H - py * amp * H).toFixed(0)}`;
  return d + `L${W + 40} ${H + 40}Z`;
}

type Pal = { sky: [string, string, string]; glow: string; layers: [string, string][]; mist: string };
const PAL: Record<string, Pal> = {
  dawn: { sky: ['#10161b', '#2a2f33', '#5b4a3a'], glow: 'rgba(214,174,99,.55)', layers: [['#4a5a5c', '#2d3a3b'], ['#33433f', '#1e2a28'], ['#22302c', '#141c1b'], ['#141c1a', '#0b100f']], mist: 'rgba(233,238,234,.16)' },
  mist: { sky: ['#1a2226', '#3b4a4c', '#7d8b86'], glow: 'rgba(233,238,234,.35)', layers: [['#5f706e', '#46554f'], ['#40524b', '#2b3a35'], ['#2a3a33', '#1a2622'], ['#17221d', '#0d1411']], mist: 'rgba(233,238,234,.28)' },
  monsoon: { sky: ['#1a2622', '#2f4a40', '#5d7a6b'], glow: 'rgba(200,220,200,.25)', layers: [['#3f6a57', '#2c5040'], ['#2a5040', '#1c3a2e'], ['#1b3a2d', '#11261d'], ['#0f2018', '#08130e']], mist: 'rgba(233,238,234,.22)' },
  dusk: { sky: ['#0d1014', '#2a2230', '#6b4636'], glow: 'rgba(201,122,91,.5)', layers: [['#3b3540', '#2a2530'], ['#2a2630', '#1c1a22'], ['#1b1a20', '#121115'], ['#0e0d10', '#08080a']], mist: 'rgba(214,174,99,.12)' },
  night: { sky: ['#06080b', '#0e1419', '#18222a'], glow: 'rgba(169,154,219,.18)', layers: [['#1b252a', '#131a1e'], ['#141c1f', '#0d1316'], ['#0d1214', '#080b0c'], ['#070a0b', '#040506']], mist: 'rgba(233,238,234,.06)' }
};

function landscape(seed: number, pal: Pal, opts: { sun?: number; stars?: boolean; flies?: boolean; rain?: boolean; mirror?: boolean; horizon?: number }) {
  const r = rng(seed * 7 + 3); const id = `a${seed}`;
  const horizon = opts.horizon ?? .62;
  let s = `<defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.sky[0]}"/><stop offset=".55" stop-color="${pal.sky[1]}"/><stop offset="1" stop-color="${pal.sky[2]}"/></linearGradient>`;
  s += `<radialGradient id="${id}g" cx="${opts.sun ?? .7}" cy="${horizon}" r=".55"><stop offset="0" stop-color="${pal.glow}"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient>`;
  pal.layers.forEach((l, i) => { s += `<linearGradient id="${id}l${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l[0]}"/><stop offset="1" stop-color="${l[1]}"/></linearGradient>`; });
  s += `<radialGradient id="${id}m"><stop offset="0" stop-color="${pal.mist}"/><stop offset="1" stop-color="rgba(233,238,234,0)"/></radialGradient></defs>`;
  s += `<rect width="${W}" height="${H}" fill="url(#${id}s)"/><rect width="${W}" height="${H}" fill="url(#${id}g)"/>`;
  if (opts.stars) { s += '<g fill="#E9EEEA">'; for (let i = 0; i < 120; i++) s += `<circle cx="${(r() * W).toFixed(0)}" cy="${(r() * H * .5).toFixed(0)}" r="${(r() * 1.4 + .3).toFixed(1)}" opacity="${(.2 + r() * .6).toFixed(2)}"/>`; s += '</g>'; }
  if (opts.sun != null) s += `<circle cx="${opts.sun * W}" cy="${horizon * H - 40}" r="34" fill="#E8C98A" opacity=".85"/>`;
  const bases = [horizon + .02, horizon + .12, horizon + .24, horizon + .38];
  const g = opts.mirror ? `<g>` : '';
  s += g;
  pal.layers.forEach((_, i) => {
    s += `<path d="${ridge(seed * 13 + i * 31, bases[i], .2 + i * .02)}" fill="url(#${id}l${i})"/>`;
    if (i < 3) s += `<g class="drift" style="animation-duration:${36 + i * 14}s"><ellipse cx="${(.2 + r() * .6) * W}" cy="${(bases[i] + .03) * H}" rx="${W * (.5 + r() * .3)}" ry="${H * .06}" fill="url(#${id}m)"/></g>`;
  });
  if (opts.mirror) s += '</g>';
  if (opts.flies) { s += '<g fill="#DEE882">'; for (let i = 0; i < 34; i++) s += `<circle class="fly" style="animation-delay:${(r() * 6).toFixed(2)}s;animation-duration:${(4 + r() * 4).toFixed(1)}s" cx="${(r() * W).toFixed(0)}" cy="${((horizon + .1 + r() * .3) * H).toFixed(0)}" r="${(1.5 + r() * 2).toFixed(1)}" opacity="0"/>`; s += '</g>'; }
  if (opts.rain) { s += '<g class="rain" stroke="rgba(233,238,234,.22)" stroke-width="1.2">'; for (let i = 0; i < 140; i++) { const x = r() * W * 1.1, y = r() * H, l = 30 + r() * 40; s += `<line style="animation-delay:-${(r() * 1.1).toFixed(2)}s;animation-duration:${(.8 + r() * .6).toFixed(2)}s" x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 8).toFixed(0)}" y2="${(y + l).toFixed(0)}"/>`; } s += '</g>'; }
  return s;
}

function water(seed: number) {
  // the palindrome: ridges and their reflection
  const pal = PAL.dawn; const id = `w${seed}`; const r = rng(seed);
  let s = landscape(seed, pal, { sun: .62, horizon: .5 });
  s += `<rect y="${H * .56}" width="${W}" height="${H * .44}" fill="#121a1c"/>`;
  s += `<g transform="translate(0 ${H * 1.12}) scale(1 -1)" opacity=".35">${landscape(seed, pal, { horizon: .5 }).replace(/id="a/g, `id="${id}`).replace(/url\(#a/g, `url(#${id}`)}</g>`;
  s += '<g stroke="rgba(233,238,234,.18)" stroke-width="1">';
  for (let i = 0; i < 40; i++) { const y = H * (.6 + r() * .38), x = r() * W, w = 40 + r() * 220; s += `<line class="drift" style="animation-duration:${20 + r() * 30}s" x1="${x}" y1="${y}" x2="${x + w}" y2="${y}"/>`; }
  s += `</g><line x1="0" y1="${H * .56}" x2="${W}" y2="${H * .56}" stroke="rgba(214,174,99,.35)"/>`;
  return s;
}

function rock(seed: number) {
  const r = rng(seed); let s = `<defs><linearGradient id="r${seed}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b3134"/><stop offset="1" stop-color="#0e1214"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#r${seed})"/>`;
  let x = -20;
  while (x < W + 40) { const w = 60 + r() * 120, top = r() * 200, sh = 22 + r() * 30; s += `<path d="M${x} ${H}V${top}l${w * .5} -${r() * 30}l${w * .5} ${r() * 30}V${H}Z" fill="rgb(${sh},${sh + 6},${sh + 8})" stroke="rgba(0,0,0,.35)"/>`; s += `<path d="M${x + w * .5} ${top}V${H}" stroke="rgba(233,238,234,.05)"/>`; x += w; }
  s += `<path d="M${W * .58} -10C${W * .6} ${H * .3} ${W * .55} ${H * .55} ${W * .62} ${H + 10}" fill="none" stroke="#D6AE63" stroke-width="3"/><circle cx="${W * .585}" cy="${H * .42}" r="9" fill="none" stroke="#D6AE63" stroke-width="3"/>`;
  s += `<rect width="${W}" height="${H}" fill="url(#rg${seed})"/><defs><radialGradient id="rg${seed}" cx=".7" cy=".1" r=".9"><stop offset="0" stop-color="rgba(214,174,99,.18)"/><stop offset="1" stop-color="rgba(0,0,0,.4)"/></radialGradient></defs>`;
  return s;
}

function cave(seed: number) {
  let s = `<defs><linearGradient id="c${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2e26"/><stop offset="1" stop-color="#16110e"/></linearGradient><radialGradient id="cg${seed}" cy=".8"><stop offset="0" stop-color="rgba(232,201,138,.65)"/><stop offset="1" stop-color="rgba(232,201,138,0)"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#c${seed})"/>`;
  const n = 5;
  for (let i = 0; i < n; i++) { const cx = W * (i + .5) / n, w = W / n * .62, top = H * .42, base = H * .86;
    s += `<path d="M${cx - w / 2} ${base}V${top + w * .3}A${w / 2} ${w * .42} 0 0 1 ${cx + w / 2} ${top + w * .3}V${base}Z" fill="#0b0807"/>`;
    s += `<ellipse cx="${cx}" cy="${base - 40}" rx="${w * .5}" ry="${w * .4}" fill="url(#cg${seed})" class="slowbreath" style="animation-delay:${i * .8}s"/>`;
    s += `<path d="M${cx - w / 2 - 14} ${base}V${top + w * .3}A${w / 2 + 14} ${w * .42 + 12} 0 0 1 ${cx + w / 2 + 14} ${top + w * .3}V${base}" fill="none" stroke="rgba(232,201,138,.18)" stroke-width="2"/>`; }
  s += `<rect y="${H * .86}" width="${W}" height="${H * .14}" fill="#1f1813"/><line x1="0" y1="${H * .86}" x2="${W}" y2="${H * .86}" stroke="rgba(214,174,99,.4)"/>`;
  return s;
}

function kitchen(seed: number) {
  const r = rng(seed); let s = `<defs><radialGradient id="k${seed}" cx=".5" cy=".5" r=".7"><stop offset="0" stop-color="#3a2a1e"/><stop offset="1" stop-color="#120d0a"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#k${seed})"/>`;
  const cx = W * .5, cy = H * .55;
  s += `<circle cx="${cx}" cy="${cy}" r="360" fill="none" stroke="#B4873A" stroke-width="10" opacity=".85"/><circle cx="${cx}" cy="${cy}" r="340" fill="#1d1510" stroke="rgba(214,174,99,.3)"/>`;
  const bowls = [[-180, -120, 92, '#C97A5B'], [40, -190, 78, '#D6AE63'], [210, -60, 86, '#6FA387'], [170, 140, 80, '#E9D9B6'], [-60, 170, 96, '#9A4A30'], [-220, 70, 70, '#C9B27A']];
  bowls.forEach(([dx, dy, rr, c]) => { s += `<circle cx="${cx + (dx as number)}" cy="${cy + (dy as number)}" r="${rr}" fill="#2a1f17" stroke="#B4873A" stroke-width="4"/><circle cx="${cx + (dx as number)}" cy="${cy + (dy as number)}" r="${(rr as number) - 14}" fill="${c}" opacity=".78"/>`; });
  s += `<circle cx="${cx}" cy="${cy}" r="70" fill="#F2E8D2" opacity=".85"/>`;
  s += '<g fill="none" stroke="rgba(247,246,241,.18)" stroke-width="3" stroke-linecap="round">';
  for (let i = 0; i < 5; i++) { const x = cx - 200 + i * 100; s += `<path class="drift" style="animation-duration:${14 + r() * 10}s" d="M${x} ${cy - 400}c-30 -60 30 -100 0 -160s30 -100 0 -160"/>`; }
  s += '</g>';
  return s;
}

function village(seed: number) {
  const r = rng(seed); let s = `<defs><linearGradient id="v${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e4a40"/><stop offset="1" stop-color="#132a20"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#v${seed})"/>`;
  s += `<path d="${ridge(seed, .3, .18, .4, .05)}" fill="#244136" opacity=".9"/>`;
  for (let i = 0; i < 14; i++) { const y = H * (.34 + i * .05); s += `<path d="M-20 ${y + r() * 10}C${W * .3} ${y - 20 + r() * 30} ${W * .6} ${y + 30 - r() * 30} ${W + 20} ${y + r() * 10}" fill="none" stroke="rgba(160,200,150,${(.12 + r() * .14).toFixed(2)})" stroke-width="${2 + r() * 2}"/>`; }
  s += '<g stroke="rgba(160,200,150,.35)" stroke-width="2" stroke-linecap="round">';
  for (let i = 0; i < 160; i++) { const x = r() * W, y = H * (.55 + r() * .42); s += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l-4 -16M${x.toFixed(0)} ${y.toFixed(0)}l4 -14"/>`; }
  s += '</g>';
  s += `<g fill="#1a120e"><path d="M${W * .74} ${H * .44}l40 -30l40 30v40h-80z"/><path d="M${W * .8} ${H * .47}l28 -22l28 22v30h-56z" opacity=".8"/></g>`;
  return s;
}

function seva(seed: number) {
  const r = rng(seed); let s = `<rect width="${W}" height="${H}" fill="#14181A"/>`;
  const pts: [number, number][] = []; for (let i = 0; i < 9; i++) pts.push([W * (.18 + r() * .64), H * (.2 + r() * .6)]);
  s += '<g fill="none" stroke="rgba(111,163,135,.28)" stroke-width="1.2">';
  pts.forEach(([x, y]) => { for (let k = 1; k <= 5; k++) s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${k * 34}" class="slowbreath" style="animation-delay:${(r() * 4).toFixed(1)}s"/>`; });
  s += '</g><g stroke="rgba(214,174,99,.35)" stroke-width="1.2">';
  for (let i = 0; i < pts.length - 1; i++) s += `<line x1="${pts[i][0].toFixed(0)}" y1="${pts[i][1].toFixed(0)}" x2="${pts[i + 1][0].toFixed(0)}" y2="${pts[i + 1][1].toFixed(0)}"/>`;
  s += '</g><g fill="#D6AE63">'; pts.forEach(([x, y]) => { s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="5"/>`; }); s += '</g>';
  return s;
}

export function art(variant: string, seed = 1): string {
  let body = '';
  switch (variant) {
    case 'dawn': body = landscape(seed, PAL.dawn, { sun: .68 }); break;
    case 'mist': body = landscape(seed, PAL.mist, { horizon: .5 }); break;
    case 'monsoon': body = landscape(seed, PAL.monsoon, { rain: true, horizon: .5 }); break;
    case 'ridge': body = landscape(seed, PAL.dusk, { sun: .3 }); break;
    case 'night': body = landscape(seed, PAL.night, { stars: true, flies: true }); break;
    case 'water': body = water(seed); break;
    case 'rock': body = rock(seed); break;
    case 'cave': body = cave(seed); break;
    case 'kitchen': body = kitchen(seed); break;
    case 'village': body = village(seed); break;
    case 'seva': body = seva(seed); break;
    default: body = landscape(seed, PAL.dawn, { sun: .7 });
  }
  return `<svg class="art" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${body}</svg>`;
}

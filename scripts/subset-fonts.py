#!/usr/bin/env python3
"""Subset the self-hosted fonts to the characters the site uses.

Needs fonttools and brotli:  pip install fonttools brotli
Run from the project root:    python3 scripts/subset-fonts.py
Re-run after adding new Devanagari or Telugu text.
Writes public/fonts/*.woff2 (referenced by src/styles/fonts.css).
"""
import pathlib, subprocess, sys

root = pathlib.Path(__file__).resolve().parent.parent
nm = root / 'node_modules'
out = root / 'public' / 'fonts'
out.mkdir(parents=True, exist_ok=True)

text = ''.join(p.read_text('utf-8') for ext in ('astro', 'ts', 'md', 'json')
               for p in (root / 'src').rglob(f'*.{ext}'))
deva = sorted({c for c in text if 0x0900 <= ord(c) <= 0x097F or ord(c) in (0x1CD0, 0x1CD1, 0xA8E0)})
telu = sorted({c for c in text if 0x0C00 <= ord(c) <= 0x0C7F})

LATIN = ('U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0100-017F,'
         'U+2000-206F,U+20B9,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+00D7')

def run(src, dst, unicodes='', chars='', extra=()):
    args = [sys.executable, '-m', 'fontTools.subset', str(src), f'--output-file={out / dst}',
            '--flavor=woff2', '--layout-features=*', '--no-hinting', '--desubroutinize', *extra]
    if unicodes: args.append(f'--unicodes={unicodes}')
    if chars: args.append(f'--text={chars}')
    subprocess.run(args, check=True)
    print(f'{dst}: {(out / dst).stat().st_size // 1024} KB')

fr = nm / '@fontsource-variable/fraunces/files'
# Fraunces: the site sets display text at SOFT 100, opsz 144, weight 300-400,
# so pin those axes; this cuts the files to about a third.
for style in ('normal', 'italic'):
    tmp = out / f'_fr-{style}.ttf'
    src = fr / f'fraunces-latin-full-{style}.woff2'
    subprocess.run([sys.executable, '-m', 'fontTools.varLib.instancer', str(src), 'WONK=0', 'SOFT=100', 'opsz=144',
                    'wght=300:400', '-o', str(tmp)], check=True)
    run(tmp, f'fraunces-{style}.woff2', unicodes=LATIN)
    tmp.unlink()

an = nm / '@fontsource/anek-latin/files'
for w in ('400', '500'):
    run(an / f'anek-latin-latin-{w}-normal.woff2', f'anek-{w}.woff2', unicodes=LATIN)

tiro = nm / '@fontsource/tiro-devanagari-sanskrit/files/tiro-devanagari-sanskrit-devanagari-400-normal.woff2'
run(tiro, 'tiro-deva.woff2', chars=''.join(deva) + '‌‍◌', unicodes='U+0964-0965,U+0020')
tel = nm / '@fontsource/anek-telugu/files/anek-telugu-telugu-400-normal.woff2'
run(tel, 'anek-telugu.woff2', chars=''.join(telu) + '‌‍◌', unicodes='U+0020')

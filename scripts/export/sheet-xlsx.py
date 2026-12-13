#!/usr/bin/env python3
"""Turn a saved Claude Sheet read (JSON) into an .xlsx with live formulas.

Usage: python3 scripts/export/sheet-xlsx.py <sheet.json> <out.xlsx> [about line ...]
The JSON holds, per sheet, the readCells rows, the readCellFormats formats and
column widths, and the frozen rows/columns (see planning/exports/sheets/).
Formulas are written as formulas, with the values the Sheet showed stored as
cached results, so the file shows numbers even in viewers that do not
recalculate (phone previews); Excel, Google Sheets and LibreOffice recalculate
on open. Extra arguments become lines on an "About" sheet at the end.
Needs openpyxl (pip install openpyxl).
"""
import datetime as dt
import json
import re
import sys
import zipfile
from xml.sax.saxutils import escape

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter, column_index_from_string, range_boundaries

src, out = sys.argv[1], sys.argv[2]
about = sys.argv[3:]
data = json.load(open(src, encoding='utf-8'))

# Google-style standard colours used by the Sheet ("blue, shade 600" = input cells).
STANDARD = {'blue': '1F5FD6', 'red': 'C62828', 'green': '2E7D32', 'gray': '616161', 'grey': '616161',
            'orange': 'E65100', 'purple': '6A1B9A', 'black': '000000'}


def colour(c):
    if not c:
        return None
    if c.get('kind') == 'rgb':
        return c['hex'].lstrip('#').upper()
    return STANDARD.get(c.get('hue'), '000000')


def strip_md(s):
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', s)
    s = re.sub(r'(\*\*|~~|<u>|</u>|\*)', '', s)
    return re.sub(r'\\([*\[\]\-\\])', r'\1', s)


def plain(v):
    """Value of a cell (or of a formula result) as Python."""
    if isinstance(v, dict):
        if 'number' in v:
            return v['number']
        if 'markdown' in v:
            return strip_md(v['markdown'])
        if 'date' in v:
            return dt.date.fromisoformat(v['date'])
        if 'dateTime' in v:
            return dt.datetime.fromisoformat(v['dateTime'])
        if 'time' in v:
            return dt.time.fromisoformat(v['time'])
        if 'error' in v:
            return None
        if 'name' in v:
            return v['name']
        return None
    if isinstance(v, list):
        return ', '.join(str(plain(x)) for x in v)
    if isinstance(v, str) and v.startswith("'"):
        return v[1:]
    return v


def cells_of(rng):
    if ':' not in rng:
        rng = f'{rng}:{rng}'
    c1, r1, c2, r2 = range_boundaries(rng)
    for r in range(r1, r2 + 1):
        for c in range(c1, c2 + 1):
            yield r, c


wb = Workbook()
wb.remove(wb.active)
cached = {}  # sheet index -> {coord: value}
for si, sh in enumerate(data['sheets']):
    ws = wb.create_sheet(sh['name'])
    cached[si] = {}
    for r, row in sh['rows'].items():
        for ci, v in enumerate(row, start=1):
            if v is None:
                continue
            cell = ws.cell(row=int(r), column=ci)
            if isinstance(v, dict) and 'formula' in v:
                cell.value = v['formula']
                cached[si][cell.coordinate] = plain(v.get('value'))
            else:
                p = plain(v)
                cell.value = p
                if isinstance(p, str) and p.startswith('='):
                    cell.data_type = 's'
    fonts = {}
    for f in sh.get('formats', []):
        fmt = f['format']
        for rng in f['ranges']:
            for r, c in cells_of(rng):
                cell = ws.cell(row=r, column=c)
                if 'numberFormat' in fmt and fmt['numberFormat'].get('pattern'):
                    cell.number_format = fmt['numberFormat']['pattern']
                if 'fillColor' in fmt:
                    hexv = colour(fmt['fillColor'])
                    cell.fill = PatternFill('solid', start_color=hexv, end_color=hexv)
                if 'alignment' in fmt:
                    a = fmt['alignment']
                    cell.alignment = Alignment(horizontal=a.get('horizontal'), vertical='top' if a.get('wrap') else None,
                                               wrap_text=a.get('wrap') == 'wrap')
                if 'font' in fmt:
                    fonts.setdefault((r, c), {}).update(fmt['font'])
    for (r, c), fo in fonts.items():
        ws.cell(row=r, column=c).font = Font(bold=fo.get('bold'), italic=fo.get('italic'),
                                             color=colour(fo.get('color')))
    for w in sh.get('columnWidths', []):
        cols = w['columns'].split(':')
        a, b = column_index_from_string(cols[0]), column_index_from_string(cols[-1])
        for c in range(a, b + 1):
            ws.column_dimensions[get_column_letter(c)].width = round(max(w['widthInPixels'] - 5, 8) / 7, 2)
    fr, fc = sh.get('lastFrozenRow'), sh.get('lastFrozenColumn')
    if fr or fc:
        col = get_column_letter(column_index_from_string(fc) + 1) if fc else 'A'
        ws.freeze_panes = f'{col}{(fr or 0) + 1}'

if about:
    ws = wb.create_sheet('About')
    ws.column_dimensions['A'].width = 110
    for i, line in enumerate(about, start=1):
        ws.cell(row=i, column=1, value=line).alignment = Alignment(wrap_text=True, vertical='top')
    ws['A1'].font = Font(bold=True, size=13)

wb.calculation.fullCalcOnLoad = True
wb.save(out)

# Store the Sheet's values as cached formula results (openpyxl writes empty ones).
CELL = re.compile(r'<c r="([A-Z]+[0-9]+)"([^>]*)><f>(.*?)</f>(?:<v>[^<]*</v>|<v\s*/>)?</c>', re.S)


def with_value(si):
    def rep(m):
        ref, attrs, f = m.group(1), m.group(2), m.group(3)
        v = cached[si].get(ref)
        attrs = re.sub(r'\s+t="[^"]*"', '', attrs)
        if v is None:
            return f'<c r="{ref}"{attrs}><f>{f}</f></c>'
        if isinstance(v, bool):
            return f'<c r="{ref}"{attrs} t="b"><f>{f}</f><v>{int(v)}</v></c>'
        if isinstance(v, (int, float)):
            return f'<c r="{ref}"{attrs}><f>{f}</f><v>{repr(float(v)) if isinstance(v, float) else v}</v></c>'
        return f'<c r="{ref}"{attrs} t="str"><f>{f}</f><v>{escape(str(v))}</v></c>'
    return rep


tmp = out + '.tmp'
with zipfile.ZipFile(out) as zin, zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        buf = zin.read(item.filename)
        m = re.match(r'xl/worksheets/sheet(\d+)\.xml$', item.filename)
        if m and int(m.group(1)) - 1 in cached:
            buf = CELL.sub(with_value(int(m.group(1)) - 1), buf.decode('utf-8')).encode('utf-8')
        zout.writestr(item, buf)
import os
os.replace(tmp, out)
n = sum(len(v) for v in cached.values())
print(json.dumps({'out': out, 'sheets': [s['name'] for s in data['sheets']], 'formulas': n}))

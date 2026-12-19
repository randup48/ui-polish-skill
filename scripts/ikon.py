"""Ikon app dari glyph font identitas app (bukan ikon stok): favicon SVG, simbol polos, PNG Home Screen/PWA, dan halaman banding.

  python scripts/ikon.py --font "gf:Cormorant Garamond:600i" --teks "&" --latar "#7a1f2b" --tinta "#fbf6ea" --out <dir>
         [--gaya polos,stempel,terbalik,bingkai] [--judul "Walk & Eats"] [--skala 1] [--geser 0,0]

--font  gf:<Nama Google Fonts>:<berat>[i] · fs:<slug-fontshare>:<berat>[i] · <path .ttf/.otf>[:<berat>]  (berat variable di-instance)
--teks  1–2 karakter khas dari wordmark/nama app (mis. "&", "W", "Lc"); --skala/--geser untuk koreksi optik (geser dalam unit 64).
Hasil per gaya di <out>/<gaya>/: favicon.svg, favicon-32.png, simbol.svg (glyph polos warna latar/aksen, untuk di dalam app),
apple-touch-icon.png (180, tanpa sudut & transparansi), icon-192.png, icon-512.png (aman untuk maskable). Plus <out>/banding.html
(tab browser 16px terang/gelap, 16/32/64, ikon Home Screen, wordmark) untuk difoto dengan shot.mjs lalu ditunjukkan ke user.
Butuh: pip install fonttools pillow
"""
import argparse, html, io, os, re, sys, urllib.request
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from PIL import Image, ImageDraw, ImageFont

GAYA = {
    # latar: kotak penuh; isi: (bentuk di atas latar); glyph: (warna, tinggi maks, lebar maks) dalam kotak 64
    'polos':    dict(bg='latar', shapes=[], glyph=('tinta', 40, 46)),
    'stempel':  dict(bg='latar', shapes=[('circle', 32, 32, 25, 'tinta', None), ('ring', 32, 32, 21, 'latar', 1.2)], glyph=('latar', 26, 30)),
    'terbalik': dict(bg='tinta', shapes=[('frame', 5, 5, 54, 54, 'latar', 2.5, 10)], glyph=('latar', 36, 40)),
    'bingkai':  dict(bg='latar', shapes=[('rect', 13, 8, 38, 48, 'tinta', 2), ('frame', 16.5, 11.5, 31, 41, 'latar', 1.5, 0)], glyph=('latar', 25, 26)),
}
UA = {'User-Agent': 'Mozilla/4.0'}  # Google Fonts mengirim .ttf (bukan woff2) untuk UA lama

# Monogram ikon merek terkenal (huruf + warna latar). Tidak lengkap — hanya jaring pengaman untuk kemiripan paling jelas;
# cek kemiripan sungguhan tetap lewat WIPO/PDKI/reverse image (tata-letak.md › Cek kemiripan).
MONOGRAM_TERKENAL = [
    ('f', '#1877f2', 'Facebook'), ('P', '#e60023', 'Pinterest'), ('p', '#e60023', 'Pinterest'), ('N', '#e50914', 'Netflix'),
    ('N', '#000000', 'Netflix'), ('X', '#000000', 'X'), ('t', '#1da1f2', 'Twitter'), ('in', '#0a66c2', 'LinkedIn'),
    ('V', '#1ab7ea', 'Vimeo'), ('v', '#1ab7ea', 'Vimeo'), ('B', '#ff5722', 'Blogger'), ('S', '#00aff0', 'Skype'),
    ('W', '#21759b', 'WordPress'), ('M', '#da291c', "McDonald's"), ('K', '#46178f', 'Kahoot'), ('T', '#0088cc', 'Telegram'),
    ('a', '#ff9900', 'Amazon'), ('G', '#4285f4', 'Google'), ('Y', '#ff0000', 'YouTube'), ('y', '#d32323', 'Yelp'),
    ('Q', '#b92b27', 'Quora'), ('T', '#00ab6c', 'Tokopedia'), ('G', '#00aa13', 'Gojek'), ('G', '#00b14f', 'Grab'),
    ('S', '#ee4d2d', 'Shopee'), ('D', '#5865f2', 'Discord'), ('d', '#118ab2', 'Dana'), ('O', '#4c3494', 'OVO'),
]


def hex_rgb(h):
    h = h.lstrip('#')
    h = ''.join(c * 2 for c in h) if len(h) == 3 else h[:6]
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def cek_monogram(teks, warna):
    """Peringatan bila huruf + warna mirip monogram merek terkenal (huruf sama tanpa beda besar-kecil untuk Ff/Pp dll.)."""
    out = []
    for huruf, hx, merek in MONOGRAM_TERKENAL:
        if teks.strip() != huruf:
            continue
        for w in warna:
            d = sum((x - y) ** 2 for x, y in zip(hex_rgb(w), hex_rgb(hx))) ** .5
            if d < 90:
                out.append(f'"{teks}" di {w} mirip ikon {merek} ({hx}) — ganti glyph atau warna')
    return out


def lisensi(font_path):
    """→ (ringkasan, boleh_untuk_logo: True/False/None) dari tabel name font (ID 13 deskripsi lisensi, ID 14 URL)."""
    n = TTFont(font_path)['name']
    teks, url = (n.getDebugName(13) or ''), (n.getDebugName(14) or '')
    s = f'{teks} {url}'.lower()
    if 'openfontlicense' in s or 'open font license' in s or 'scripts.sil.org/ofl' in s:
        return 'SIL OFL 1.1 — boleh dipakai untuk logo/ikon, logo milik pembuatnya (openfontlicense.org/ofl-faq)', True
    if 'fontshare' in s or 'indian type foundry' in s or 'itf' in s:
        return ('ITF Free Font License (Fontshare) — logo & wordmark diizinkan dan boleh didaftarkan sebagai merek; file font '
                'tidak boleh diubah/dibagikan (fontshare.com/licenses/itf-ffl)'), True
    return f'lisensi tidak dikenali: "{teks[:120]}" {url} — baca lisensinya sebelum dipakai untuk logo', None


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30) as r:
        return r.read()


def load_font(spec, cache):
    """→ path TTF statis (berat sudah di-instance)."""
    os.makedirs(cache, exist_ok=True)
    m = re.match(r'^(gf|fs):([^:]+):?(\d+)?(i?)$', spec)
    if m:
        src, name, weight, ital = m.group(1), m.group(2), m.group(3) or '400', m.group(4) == 'i'
        if src == 'gf':
            fam = name.replace(' ', '+')
            css = fetch(f'https://fonts.googleapis.com/css2?family={fam}:ital,wght@{1 if ital else 0},{weight}').decode()
        else:
            css = fetch(f'https://api.fontshare.com/v2/css?f[]={name}@{weight}{"i" if ital else ""}').decode()
        urls = re.findall(r"url\(['\"]?([^'\")]+\.(?:ttf|otf))['\"]?\)", css)
        if not urls:
            sys.exit(f'Font "{spec}" tidak ketemu (cek nama di fonts.google.com / fontshare.com, dan beratnya tersedia)')
        url = 'https:' + urls[0] if urls[0].startswith('//') else urls[0]
        path = os.path.join(cache, re.sub(r'\W+', '-', f'{name}-{weight}{"i" if ital else ""}') + os.path.splitext(url)[1])
        if not os.path.exists(path):
            open(path, 'wb').write(fetch(url))
        return path
    m = re.match(r'^(.*\.(?:ttf|otf))(?::(\d+))?$', spec, re.I)
    if not m:
        sys.exit(f'Format --font salah: "{spec}" (gf:Nama:600i, fs:slug:700, atau path.ttf[:berat])')
    path, weight = m.group(1), m.group(2)
    f = TTFont(path)
    if 'fvar' in f:
        from fontTools.varLib.instancer import instantiateVariableFont
        axes = {a.axisTag: a.defaultValue for a in f['fvar'].axes}
        if weight and 'wght' in axes:
            axes['wght'] = float(weight)
        f = instantiateVariableFont(f, axes)
        path = os.path.join(cache, os.path.splitext(os.path.basename(path))[0] + f'-{weight or "default"}.ttf')
        f.save(path)
    return path


def glyph_path(font_path, teks):
    """→ (d dalam unit font, bounds (x0, y0, x1, y1)) untuk teks, glyph disambung memakai advance width."""
    f = TTFont(font_path)
    gs, cmap, hmtx = f.getGlyphSet(), f.getBestCmap(), f['hmtx']
    pen, bpen, x = SVGPathPen(gs), BoundsPen(gs), 0
    for ch in teks:
        g = cmap.get(ord(ch))
        if g is None:
            sys.exit(f'Font tidak punya karakter "{ch}"')
        gs[g].draw(TransformPen(pen, (1, 0, 0, 1, x, 0)))
        gs[g].draw(TransformPen(bpen, (1, 0, 0, 1, x, 0)))
        x += hmtx[g][0]
    return pen.getCommands(), bpen.bounds


def layout(bounds, max_h, max_w, skala, geser):
    x0, y0, x1, y1 = bounds
    s = min(max_h / (y1 - y0), max_w / (x1 - x0)) * skala
    cx, cy = 32 + geser[0], 32 + geser[1]
    tx = cx - (x0 + x1) / 2 * s
    ty = cy + (y0 + y1) / 2 * s  # sumbu y font naik → dibalik
    return s, tx, ty


def svg_icon(g, d, bounds, col, skala, geser, rounded=True, bg=True):
    color = lambda k: col[k]
    parts = []
    if bg:
        rx = ' rx="14"' if rounded else ''
        parts.append(f'<rect width="64" height="64"{rx} fill="{color(g["bg"])}"/>')
    for sh in g['shapes']:
        kind = sh[0]
        if kind == 'circle':
            parts.append(f'<circle cx="{sh[1]}" cy="{sh[2]}" r="{sh[3]}" fill="{color(sh[4])}"/>')
        elif kind == 'ring':
            parts.append(f'<circle cx="{sh[1]}" cy="{sh[2]}" r="{sh[3]}" fill="none" stroke="{color(sh[4])}" stroke-opacity=".4" stroke-width="{sh[5]}"/>')
        elif kind == 'rect':
            parts.append(f'<rect x="{sh[1]}" y="{sh[2]}" width="{sh[3]}" height="{sh[4]}" rx="{sh[6]}" fill="{color(sh[5])}"/>')
        elif kind == 'frame':
            parts.append(f'<rect x="{sh[1]}" y="{sh[2]}" width="{sh[3]}" height="{sh[4]}" rx="{sh[7]}" fill="none" stroke="{color(sh[5])}" stroke-width="{sh[6]}"/>')
    gc, mh, mw = g['glyph']
    s, tx, ty = layout(bounds, mh, mw, skala, geser)
    parts.append(f'<path transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f} {-s:.5f})" fill="{color(gc)}" d="{d}"/>')
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' + ''.join(parts) + '</svg>'


def png_icon(g, font_path, teks, bounds, col, skala, geser, size, rounded):
    """Gambar ulang dengan Pillow (supersampling 4×) — tanpa Chrome/cairo."""
    k = size * 4 / 64
    im = Image.new('RGBA', (size * 4, size * 4), (0, 0, 0, 0))
    dr = ImageDraw.Draw(im)
    P = lambda v: v * k
    if rounded:
        dr.rounded_rectangle([0, 0, size * 4 - 1, size * 4 - 1], radius=P(14), fill=col[g['bg']])
    else:
        dr.rectangle([0, 0, size * 4, size * 4], fill=col[g['bg']])
    for sh in g['shapes']:
        kind = sh[0]
        if kind == 'circle':
            dr.ellipse([P(sh[1] - sh[3]), P(sh[2] - sh[3]), P(sh[1] + sh[3]), P(sh[2] + sh[3])], fill=col[sh[4]])
        elif kind == 'ring':
            c = Image.new('RGBA', im.size, (0, 0, 0, 0))
            ImageDraw.Draw(c).ellipse([P(sh[1] - sh[3]), P(sh[2] - sh[3]), P(sh[1] + sh[3]), P(sh[2] + sh[3])], outline=col[sh[4]], width=max(1, round(P(sh[5]))))
            a = c.getchannel('A').point(lambda v: int(v * .4)); c.putalpha(a); im.alpha_composite(c)
        elif kind == 'rect':
            dr.rounded_rectangle([P(sh[1]), P(sh[2]), P(sh[1] + sh[3]), P(sh[2] + sh[4])], radius=P(sh[6]), fill=col[sh[5]])
        elif kind == 'frame':
            w = max(1, round(P(sh[6]))); h = w / 2
            dr.rounded_rectangle([P(sh[1]) - h, P(sh[2]) - h, P(sh[1] + sh[3]) + h, P(sh[2] + sh[4]) + h], radius=P(sh[7]), outline=col[sh[5]], width=w)
    gc, mh, mw = g['glyph']
    s, tx, ty = layout(bounds, mh, mw, skala, geser)
    upm = TTFont(font_path)['head'].unitsPerEm
    font = ImageFont.truetype(font_path, size=max(1, round(upm * s * k)))
    # titik asal glyph (garis dasar, x=0) di kotak 64 = (tx, ty)
    dr = ImageDraw.Draw(im)
    dr.text((P(tx), P(ty)), teks, font=font, fill=col[gc], anchor='ls')
    return im.resize((size, size), Image.LANCZOS)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--font', required=True); ap.add_argument('--teks', required=True)
    ap.add_argument('--latar', required=True, help='warna kotak / aksen app'); ap.add_argument('--tinta', required=True, help='warna glyph di atas latar (kertas/terang)')
    ap.add_argument('--out', required=True); ap.add_argument('--gaya', default='polos,stempel,terbalik')
    ap.add_argument('--judul', default=''); ap.add_argument('--skala', type=float, default=1.0); ap.add_argument('--geser', default='0,0')
    a = ap.parse_args()
    sys.stdout.reconfigure(encoding='utf-8')  # konsol Windows (cp1252) merusak tanda pisah
    geser = tuple(float(v) for v in a.geser.split(','))
    col = {'latar': a.latar, 'tinta': a.tinta}
    font_path = load_font(a.font, os.path.join(a.out, '_font'))
    d, bounds = glyph_path(font_path, a.teks)
    ringkas, boleh = lisensi(font_path)
    mirip = cek_monogram(a.teks, [a.latar, a.tinta])
    catatan = [f'Font: {a.font}', f'Lisensi: {ringkas}'] + [f'PERINGATAN: {m}' for m in mirip] + [
        'Belum dicek: kemiripan dengan merek terdaftar. Unggah <gaya>/icon-512.png ke WIPO Global Brand Database',
        '(branddb.wipo.int → Image, strategi Shape + Concept) dan cari nama + logo di PDKI (pdki-indonesia.dgip.go.id).']
    os.makedirs(a.out, exist_ok=True)
    open(os.path.join(a.out, 'lisensi-dan-kemiripan.txt'), 'w', encoding='utf8').write('\n'.join(catatan) + '\n')
    print(('LISENSI OK: ' if boleh else 'LISENSI PERLU DICEK: ') + ringkas)
    for m in mirip:
        print('PERINGATAN:', m)
    gaya = [x.strip() for x in a.gaya.split(',') if x.strip()]
    for nama in gaya:
        if nama not in GAYA:
            sys.exit(f'Gaya "{nama}" tidak dikenal. Pilihan: {", ".join(GAYA)}')
        g, o = GAYA[nama], os.path.join(a.out, nama)
        os.makedirs(o, exist_ok=True)
        open(os.path.join(o, 'favicon.svg'), 'w', encoding='utf8').write(svg_icon(g, d, bounds, col, a.skala, geser))
        # simbol polos untuk di dalam app: glyph saja, warna aksen, tanpa kotak (tata-letak.md › Logo)
        s, tx, ty = layout(bounds, 56, 60, 1, (0, 0))
        open(os.path.join(o, 'simbol.svg'), 'w', encoding='utf8').write(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f} {-s:.5f})" fill="currentColor" d="{d}"/></svg>')
        png_icon(g, font_path, a.teks, bounds, col, a.skala, geser, 32, True).save(os.path.join(o, 'favicon-32.png'))
        for size, name in [(180, 'apple-touch-icon.png'), (192, 'icon-192.png'), (512, 'icon-512.png')]:
            png_icon(g, font_path, a.teks, bounds, col, a.skala, geser, size, False).convert('RGB').save(os.path.join(o, name))
        print(f'{nama}: {o}')

    judul = html.escape(a.judul or a.teks)
    font_url = os.path.relpath(font_path, a.out).replace(os.sep, '/')
    tab = lambda nama, bg, fg: f'<div class="tab" style="background:{bg};color:{fg}"><img src="{nama}/favicon.svg" width="16" height="16"><span>{judul}</span></div>'
    cards = ''.join(f'''<section><h3>{nama}</h3>
<div class="row">{tab(nama, "#fff", "#1f1f1f")}{tab(nama, "#35363a", "#e8eaed")}</div>
<div class="row"><img src="{nama}/favicon.svg" width="16"><img src="{nama}/favicon.svg" width="32"><img src="{nama}/favicon.svg" width="64">
<div class="home"><img src="{nama}/apple-touch-icon.png" width="76" height="76"><span>{html.escape((a.judul or a.teks)[:14])}</span></div>
<span class="simbol" style="color:{a.latar}"><img src="{nama}/simbol.svg" width="0" height="0" alt="">{open(os.path.join(a.out, nama, 'simbol.svg'), encoding='utf8').read()}</span></div></section>''' for nama in gaya)
    open(os.path.join(a.out, 'banding.html'), 'w', encoding='utf8').write(f'''<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Banding ikon</title><style>@font-face{{font-family:Id;src:url("{font_url}")}}
body{{margin:0;padding:24px 16px;font:13px system-ui;background:#eceae6;color:#1c1917}}
.wm{{font:64px/1 Id;margin:0 0 20px;color:{a.latar}}} .grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px}}
section{{background:#fff;border-radius:10px;padding:16px}} h3{{margin:0 0 12px;font-size:13px;text-transform:uppercase;letter-spacing:.06em}}
.row{{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:12px}}
.tab{{display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:8px 8px 0 0;width:170px;font-size:12px;border:1px solid #0001}}
.home{{display:grid;justify-items:center;gap:4px;padding:10px 12px;border-radius:12px;background:linear-gradient(#5b6e8c,#2d3b52);color:#fff;font-size:11px}}
.home img{{border-radius:17px}} .simbol svg{{width:40px;height:40px;display:block}}</style>
<p class="wm">{judul}</p><div class="grid">{cards}</div></html>''')
    print(f'banding: {os.path.join(a.out, "banding.html")}')


if __name__ == '__main__':
    main()

"""Pilih & uji palet app: ukur warna dari gambar referensi, turunkan token terang/gelap dari aksen, cek, bandingkan.

  python scripts/palet.py ekstrak <gambar> [jumlah]       warna dominan + warna paling berona: hex, oklch, porsi (butuh pillow)
  python scripts/palet.py buat '<json>' | <file.json> --out <dir>
        json: {"judul":"Nama app","pesaing":["#hex",...],"teks":{"judul":"…","isi":"…","aksi":"…"},
               "arah":[{"nama":"…","alasan":"…","aksen":"#hex","netral":<hue, opsional>,"pekat":<chroma latar terang, 0–0.02>}, …]}
        hasil: <dir>/<nama>.css (token terang + gelap), laporan.txt, banding.html (difoto dengan shot.mjs)
  python scripts/palet.py uji                             uji mandiri
Aturan di baliknya: reference/palet.md & reference/warna.md. Aksen tidak pernah diubah diam-diam; versi untuk teks dibuat terpisah.
"""
import html, json, math, os, re, sys

# ---------- ruang warna ----------
def rgb(h):
    h = h.lstrip('#'); h = ''.join(c * 2 for c in h) if len(h) == 3 else h
    if not re.fullmatch(r'[0-9a-fA-F]{6}', h): sys.exit(f'Warna salah: "#{h}" (pakai #rrggbb)')
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
lin = lambda v: v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
gam = lambda v: 12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055
def lab_lin(r, g, b):
    l, m, s = (x ** (1 / 3) if x > 0 else 0 for x in (0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b,
              0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b, 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b))
    return (0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s)
lab = lambda h: lab_lin(*map(lin, rgb(h)))
def lch(h):
    L, a, b = lab(h); return L, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360
def lin_of(L, C, H):
    a, b = C * math.cos(math.radians(H)), C * math.sin(math.radians(H))
    l, m, s = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3, (L - 0.1055613458 * a - 0.0638541728 * b) ** 3, (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    return (4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
            -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s)
def muat(L, C, H):
    """Turunkan chroma sampai masuk sRGB, supaya hue tidak bergeser karena dipotong."""
    while C > 0 and not all(-0.0005 <= v <= 1.0005 for v in lin_of(L, C, H)): C -= 0.002
    return L, max(C, 0), H
def hx(L, C, H):
    return '#' + ''.join(f'{round(gam(min(1, max(0, v))) * 255):02x}' for v in lin_of(*muat(L, C, H)))
def lum(h):
    r, g, b = map(lin, rgb(h)); return 0.2126 * r + 0.7152 * g + 0.0722 * b
def kontras(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True); return (x + 0.05) / (y + 0.05)
beda = lambda a, b: math.dist(lab(a), lab(b))
dhue = lambda a, b: abs((a - b + 180) % 360 - 180)
# simulasi buta warna merah-hijau (Machado 2009, tingkat penuh), di RGB linear
CVD = {'deutan': ((.367322, .860646, -.227968), (.280085, .672501, .047413), (-.011820, .042940, .968881)),
       'protan': ((.152286, 1.052583, -.204868), (.114503, .786281, .099216), (-.003882, -.048116, 1.051998))}
def simulasi(h, jenis):
    v = list(map(lin, rgb(h)))
    return lab_lin(*(min(1, max(0, sum(a * b for a, b in zip(row, v)))) for row in CVD[jenis]))

# ---------- token ----------
def cari(C, H, latar, target, turun, L):
    """L terdekat dari titik mulai yang mencapai kontras target di semua latar."""
    while 0.05 < L < 0.99:
        w = hx(L, C, H)
        if min(kontras(w, b) for b in latar) >= target: return w
        L += -0.005 if turun else 0.005
    return '#000000' if turun else '#ffffff'
def hue_status(H, berona):
    bahaya, sukses, awas = 25, 150, 75
    if berona:
        if dhue(H, 25) <= 18: bahaya = 45 if H <= 25 or H > 300 else 8   # aksen merah: geser menjauh, ke bata atau crimson
        elif 43 < H <= 75: bahaya = 12                                   # aksen oranye/terakota: crimson
        if dhue(H, 150) <= 25: sukses = 128 if H >= 150 else 172
    return dict(bahaya=bahaya, sukses=sukses, awas=awas)
def token(ar, gelap):
    aL, aC, aH = lch(ar['aksen']); n = float(ar.get('netral', aH)); berona = aC >= 0.04
    p = float(ar.get('pekat', 0.006 if berona else 0.002)); N = lambda L, C: hx(L, C, n)
    st = hue_status(aH, berona)
    if gelap:
        q = min(p, 0.007) if p < 0.006 else 0.007
        t = {'bg': N(.17, q), 'surface': N(.215, q + .001), 'surface-2': N(.25, q + .002), 'line': N(.32, q + .003)}
        dasar = [t['bg'], t['surface'], t['surface-2']]
        t |= {'ink': N(.95, .004), 'ink-2': N(.79, .007), 'ink-3': cari(.009, n, dasar, 4.5, False, .64)}
        ak = ar['aksen'] if kontras(ar['aksen'], t['bg']) >= 3 else cari(aC * .92, aH, [t['bg']], 3, False, aL)
        t['accent'], t['accent-text'] = ak, cari(aC * .85, aH, dasar, 4.5, False, max(aL, .62))
        s = lambda k: cari(.14, st[k], dasar, 4.5, False, .70)
    else:
        t = {'bg': N(.975, p), 'surface': N(.995, p * .4), 'surface-2': N(.945, p * 1.3), 'line': N(.885, p * 1.6)}
        dasar = [t['bg'], t['surface'], t['surface-2']]
        t |= {'ink': N(.22, .012 if berona else .004), 'ink-2': N(.42, .014 if berona else .004), 'ink-3': cari(.014 if berona else .004, n, dasar, 4.5, True, .56)}
        t['accent'], t['accent-text'] = ar['aksen'], cari(aC, aH, dasar, 4.5, True, min(aL, .60))
        s = lambda k: cari(.15, st[k], dasar, 4.5, True, .58)
    terang, tua = '#ffffff', hx(.20, min(aC, .04), aH)
    t['on-accent'] = max((terang, tua), key=lambda w: kontras(w, t['accent']))
    t['success'], t['warning'], t['danger'] = s('sukses'), s('awas'), s('bahaya')
    return t

def periksa(ar, T, pesaing):
    """→ (gagal, catatan). gagal = harus diperbaiki; catatan = perlu diputuskan manusia."""
    g, c = [], []
    for tema, t in T.items():
        for a, b, m in [('ink', 'surface-2', 7), ('ink-2', 'surface-2', 4.5), ('ink-3', 'surface-2', 4.5), ('accent-text', 'surface-2', 4.5), ('on-accent', 'accent', 4.5),
                        ('success', 'surface-2', 4.5), ('warning', 'surface-2', 4.5), ('danger', 'surface-2', 4.5)]:
            k = kontras(t[a], t[b])
            if k < m: g.append(f'{tema}: {a} di {b} {k:.2f}:1 (perlu {m})')
        if kontras(t['accent'], t['bg']) < 3: c.append(f'{tema}: isi aksen {kontras(t["accent"], t["bg"]):.1f}:1 ke latar. Pakai accent-text untuk ikon, garis, dan ring fokus; tombol beri tepi.')
        if beda(t['accent-text'], t['danger']) < .10: c.append(f'{tema}: aksen dan bahaya berdekatan. Tombol hapus jangan mengandalkan warna saja.')
    if any(math.dist(simulasi(t['success'], j), simulasi(t['danger'], j)) < .10 for t in T.values() for j in CVD):
        c.append('Sukses dan bahaya mirip untuk buta warna merah-hijau. Status wajib disertai ikon atau tulisan.')
    L, C, H = lch(ar['aksen']); n = float(ar.get('netral', H)); p = float(ar.get('pekat', .006))
    if 268 <= H <= 312 and C > .09: c.append('KLISE: ungu/indigo adalah warna bawaan desain AI. Boleh hanya kalau alasannya khusus app ini.')
    if 50 <= n <= 110 and p >= .01 and 25 <= H <= 65 and C > .06: c.append('KLISE: krem + terakota adalah bawaan AI yang kedua. Boleh hanya kalau alasannya khusus app ini.')
    for x in pesaing:
        if beda(ar['aksen'], x) < .08: c.append(f'Mirip pesaing {x} (jarak {beda(ar["aksen"], x):.3f}).')
    return g, list(dict.fromkeys(c))

URUT = ['bg', 'surface', 'surface-2', 'line', 'ink', 'ink-2', 'ink-3', 'accent', 'accent-text', 'on-accent', 'success', 'warning', 'danger']
def css(t, sel, skema):
    b = [f'  --{k}: {t[k]};' + ' ' * (22 - len(k)) + '/* oklch({:.3f} {:.3f} {:.0f}) */'.format(*lch(t[k])) for k in URUT]
    return f'{sel} {{\n' + '\n'.join(b) + f'\n  color-scheme: {skema};\n}}\n'

def mock(t, tx):
    v = ';'.join(f'--{k}:{x}' for k, x in t.items()); e = html.escape
    st = ''.join(f'<span class="s" style="color:var(--{k})">{i} {n}</span>' for k, i, n in (('success', '✓', 'Tersimpan'), ('warning', '!', 'Hampir penuh'), ('danger', '×', 'Gagal')))
    return f'''<div class="m" style="{v}"><div class="top"><b>{e(tx["app"])}</b><span class="nav on">{e(tx["nav1"])}</span><span class="nav">{e(tx["nav2"])}</span></div>
<div class="k"><h4>{e(tx["judul"])}</h4><p>{e(tx["isi"])} <a>{e(tx["tautan"])}</a></p><small>{e(tx["kecil"])}</small><div class="r"><button>{e(tx["aksi"])}</button><button class="q">{e(tx["aksi2"])}</button></div></div><div class="r">{st}</div></div>'''

def buat(cfg, out):
    os.makedirs(out, exist_ok=True); kartu, lap, total = '', [], 0
    tx = dict(app=cfg.get('judul', 'Nama app'), nav1='Beranda', nav2='Tersimpan', judul='Judul layar', isi='Satu kalimat isi yang biasa muncul di app ini.',
              tautan='Lihat detail', kecil='Keterangan kecil', aksi='Aksi utama', aksi2='Batal') | cfg.get('teks', {})
    if not cfg.get('arah'): sys.exit('json butuh "arah": [{"nama","alasan","aksen"}, …]')
    for ar in cfg['arah']:
        if not ar.get('alasan'): sys.exit(f'Arah "{ar.get("nama")}" tanpa "alasan". Palet tanpa alasan belum boleh ditunjukkan (palet.md).')
        T = {'terang': token(ar, False), 'gelap': token(ar, True)}; g, c = periksa(ar, T, cfg.get('pesaing', [])); total += len(g)
        f = re.sub(r'[^a-z0-9]+', '-', ar['nama'].lower()).strip('-') or 'arah'
        open(os.path.join(out, f + '.css'), 'w', encoding='utf8').write('/* ' + f'{ar["nama"]}: {ar["alasan"]}'.replace('*/', '') + ' */\n' + css(T['terang'], ':root', 'light') + css(T['gelap'], ':root[data-theme="dark"]', 'dark'))
        lap += [f'== {ar["nama"]} ({ar["aksen"]}, oklch {" ".join(f"{x:.3f}" if i < 2 else f"{x:.0f}" for i, x in enumerate(lch(ar["aksen"])))})', '  ' + ar['alasan']] + [f'  GAGAL   {x}' for x in g] + [f'  catatan {x}' for x in c] + ([] if g else ['  kontras: semua lulus']) + ['']
        t = T['terang']; porsi = ''.join(f'<i style="flex:{n};background:{t[k]}"></i>' for k, n in (('bg', 45), ('surface', 20), ('surface-2', 10), ('ink', 13), ('accent', 9), ('success', 1), ('warning', 1), ('danger', 1)))
        kartu += f'<section><h2>{html.escape(ar["nama"])}</h2><p class="al">{html.escape(ar["alasan"])}</p><div class="p">{porsi}</div>{mock(T["terang"], tx)}{mock(T["gelap"], tx)}<ul>{"".join(f"<li>{html.escape(x)}</li>" for x in g + c)}</ul></section>'
    open(os.path.join(out, 'laporan.txt'), 'w', encoding='utf8').write('\n'.join(lap))
    open(os.path.join(out, 'banding.html'), 'w', encoding='utf8').write(f'''<!doctype html><html lang="id"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Banding palet</title><style>
body{{margin:0;padding:28px;background:#e6e6e6;color:#1b1b1b;font:15px/1.5 system-ui,sans-serif}}h1{{font-size:22px;margin:0 0 18px}}main{{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;align-items:start}}
section{{background:#fff;padding:20px;border-radius:12px}}h2{{margin:0;font-size:18px}}.al{{margin:4px 0 14px;color:#444;min-height:4.5em}}.p{{display:flex;height:44px;border:1px solid #0002;border-radius:6px;overflow:hidden;margin-bottom:14px}}
.m{{background:var(--bg);color:var(--ink);padding:16px;border-radius:10px;border:1px solid var(--line);margin-bottom:12px}}.top,.r{{display:flex;gap:12px;align-items:center;flex-wrap:wrap}}.top b{{margin-right:auto}}.nav{{color:var(--ink-2);font-size:14px}}.on{{color:var(--accent-text);font-weight:600}}
.k{{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:16px;margin:12px 0}}h4{{margin:0 0 4px;font-size:18px}}.k p{{margin:0 0 6px;color:var(--ink-2)}}.k a{{color:var(--accent-text);text-decoration:underline}}small{{color:var(--ink-3)}}.k .r{{margin-top:12px}}
button{{font:600 14px system-ui;padding:10px 16px;border-radius:8px;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent)}}.q{{background:none;border-color:var(--line);color:var(--ink)}}.s{{font-size:14px;font-weight:600}}ul{{margin:0;padding-left:18px;font-size:13px;color:#444}}</style>
<h1>{html.escape(cfg.get("judul", "Banding palet"))}</h1><main>{kartu}</main></html>''')
    print('\n'.join(lap) + f'banding: {os.path.join(out, "banding.html")}'); return total

def ekstrak(path, n=6):
    from PIL import Image
    im = Image.open(path).convert('RGB'); im.thumbnail((240, 240)); q = im.quantize(48, method=Image.Quantize.MEDIANCUT); pal = q.getpalette(); tot = im.width * im.height
    grup = []
    for k, i in sorted(q.getcolors(), reverse=True):
        h = '#%02x%02x%02x' % tuple(pal[i * 3:i * 3 + 3]); s = next((x for x in grup if beda(x[0], h) < .07), None)
        if s: s[1] += k
        else: grup.append([h, k])
    grup.sort(key=lambda x: -x[1]); aks = sorted((x for x in grup if x[1] / tot > .002), key=lambda x: -lch(x[0])[1])[:3]
    for judul, isi in (('Dominan', grup[:n]), ('Paling berona', aks)):
        print(judul)
        for h, k in isi: print('  {}  oklch({:.2f} {:.3f} {:.0f})  {:.1f}%'.format(h, *lch(h), k / tot * 100))

def uji():
    s = []
    L, C, H = lch('#ff0000'); s.append(('oklch merah', abs(L - .628) < .002 and abs(C - .2577) < .002 and abs(H - 29.2) < .3))
    s.append(('kontras hitam-putih', abs(kontras('#000', '#fff') - 21) < .01))
    s.append(('bolak-balik hex', all(beda(h, hx(*lch(h))) < .004 for h in ('#7a1f2b', '#0a66c2', '#ffc21a', '#1f9e93', '#777777'))))
    jelek = []
    for H in range(0, 360, 10):
        for L, C in ((.35, .1), (.55, .18), (.7, .15), (.85, .16), (.5, .01)):
            a = {'nama': 'x', 'alasan': 'x', 'aksen': hx(L, C, H)}
            jelek += [(a['aksen'], x) for x in periksa(a, {'terang': token(a, False), 'gelap': token(a, True)}, [])[0]]
    s.append((f'180 aksen lulus kontras terang & gelap {jelek[:3] or ""}', not jelek))
    ck = lambda a, **k: ' '.join(periksa(d := {'nama': 'x', 'alasan': 'x', 'aksen': a, **k}, {'terang': token(d, False)}, ['#0a66c2'])[1])
    s.append(('menangkap ungu AI', 'KLISE: ungu' in ck('#6366f1'))); s.append(('menangkap krem + terakota', 'KLISE: krem' in ck('#c2613a', netral=80, pekat=.014)))
    s.append(('menangkap mirip pesaing', 'Mirip pesaing' in ck('#0d6bc8'))); s.append(('hijau tua tidak ditandai klise', 'KLISE' not in ck('#1f6f4a')))
    for n, ok in s: print(('ok    ' if ok else 'GAGAL ') + n)
    return sum(not ok for _, ok in s)

if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8'); a = sys.argv[1:]
    if a[:1] == ['ekstrak'] and len(a) > 1: ekstrak(a[1], int(a[2]) if len(a) > 2 else 6)
    elif a[:1] == ['uji']: sys.exit(1 if uji() else 0)
    elif a[:1] == ['buat'] and len(a) >= 4 and a[2] == '--out':
        sys.exit(1 if buat(json.loads(open(a[1], encoding='utf8').read() if os.path.exists(a[1]) else a[1]), a[3]) else 0)
    else: sys.exit(__doc__)

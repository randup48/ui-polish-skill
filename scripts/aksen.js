// Cek porsi warna pekat: berapa persen layar yang LATARNYA berwarna pekat (aksen/merek), bukan netral.
// Lahir dari kasus nyata: warna merek dipakai jadi latar sidebar penuh → app penuh gambar jadi "hijau mentereng". Kontras lolos (9,5:1),
// tapi kontras tidak mengukur luas. Ini menjalankan "tes lama" dari identitas-brand palet.md secara otomatis. Dipakai otomatis oleh cek.mjs.
//
// Cara ukur: titik tiap 10px di viewport → elemen paling atas yang punya latar (alfa ≥ 0,5). Gambar, video, canvas, SVG besar, dan
// latar url(...) dihitung KONTEN dan tidak ikut dinilai (warna foto bukan warna UI). Warna disebut pekat bila chroma OKLCH ≥ 0,06.
//
// Menandai:
//  bidangPekat — latar pekat menutup lebih dari batas layar (default 15%; app kerja yang dipakai lama biasanya < 10%).
//  bidangLuas  — SATU elemen (sidebar, header, banner) berlatar pekat menutup ≥ 8% layar, walau totalnya masih di bawah batas.
//                Tombol utama, chip, menu aktif tidak pernah sebesar itu; bidang sebesar itu adalah latar, bukan penanda.
//  Ubah batas dengan window.__aksenMax = 0.25 / window.__aksenBidang = 0.2 di --before bila memang halaman hero/landing — dan tulis alasannya.
// Hasilnya kandidat: lihat screenshot. Yang wajar hijau: logo, tombol utama, menu aktif, link, ring fokus. Bidang luas: netral.
(() => {
  const MAX = typeof window.__aksenMax === 'number' ? window.__aksenMax : 0.15;
  const BIDANG = typeof window.__aksenBidang === 'number' ? window.__aksenBidang : 0.08;
  const STEP = 10;
  const vw = innerWidth, vh = innerHeight;
  const out = { bidangPekat: [], bidangLuas: [], info: [] };

  // sRGB → OKLab → chroma & lightness
  const lin = (c) => (c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  const oklch = (r, g, b) => {
    [r, g, b] = [r, g, b].map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return { L, C: Math.hypot(A, B) };
  };
  const parse = (c) => {
    const m = c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  };
  const hex = ({ r, g, b }) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const desc = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${cls}`;
  };
  const isContent = (el, s) => {
    if (/^(IMG|VIDEO|CANVAS|PICTURE|IFRAME|OBJECT|EMBED)$/.test(el.tagName)) return true;
    if (el.tagName.toLowerCase() === 'svg' || el.closest?.('svg')) {
      const svg = el.closest('svg') ?? el, r = svg.getBoundingClientRect();
      return r.width > 48 && r.height > 48; // ilustrasi/gambar; ikon kecil tetap UI
    }
    return /url\(/.test(s.backgroundImage);
  };

  let total = 0, content = 0, pekat = 0;
  const byColor = new Map();
  const byEl = new Map();
  for (let y = STEP / 2; y < vh; y += STEP) {
    for (let x = STEP / 2; x < vw; x += STEP) {
      total++;
      let hit = null;
      for (const el of document.elementsFromPoint(x, y)) {
        const s = getComputedStyle(el);
        if (isContent(el, s)) { hit = 'konten'; break; }
        const c = parse(s.backgroundColor);
        if (c && c.a >= 0.5) { hit = { el, c }; break; }
      }
      if (hit === 'konten') { content++; continue; }
      if (!hit) continue; // kanvas browser (putih) = netral
      const { L, C } = oklch(hit.c.r, hit.c.g, hit.c.b);
      if (C < 0.06) continue;
      pekat++;
      const k = hex(hit.c);
      const e = byColor.get(k) ?? { n: 0, els: new Map(), L, C };
      e.n++;
      const d = desc(hit.el);
      e.els.set(d, (e.els.get(d) ?? 0) + 1);
      byColor.set(k, e);
      const b = byEl.get(hit.el) ?? { n: 0, k, d };
      b.n++;
      byEl.set(hit.el, b);
    }
  }

  const ui = total - content; // dinilai terhadap layar, tapi konten dicatat supaya jelas berapa yang diabaikan
  const share = pekat / total;
  const pct = (n) => `${Math.round((n / total) * 100)}%`;
  out.info.push(`latar pekat ${pct(pekat)} layar (batas ${Math.round(MAX * 100)}%), konten gambar ${pct(content)} diabaikan, UI ${pct(ui)}`);
  if (share > MAX) {
    const top = [...byColor.entries()].sort((a, b) => b[1].n - a[1].n).slice(0, 3)
      .map(([k, e]) => `${k} ${pct(e.n)} (${[...e.els.entries()].sort((a, b) => b[1] - a[1]).slice(0, 2).map(([d]) => d).join(', ')})`);
    out.bidangPekat.push(`latar berwarna pekat menutup ${pct(pekat)} layar, batas ${Math.round(MAX * 100)}% — ${top.join('; ')}. ` +
      'Warna merek untuk menandai (logo, tombol utama, menu aktif, link, fokus), bukan latar bidang luas: jadikan netral berona (identitas-brand palet.md › tes lama)');
  }
  for (const b of [...byEl.values()].sort((a, b) => b.n - a.n))
    if (b.n / total >= BIDANG)
      out.bidangLuas.push(`${b.d} berlatar ${b.k} menutup ${pct(b.n)} layar (batas satu bidang ${Math.round(BIDANG * 100)}%) — ` +
        'bidang luas sebaiknya netral berona; warna merek cukup di logo, tombol, menu aktif, link (identitas-brand palet.md › tes lama)');
  out.bidangLuas = out.bidangLuas.slice(0, 4);
  return out;
})()

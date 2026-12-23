// Cek hierarki teks: apa yang ditangkap mata duluan, dan apakah itu memang isi yang dicari pengguna. Dipakai otomatis oleh cek.mjs.
// Lahir dari kasus nyata: semua cek lain bersih (kontras lolos, rata, tanpa tumpang tindih), tapi mata tidak tahu harus ke mana
// karena label, status, tautan, dan tombol sama gelap & sama tebalnya dengan nama item.
//
// Kekuatan teks = ukuran × berat × jarak terang-gelap ke latar (OKLab) × sedikit bonus warna/isian. Perkiraan, bukan ukuran persepsi yang pasti.
//
// Menandai:
//  fokusKalah    — ada teks yang sama kuat atau lebih kuat dari fokus layar. Fokus = window.__fokus (selector CSS), dari opsi "fokus" cek.mjs.
//                  Judul halaman (h1) boleh sampai 1,3× fokus; teks lain harus ≤ 0,85×.
//  itemRamai     — satu kartu/baris daftar punya > 4 hal yang minta perhatian (teks ≥ 600, teks berwarna, tombol berbingkai/berisi).
//  tombolNgambang — tombol ikon tanpa tulisan di kartu/baris yang tidak punya bingkai atau latar: tidak kelihatan bisa ditekan.
//  tebalBerlebih — > 45% potongan teks di layar pertama memakai berat ≥ 600: kalau semua tebal, tidak ada yang tebal.
//  tintaRata     — > 75% huruf di layar memakai tinta paling pekat: tidak ada yang mundur. Paragraf bacaan (≥ 80 huruf) tidak dihitung.
//  abuKembar     — dua warna teks netral yang bedanya nyaris tak terlihat (selisih L 0,015–0,07): gabung, atau jauhkan.
// Hasilnya kandidat: cocokkan dengan foto `<layar>-picing.png` (layar yang diburamkan).
(() => {
  const vw = innerWidth, vh = innerHeight;
  const out = { fokusKalah: [], itemRamai: [], tombolNgambang: [], tebalBerlebih: [], tintaRata: [], abuKembar: [], info: [] };
  const cs = (el) => getComputedStyle(el);
  const ctx = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  const memo = new Map();
  const rgba = (c) => {
    if (memo.has(c)) return memo.get(c);
    ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = '#000'; ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    const v = [r, g, b, a / 255];
    memo.set(c, v);
    return v;
  };
  const over = (t, b) => [0, 1, 2].map((i) => t[i] * t[3] + b[i] * (1 - t[3])).concat(1);
  const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lab = (c) => {
    const [r, g, b] = c.map(lin);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return { L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      C: Math.hypot(1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s) };
  };
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  // Latar dari background-color saja; tekstur/gambar di atasnya diabaikan (perkiraan).
  const bgOf = (el) => {
    const layers = [];
    for (let p = el; p; p = p.parentElement) { const c = rgba(cs(p).backgroundColor); if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; } }
    return layers.reverse().reduce((b, t) => over(t, b), cs(document.documentElement).colorScheme.startsWith('dark') ? [18, 18, 18, 1] : [255, 255, 255, 1]);
  };
  const alpha = (el) => { let o = 1; for (let p = el; p; p = p.parentElement) o *= Number(cs(p).opacity); return o; };
  const text = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').trim().replace(/\s+/g, ' ');
  const shown = (el) => {
    if (el.closest('[hidden], [inert], script, style, noscript, svg, option')) return false;
    const s = cs(el), r = el.getBoundingClientRect();
    return s.visibility !== 'hidden' && s.display !== 'none' && r.width > 1 && r.height > 1 && r.bottom > 0 && r.top < vh && r.right > 0 && r.left < vw;
  };
  const ctrl = 'button, [role="button"], a, summary';
  // bingkai/isian milik tombol: ikut minta perhatian walau hurufnya biasa
  const framed = (el) => {
    const s = cs(el), b = rgba(s.backgroundColor), t = rgba(s.borderTopColor);
    const box = ['Top', 'Right', 'Bottom', 'Left'].every((k) => parseFloat(s[`border${k}Width`]) > 0 && s[`border${k}Style`] !== 'none') && t[3] > 0.1;
    const base = bgOf(el.parentElement ?? el), garis = box ? Math.abs(lab(over(t, base)).L - lab(base).L) : 0; // tipis (< 0,12) = penanda, bukan rebutan perhatian
    const isi = Math.abs(lab(over(b, base)).L - lab(base).L);
    const fill = b[3] > 0.5 && Math.abs(lab(b).L - lab(bgOf(el.parentElement ?? el)).L) > 0.15;
    return { box: garis >= 0.12, fill, tanda: garis > 0.03 || isi > 0.02 || s.boxShadow !== 'none' };
  };
  const name = (e) => `"${e.t.slice(0, 26)}"`;
  const style = (e) => `${Math.round(e.size)}px/${e.w} ${e.hex}`;

  const items = [];
  for (const el of document.body.querySelectorAll('*')) {
    const t = text(el);
    if (!/[\p{L}\p{N}]/u.test(t) || !shown(el) || el.closest('[aria-hidden="true"]')) continue;
    const s = cs(el), o = alpha(el);
    if (o < 0.05) continue;
    const bg = bgOf(el), raw = rgba(s.color), fg = over([raw[0], raw[1], raw[2], raw[3] * o], bg);
    const a = lab(fg), b = lab(bg), size = parseFloat(s.fontSize), w = Number(s.fontWeight) || 400;
    const c = el.closest(ctrl), fill = !!c && framed(c).fill;
    const dL = Math.abs(a.L - b.L);
    items.push({ el, t, size, w, dL, L: a.L, C: a.C, hex: hex(fg), fill,
      k: size * (1 + ((w - 400) / 300) * 0.35) * dL * (1 + Math.min(a.C, 0.2)) * (fill ? 1.4 : 1) });
  }
  if (!items.length) return out;

  // --- urutan mata: satu wakil per gaya, dari yang terkuat
  const byStyle = new Map();
  for (const e of [...items].sort((a, b) => b.k - a.k)) { const k = style(e); if (!byStyle.has(k)) byStyle.set(k, e); }
  const order = [...byStyle.values()];
  out.info.push(`urutan mata: ${order.slice(0, 5).map((e, i) => `${i + 1}. ${name(e)} ${style(e)} (${Math.round((e.k / order[0].k) * 100)})`).join(' · ')}`);

  // --- fokus
  const sel = window.__fokus;
  if (sel) {
    const roots = [...document.querySelectorAll(sel)];
    const f = items.filter((e) => roots.some((r) => r === e.el || r.contains(e.el))).sort((a, b) => b.k - a.k)[0];
    if (!f) out.fokusKalah.push(`fokus "${sel}" tidak terlihat di layar pertama — isi yang dicari pengguna harus kelihatan tanpa menggulir`);
    else {
     const nama = (roots.find((r) => r === f.el || r.contains(f.el)).textContent.trim().replace(/\s+/g, ' ')).slice(0, 26);
     for (const e of order) {
      if (roots.some((r) => r === e.el || r.contains(e.el) || e.el.contains(r))) continue;
      const max = e.el.closest('h1') ? 1.3 : 0.85, x = e.k / f.k;
      if (x > max) out.fokusKalah.push(`${name(e)} ${style(e)} = ${x.toFixed(2)}× fokus "${nama}" ${style(f)} (batas ${max}×) — kecilkan/redupkan yang ini dulu, baru kuatkan fokusnya`);
     }
    }
    out.fokusKalah = out.fokusKalah.slice(0, 5);
  } else out.info.push('fokus belum ditentukan: beri "fokus": "<selector isi yang paling dicari>" di --screens (atau --fokus) supaya fokusKalah ikut dicek');

  // --- item daftar yang ramai
  const groups = new Map();
  for (const p of document.body.querySelectorAll('*')) {
    const kids = new Map();
    for (const c of p.children) {
      const k = `${c.tagName.toLowerCase()}${c.classList[0] ? '.' + c.classList[0] : ''}`;
      if (!/^(tr|td|th|option)/.test(k)) (kids.get(k) ?? kids.set(k, []).get(k)).push(c);
    }
    for (const [k, els] of kids) if (els.length >= 2) groups.set(`${k}|${groups.size}`, els);
  }
  const seen = new Set(), polos = new Set();
  for (const [key, els] of groups) {
    const k = key.split('|')[0];
    if (seen.has(k)) continue;
    // item daftar = isinya sebentuk; dua kolom halaman yang kebetulan sekelas bukan daftar
    const bentuk = els.map((it) => new Set([...it.children].map((c) => `${c.tagName}${c.classList[0] ?? ''}`)));
    const mirip = (a, b) => [...a].filter((x) => b.has(x)).length / new Set([...a, ...b]).size;
    if (bentuk.slice(1).every((b) => mirip(bentuk[0], b) < 0.6)) continue;
    let worst = null;
    for (const it of els) {
      const mine = items.filter((e) => it.contains(e.el));
      if (mine.length < 3 || it.getBoundingClientRect().height < 48 || it.getBoundingClientRect().height > vh * 0.9) continue;
      const sig = new Map();
      for (const e of mine) {
        // huruf hias di dalam judul = satu hal dengan judulnya
        const host = e.el.closest(ctrl) ?? e.el.closest('h1, h2, h3, h4, h5, h6') ?? e.el;
        if (e.w >= 600 || (e.C >= 0.07 && e.dL > 0.2)) sig.set(host, e.t);
      }
      for (const c of it.querySelectorAll(ctrl)) if (shown(c) && !sig.has(c)) { const f = framed(c); if (f.box || f.fill) sig.set(c, c.getAttribute('aria-label') || c.textContent.trim().replace(/\s+/g, ' ')); }
      if (!worst || sig.size > worst.size) worst = sig;
    }
    for (const it of els) for (const c of it.querySelectorAll('button, [role="button"]')) {
      const tulisan = /[\p{L}\p{N}]/u.test(c.innerText ?? '');
      if (!tulisan && shown(c) && c.querySelector('svg, img, i') && !framed(c).tanda) polos.add(c.getAttribute('aria-label') || c.title || 'tanpa nama');
    }
    if (worst && worst.size > 4) {
      seen.add(k);
      out.itemRamai.push(`${k}: ${worst.size} hal minta perhatian per item (maks 4) — ${[...worst.values()].map((t) => `"${t.slice(0, 18)}"`).slice(0, 12).join(', ')}. Pilih yang dipakai untuk memutuskan; sisanya berat 400–500, warna redup, bingkai paling tipis`);
    }
  }
  out.itemRamai = out.itemRamai.slice(0, 3);
  if (polos.size) out.tombolNgambang.push(`tombol ikon tanpa tulisan, bingkai, atau latar: ${[...polos].slice(0, 6).map((t) => `"${t}"`).join(', ')} — beri bingkai/latar tipis atau tampilkan tulisannya (hierarki.md › Tombol yang diredupkan)`);

  if (items.length >= 12) {
    // --- tebal di mana-mana
    const bold = items.filter((e) => e.w >= 600);
    if (bold.length / items.length > 0.45)
      out.tebalBerlebih.push(`${Math.round((bold.length / items.length) * 100)}% potongan teks berberat ≥ 600 (batas 45%) — sisakan untuk judul, nama item, angka kunci, dan pilihan aktif`);
    // --- semua pekat
    const short = items.filter((e) => e.t.length < 80 && !e.fill);
    const top = Math.max(...short.map((e) => e.dL)), n = (l) => l.reduce((s, e) => s + e.t.length, 0);
    const share = n(short.filter((e) => e.dL >= top * 0.92)) / n(short);
    if (share > 0.75) out.tintaRata.push(`${Math.round(share * 100)}% huruf memakai tinta paling pekat (batas 75%) — turunkan keterangan ke --ink-2 dan meta/label ke --ink-3 (hierarki.md › Tangga tinta)`);
    out.info.push(`tebal ${Math.round((bold.length / items.length) * 100)}% potongan · tinta pekat ${Math.round(share * 100)}% huruf`);
  }

  // --- abu kembar
  const greys = new Map();
  for (const e of items) if (e.C < 0.04 && !e.fill && !e.el.closest(':disabled')) { const g = greys.get(e.hex) ?? { L: e.L, n: 0, t: e.t }; g.n++; greys.set(e.hex, g); }
  const g = [...greys.entries()].sort((a, b) => a[1].L - b[1].L);
  for (let i = 1; i < g.length; i++) {
    const d = g[i][1].L - g[i - 1][1].L;
    if (d > 0.015 && d < 0.07) out.abuKembar.push(`${g[i - 1][0]} ("${g[i - 1][1].t.slice(0, 18)}") dan ${g[i][0]} ("${g[i][1].t.slice(0, 18)}") nyaris sama gelap (selisih L ${d.toFixed(2)}) — gabung jadi satu token atau jauhkan ≥ 0,10`);
  }
  out.abuKembar = out.abuKembar.slice(0, 3);
  return out;
})()

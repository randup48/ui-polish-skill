// Cek alignment yang biasanya hanya ketahuan dari screenshot yang diperbesar. Dipakai sebagai "js" di shot.mjs / otomatis di cek.mjs.
// Menandai:
//  kiri           — elemen yang meleset 1–8px dari garis kiri yang dipakai saudara-saudaranya (mis. checkbox dengan margin bawaan)
//  kananBergerigi — baris chip/tag yang dibungkus (flex-wrap) berakhir di x berbeda-beda, padahal kontrol lain di kolom yang sama selebar penuh
//  garisDasar     — teks sebaris (nomor, judul, angka, satuan) yang tidak satu garis dasar
//  tengahVertikal — tombol absolut/fixed (Kunci, ⋯, ×) yang tidak sejajar tengah dengan teks/elemen di sebelahnya
//  menggantung    — grid berkolom ≥ 2 yang isinya hanya mengisi kolom kiri (mis. layar PIN/error memakai tata letak dua kolom halaman utama),
//                   atau layar pendek (tidak bisa di-scroll) yang isinya menempel di atas dengan ruang kosong besar di bawah
// Hasilnya kandidat: pastikan di screenshot yang diperbesar (clip + zoom di shot.mjs).
(async () => {
  await new Promise((r) => setTimeout(r, 300));
  const cs = (el) => getComputedStyle(el);
  const px = (v) => parseFloat(v) || 0;
  const f = (n) => Math.round(n * 10) / 10;
  const desc = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const txt = (el.getAttribute?.('aria-label') || el.textContent || el.placeholder || el.value || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${cls}${txt ? ` "${txt}"` : ''}`;
  };
  const shown = (el) => {
    if (el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    const s = cs(el);
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const inFlow = (el) => !/absolute|fixed/.test(cs(el).position) && cs(el).float === 'none';
  const transparent = (c) => /^(transparent|rgba\(0, 0, 0, 0\))$/.test(c);
  // punya bentuk sendiri yang terlihat (bingkai/latar) → tepinya = tepi kotaknya
  const boxed = (el) => {
    const s = cs(el);
    return (px(s.borderLeftWidth) > 0 && s.borderLeftStyle !== 'none' && !transparent(s.borderLeftColor)) ||
      (px(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none' && !transparent(s.borderTopColor) && px(s.borderBottomWidth) > 0) ||
      !transparent(s.backgroundColor) || s.backgroundImage !== 'none' || s.boxShadow !== 'none';
  };
  const replaced = (el) => /^(INPUT|SELECT|TEXTAREA|IMG|SVG|VIDEO|CANVAS|IFRAME|PICTURE)$/i.test(el.tagName);
  const textRect = (node) => {
    const rg = document.createRange();
    rg.selectNodeContents(node);
    const rs = [...rg.getClientRects()].filter((r) => r.width > 0);
    return rs.length ? rs.reduce((a, r) => (r.left < a.left ? r : a)) : null;
  };
  // tepi kiri "tinta" yang terlihat mata: kotak berbingkai/berlatar, elemen replaced, atau glyph teks pertama → { x, el }
  const inkLeft = (el) => {
    if (!shown(el)) return { x: Infinity, el };
    if (boxed(el) || replaced(el)) return { x: el.getBoundingClientRect().left, el };
    let best = { x: Infinity, el };
    for (const n of el.childNodes) {
      let c = null;
      if (n.nodeType === 3 && n.textContent.trim()) { const r = textRect(n); if (r) c = { x: r.left, el }; }
      else if (n.nodeType === 1 && inFlow(n)) c = inkLeft(n);
      if (c && c.x < best.x) best = c;
    }
    return best;
  };
  const contentBox = (el) => {
    const r = el.getBoundingClientRect(), s = cs(el);
    return { left: r.left + px(s.borderLeftWidth) + px(s.paddingLeft), right: r.right - px(s.borderRightWidth) - px(s.paddingRight) };
  };
  // kelompokkan anak per baris visual: ikut baris yang sedang dibangun bila tengah vertikalnya ada di dalam rentang baris itu
  // (item sebaris dengan tinggi beda + align-items: center punya top berbeda, jadi tidak bisa dikelompokkan per top)
  const visualRows = (kids) => {
    const rows = [];
    for (const k of [...kids].sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)) {
      const r = k.getBoundingClientRect(), mid = (r.top + r.bottom) / 2;
      const row = rows.find((x) => mid >= x.top && mid <= x.bottom);
      if (row) { row.items.push(k); row.top = Math.min(row.top, r.top); row.bottom = Math.max(row.bottom, r.bottom); }
      else rows.push({ top: r.top, bottom: r.bottom, items: [k] });
    }
    return rows;
  };
  const all = [...document.body.querySelectorAll('*')].filter((el) => !/^(SCRIPT|STYLE|SVG|PATH|G|DEFS|USE|BR|OPTION)$/i.test(el.tagName) && !el.closest('svg') && shown(el));
  const out = { kiri: [], kananBergerigi: [], garisDasar: [], tengahVertikal: [], menggantung: [] };
  const seen = new Set();

  // 1. Garis kiri bersama: anak-anak yang ditumpuk vertikal di satu kolom
  for (const box of all) {
    const kids = [...box.children].filter((k) => shown(k) && inFlow(k));
    if (kids.length < 3) continue;
    const s = cs(box);
    if (/flex/.test(s.display) && !/column/.test(s.flexDirection)) continue; // baris: hanya item pertama yang menempel kiri
    const left = contentBox(box).left;
    // anak yang sebaris (grid multi-kolom): ambil yang paling kiri saja
    const firsts = visualRows(kids).map((row) => row.items.reduce((a, k) => (k.getBoundingClientRect().left < a.getBoundingClientRect().left ? k : a))).filter((k) => !/center|right|end/.test(cs(k).textAlign) || boxed(k));
    const d = firsts.map((k) => { const i = inkLeft(k); return [k, i.x - left, i.el]; }).filter(([, x]) => Number.isFinite(x));
    const onLine = d.filter(([, x]) => Math.abs(x) <= 0.5).length;
    if (onLine < 2) continue;
    for (const [k, x, ink] of d) {
      if (Math.abs(x) > 0.5 && Math.abs(x) <= 8 && !seen.has(ink)) {
        seen.add(ink);
        out.kiri.push(`${desc(ink)}${ink !== k ? ` (di dalam ${desc(k)})` : ''} meleset ${x > 0 ? '+' : ''}${f(x)}px dari garis kiri ${desc(box)} (${onLine} elemen lain tepat di garis) — cek margin/padding bawaan`);
      }
    }
  }

  // 2. Tepi kanan bergerigi: flex-wrap ≥ 2 baris di kolom yang punya kontrol selebar penuh
  for (const box of all) {
    const s = cs(box);
    if (!/flex/.test(s.display) || s.flexWrap !== 'wrap' || /column/.test(s.flexDirection)) continue;
    const kids = [...box.children].filter((k) => shown(k) && inFlow(k));
    if (kids.filter(boxed).length < kids.length / 2) continue; // teks biasa yang membungkus memang bergerigi; ini untuk chip/tag/tombol
    const rows = visualRows(kids);
    if (rows.length < 2) continue;
    const { right } = contentBox(box);
    const ends = rows.map((row) => Math.max(...row.items.map((k) => k.getBoundingClientRect().right)));
    const gaps = ends.slice(0, -1).map((e) => right - e); // baris terakhir boleh pendek
    if (Math.max(...gaps) <= 24 || Math.max(...ends) - Math.min(...ends) <= 12) continue;
    // kolom di sekitarnya (sampai 3 tingkat ke atas) punya kontrol berbingkai yang selebar kolom?
    let col = box.parentElement, wide = null;
    for (let i = 0; i < 3 && col && !wide; i++, col = col.parentElement) {
      const cb = contentBox(col);
      wide = [...col.querySelectorAll('*')].find((e) => !box.contains(e) && shown(e) && boxed(e) && inFlow(e) &&
        Math.abs(e.getBoundingClientRect().left - cb.left) <= 1 && Math.abs(e.getBoundingClientRect().right - cb.right) <= 1 && e.getBoundingClientRect().height < 80);
    }
    if (wide) out.kananBergerigi.push(`${desc(box)}: ${rows.length} baris berakhir di x=${ends.map(Math.round).join('/')}, sementara ${desc(wide)} selebar kolom sampai x=${Math.round(right)} — mis. flex: 1 0 auto pada item, atau grid`);
  }

  // 3. Garis dasar: teks yang duduk sebaris di satu flex/grid
  const baseline = (el) => {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (n.textContent.trim() ? 1 : 3) });
    const t = w.nextNode();
    if (!t) return null;
    const m = document.createElement('span');
    m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline;padding:0;margin:0;border:0';
    t.parentNode.insertBefore(m, t);
    const y = m.getBoundingClientRect().top;
    m.remove();
    return y;
  };
  for (const box of all) {
    const s = cs(box);
    const flexRow = /flex/.test(s.display) && !/column/.test(s.flexDirection);
    if (!flexRow && !/grid/.test(s.display)) continue;
    const kids = [...box.children].filter((k) => shown(k) && inFlow(k) && k.textContent.trim() && !boxed(k) && !k.querySelector('input, select, textarea, button, svg, img'));
    if (kids.length < 2) continue;
    const declared = /baseline/.test(s.alignItems);
    const sizes = new Set(kids.map((k) => cs(k).fontSize));
    if (!declared && sizes.size < 2) continue; // ukuran sama + rata tengah: wajar
    const rs = kids.map((k) => [k, k.getBoundingClientRect()]);
    const pairs = [];
    for (let i = 1; i < rs.length; i++) {
      const [a, ra] = rs[i - 1], [b, rb] = rs[i];
      if (Math.min(ra.bottom, rb.bottom) - Math.max(ra.top, rb.top) < Math.min(ra.height, rb.height) * 0.5) continue; // tidak sebaris
      const ya = baseline(a), yb = baseline(b);
      if (ya == null || yb == null) continue;
      const dy = yb - ya;
      if (Math.abs(dy) > 0.75 && Math.abs(dy) <= 8) pairs.push(`${desc(b)} ${dy > 0 ? '+' : ''}${f(dy)}px dari ${desc(a)}`);
    }
    if (pairs.length) out.garisDasar.push(`${desc(box)}${declared ? ' (align-items: baseline tapi meleset)' : ` (align-items: ${s.alignItems}, ukuran huruf beda → pakai baseline)`}: ${pairs.slice(0, 3).join('; ')}`);
  }

  // 4. Tengah vertikal: tombol absolut/fixed kecil vs teks/elemen di sebelahnya
  for (const el of all) {
    if (!/absolute|fixed/.test(cs(el).position) || !el.matches('button, a, [role="button"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.height > 64) continue;
    const scope = el.offsetParent || el.parentElement;
    if (!scope) continue;
    let best = null;
    for (const o of scope.querySelectorAll('*')) {
      if (o === el || o.contains(el) || el.contains(o) || !shown(o) || !inFlow(o)) continue;
      // tombol yang melayang DI ATAS wadah o (checkbox di pojok thumbnail) bukan "di sebelah" o → lewati
      let under = false;
      for (let p = o.parentElement; p && p !== scope; p = p.parentElement) {
        const pr = p.getBoundingClientRect();
        if (pr.left <= r.left && pr.right >= r.right && pr.top <= r.top && pr.bottom >= r.bottom) { under = true; break; }
      }
      if (under) continue;
      const hasText = [...o.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (!hasText && !boxed(o)) continue;
      // teks di dalam blok selebar penuh (h1 rata tengah): pakai kotak teksnya, bukan kotak bloknya yang ikut menutupi tombol
      let q = o.getBoundingClientRect();
      if (hasText && !boxed(o)) { const rg = document.createRange(); rg.selectNodeContents(o); q = rg.getBoundingClientRect(); }
      if (q.height > 120) continue;
      const overlapY = Math.min(r.bottom, q.bottom) - Math.max(r.top, q.top);
      const besideX = q.right <= r.left || q.left >= r.right;
      if (overlapY <= Math.min(r.height, q.height) * 0.3 || !besideX) continue;
      const gap = q.right <= r.left ? r.left - q.right : q.left - r.right;
      if (!best || gap < best.gap) best = { o, q, gap };
    }
    if (!best || best.gap > 400) continue;
    const dy = (r.top + r.bottom) / 2 - (best.q.top + best.q.bottom) / 2;
    if (Math.abs(dy) > 2) out.tengahVertikal.push(`${desc(el)} (absolut) tengahnya ${dy > 0 ? '+' : ''}${f(dy)}px dari tengah ${desc(best.o)} di sebelahnya`);
  }

  // 5. Menggantung: grid dengan ≥ 2 kolom, tapi semua isinya berhenti di bagian kiri → ruang kosong besar di kanan
  for (const box of all) {
    const s = cs(box);
    if (!/grid/.test(s.display)) continue;
    const tracks = s.gridTemplateColumns.split(' ').filter((t) => /px$/.test(t));
    if (tracks.length < 2) continue;
    const kids = [...box.children].filter((k) => shown(k) && inFlow(k));
    if (!kids.length) continue;
    // koleksi seragam (galeri kartu, daftar) yang isinya lebih sedikit dari jumlah kolom: rata kiri itu wajar, bukan tata letak salah
    const sig = (k) => `${k.tagName}.${typeof k.className === 'string' ? k.className.trim() : ''}`;
    if (kids.length >= 2 && kids.every((k) => sig(k) === sig(kids[0]))) continue;
    const cb = contentBox(box);
    const width = cb.right - cb.left;
    const used = Math.max(...kids.map((k) => k.getBoundingClientRect().right)) - cb.left;
    if (width > 200 && used < width * 0.6)
      out.menggantung.push(`${desc(box)}: grid ${tracks.length} kolom (${s.gridTemplateColumns}) tapi isinya hanya sampai ${Math.round(used)}px dari ${Math.round(width)}px — layar ini butuh tata letak satu kolom/di tengah`);
  }

  // 6. Menggantung vertikal: layar satu isi (sedikit kontrol, tidak bisa di-scroll) yang isinya berhenti di atas → kosong besar di bawah.
  //    Halaman kerja biasa (banyak kontrol: filter, daftar) memang mulai dari atas, jadi tidak ditandai.
  const vh = window.innerHeight;
  const controls = all.filter((e) => e.matches('a[href], button, input:not([type="hidden"]), select, textarea, [role="button"]')).length;
  if (controls <= 8 && document.documentElement.scrollHeight <= vh + 1) {
    const content = all.filter((e) => inFlow(e) && (boxed(e) || replaced(e) || [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())));
    if (content.length) {
      const top = Math.min(...content.map((e) => e.getBoundingClientRect().top));
      const bottom = Math.max(...content.map((e) => e.getBoundingClientRect().bottom));
      const below = vh - bottom;
      if (bottom - top < vh * 0.7 && below > vh * 0.3 && below > top * 2)
        out.menggantung.push(`isi layar berhenti di y=${Math.round(bottom)} dari tinggi ${vh}px (atas ${Math.round(top)}px, bawah kosong ${Math.round(below)}px) — layar pendek (PIN/login/error/kosong) sebaiknya di tengah vertikal`);
    }
  }

  for (const k of Object.keys(out)) out[k] = out[k].slice(0, 8);
  return out;
})()

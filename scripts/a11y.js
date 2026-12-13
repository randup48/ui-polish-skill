// Cek aksesibilitas yang bisa diukur otomatis. Dipakai sebagai "js" di shot.mjs / otomatis oleh cek.mjs.
// Menandai: kontras teks < 4.5:1 (teks besar < 3:1) terhadap latar sebenarnya, target klik < 24px, font terlalu kecil,
// input < 16px di layar sentuh (iOS zoom), dan elemen yang fokus keyboard-nya tidak terlihat.
(async () => {
  await new Promise((r) => setTimeout(r, 300));
  const coarse = matchMedia('(pointer: coarse)').matches;
  const cs = (el) => getComputedStyle(el);
  const MAX = 12; // contoh per kategori
  const desc = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const txt = (el.getAttribute('aria-label') || el.textContent || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 28);
    return `${el.tagName.toLowerCase()}${cls}${txt ? ` "${txt}"` : ''}`;
  };
  const shown = (el) => {
    if (el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    const s = cs(el);
    if (s.visibility === 'hidden' || s.display === 'none') return false;
    let o = 1;
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) o *= Number(cs(p).opacity);
    if (o < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  // input yang dibungkus kotak berbingkai (ikon cari + input): ukuran & state fokus ada di pembungkusnya
  const fieldBox = (el) => {
    const p = el.parentElement;
    if (!p || !el.matches('input, select, textarea')) return null;
    if ([...p.querySelectorAll('a[href], button, input, select, textarea')].some((x) => x !== el && !x.matches('button[tabindex="-1"]') && shown(x) && x.tabIndex >= 0)) return null;
    const s = cs(p);
    const framed = parseFloat(s.borderTopWidth) > 0 || rgba(s.backgroundColor)[3] > 0 || s.boxShadow !== 'none';
    return framed ? p : null;
  };
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

  // warna apa pun (rgb, oklch, color-mix, color()) → [r, g, b, a] lewat canvas 1x1
  const ctx = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true });
  const memo = new Map();
  const rgba = (c) => {
    if (memo.has(c)) return memo.get(c);
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = c;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    const v = [r, g, b, a / 255];
    memo.set(c, v);
    return v;
  };
  const over = (top, bottom) => { const a = top[3]; return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1); };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const hex = ([r, g, b]) => '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  // latar efektif: tumpuk latar induk sampai ketemu yang pekat; gambar/gradient → tidak bisa dihitung
  const bgOf = (el) => {
    const layers = [];
    for (let p = el; p; p = p.parentElement) {
      const s = cs(p);
      if (s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) { layers.push(c); if (c[3] >= 1) break; }
    }
    let bg = [255, 255, 255, 1];
    for (const c of layers.reverse()) bg = over(c, bg);
    return bg;
  };

  const vis = [...document.body.querySelectorAll('*')].filter((el) => !['SCRIPT', 'STYLE', 'svg', 'path', 'BR', 'OPTION'].includes(el.tagName) && shown(el));
  const out = { kontras: [], targetKecil: [], fontKecil: [], fontTipis: [], input16: [], fokusTakTerlihat: [], saran: [] };

  // 1. kontras (dikelompokkan per pasangan warna)
  const pairs = new Map();
  for (const el of vis) {
    if (!ownText(el) || el.closest(':disabled, [aria-disabled="true"]')) continue;
    const s = cs(el);
    const bg = bgOf(el);
    if (!bg) continue;
    const fg = over(rgba(s.color), bg);
    const size = parseFloat(s.fontSize);
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
    const need = large ? 3 : 4.5;
    const r = ratio(fg, bg);
    if (r >= need) continue;
    const key = `${hex(fg)} di ${hex(bg)}`;
    const e = pairs.get(key) ?? { r, need, n: 0, ex: desc(el) };
    e.n++;
    pairs.set(key, e);
  }
  for (const [k, e] of [...pairs].sort((a, b) => a[1].r - b[1].r))
    out.kontras.push(`${k}: ${e.r.toFixed(2)}:1 (perlu ${e.need}:1) — ${e.n}× mis. ${e.ex}`);

  // 2. target klik
  const INTER = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="tab"]';
  const inter = vis.filter((el) => el.matches(INTER));
  const small40 = [];
  const smallT = [];
  for (const el of inter) {
    const r = el.getBoundingClientRect();
    // tautan di dalam kalimat dikecualikan (WCAG 2.5.8)
    if (el.tagName === 'A' && el.parentElement && [...el.parentElement.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const label = el.closest("label") || (el.id && document.querySelector(`label[for="${CSS.escape(el.id)}"]`));
    const lr = label && shown(label) ? label.getBoundingClientRect() : null;
    const box = fieldBox(el)?.getBoundingClientRect();
    const w = Math.max(r.width, lr?.width ?? 0, box?.width ?? 0), h = Math.max(r.height, lr?.height ?? 0, box?.height ?? 0);
    if (Math.min(w, h) < 24) smallT.push({ el, r });
    else if (coarse && Math.min(w, h) < 40) small40.push(desc(el));
  }
  // pengecualian jarak (WCAG 2.5.8): target < 24px boleh kalau lingkaran 24px di tengahnya tidak menyentuh target lain
  // dan tidak beririsan dengan lingkaran target kecil lain (mis. link di baris tabel/daftar yang berjarak cukup)
  const dist = (x, y, q) => Math.hypot(Math.max(q.left - x, 0, x - q.right), Math.max(q.top - y, 0, y - q.bottom));
  const mid = (q) => [q.left + q.width / 2, q.top + q.height / 2];
  for (const { el, r } of smallT) {
    const [x, y] = mid(r);
    const crowded = inter.some((o) => o !== el && !o.contains(el) && !el.contains(o) && dist(x, y, o.getBoundingClientRect()) < 12)
      || smallT.some((o) => o.el !== el && Math.hypot(x - mid(o.r)[0], y - mid(o.r)[1]) < 24);
    if (crowded) out.targetKecil.push(`${desc(el)} ${Math.round(r.width)}x${Math.round(r.height)}px (min 24px, atau beri jarak dari target lain)`);
  }
  if (small40.length) out.saran.push(`${small40.length} target sentuh < 40px di layar sentuh (ideal 40–44px), mis. ${small40.slice(0, 3).join(', ')}`);

  // 3. ukuran font
  const minFont = coarse ? 13 : 11;
  const fonts = new Map();
  for (const el of vis) {
    if (!ownText(el)) continue;
    const size = parseFloat(cs(el).fontSize);
    if (size >= minFont) continue;
    const e = fonts.get(size) ?? { n: 0, ex: desc(el) };
    e.n++;
    fonts.set(size, e);
  }
  for (const [size, e] of [...fonts].sort((a, b) => a[0] - b[0]))
    out.fontKecil.push(`${size}px (min ${minFont}px${coarse ? ' di HP' : ''}) — ${e.n}× mis. ${e.ex}`);

  // 3b. font tipis di teks kecil: < 16px dengan weight < 400
  const thin = new Map();
  for (const el of vis) {
    if (!ownText(el)) continue;
    const s = cs(el);
    const size = parseFloat(s.fontSize), weight = Number(s.fontWeight);
    if (size >= 16 || weight >= 400) continue;
    const k = `${size}px/${weight}`;
    const e = thin.get(k) ?? { n: 0, ex: desc(el) };
    e.n++;
    thin.set(k, e);
  }
  for (const [k, e] of thin) out.fontTipis.push(`${k} (teks < 16px minimal weight 400) — ${e.n}× mis. ${e.ex}`);

  // 4. input < 16px di layar sentuh → Safari iOS zoom saat fokus
  if (coarse)
    for (const el of vis.filter((x) => x.matches('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]):not([type=file]), select, textarea')))
      if (parseFloat(cs(el).fontSize) < 16) out.input16.push(`${desc(el)} ${cs(el).fontSize}`);

  // 5. fokus terlihat: bandingkan gaya sebelum & sesudah focus()
  const PROPS = ['outlineStyle', 'outlineWidth', 'outlineColor', 'boxShadow', 'borderTopColor', 'borderBottomColor', 'backgroundColor', 'color', 'textDecorationLine', 'opacity'];
  const snap = (el) => { const s = cs(el); return PROPS.map((p) => s[p]).join('|'); };
  const prevFocus = document.activeElement;
  const focusables = inter.filter((el) => el.tabIndex >= 0 && !el.disabled).slice(0, 80);
  for (const el of focusables) {
    const wrap = fieldBox(el);
    const before = snap(el) + (wrap ? snap(wrap) : '');
    el.focus({ preventScroll: true });
    if (document.activeElement !== el) continue;
    const s = cs(el);
    const after = snap(el) + (wrap ? snap(wrap) : ''); // :focus-within di pembungkus juga dihitung
    const outline = s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0;
    if (before === after && !outline) out.fokusTakTerlihat.push(desc(el));
    el.blur();
  }
  prevFocus?.focus?.({ preventScroll: true });

  for (const k of Object.keys(out)) if (out[k].length > MAX) out[k] = [...out[k].slice(0, MAX), `… dan ${out[k].length - MAX} lagi`];
  const ada = Object.values(out).some((v) => v.length);
  return ada ? out : 'aksesibilitas otomatis: tidak ada masalah';
})()

// Cek identitas di luar layar: favicon, apple-touch-icon, manifest, theme-color — apakah ikut palet & arah desain app SEKARANG.
// Dipakai otomatis oleh cek.mjs (sekali per layar) atau sebagai "js" di shot.mjs. Menandai:
//  tidakAda   — favicon SVG, apple-touch-icon, atau theme-color tidak ada
//  warnaAsing — warna berona di favicon/ikon/manifest/theme-color yang tidak ada di palet token CSS (:root) — tanda sisa arah lama
//  ikonStok   — favicon SVG berupa ikon garis bergaya set ikon UI (stroke bulat, tanpa isi), bukan simbol khusus app
// window.__uiPolishPanel = true → juga menampilkan panel pembanding (tab terang/gelap, 16/32/64px, ikon Home Screen, theme-color, palet,
// wordmark) untuk difoto. Kesesuaian BENTUK dengan arah desain (font wordmark, motif) tetap dinilai dari foto panel itu.
(async () => {
  const res = { tidakAda: [], warnaAsing: [], ikonStok: [], info: [] };
  const abs = (u) => new URL(u, location.href).href;
  const short = (u) => (u.startsWith('data:') ? 'data:…' : u.replace(location.origin, ''));

  // warna CSS apa pun → [r, g, b] lewat canvas
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (c) => {
    ctx.fillStyle = '#010203';
    ctx.fillStyle = c;
    const v = ctx.fillStyle;
    if (v === '#010203' && !/^#010203$/i.test(c)) return null;
    if (v.startsWith('#')) return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16));
    const m = v.match(/[\d.]+/g);
    return m ? m.slice(0, 3).map(Number) : null;
  };
  const hex = (c) => '#' + c.map((x) => Math.min(255, Math.round(x)).toString(16).padStart(2, '0')).join('');
  const sat = ([r, g, b]) => { const mx = Math.max(r, g, b), mn = Math.min(r, g, b); return mx === 0 ? 0 : (mx - mn) / mx; };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

  // palet = custom property berisi warna di aturan :root/html/[data-theme]/.dark yang bisa dibaca
  const palette = new Map();
  const addColor = (name, val) => { const c = rgb(val.trim()); if (c) palette.set(hex(c), name); };
  const walk = (rules) => {
    for (const r of rules) {
      if (r.cssRules && !r.selectorText) { try { walk(r.cssRules); } catch {} continue; }
      const sel = r.selectorText ?? '';
      if (!r.style || !(/(^|,)\s*(:root|html)\b/.test(sel) || /data-theme|\.dark|\.light/.test(sel))) continue;
      for (const p of r.style) if (p.startsWith('--')) {
        for (const m of r.style.getPropertyValue(p).matchAll(/#[0-9a-f]{3,8}\b|(?:rgb|hsl|oklch|oklab|lab|lch)a?\([^)]*\)/gi)) addColor(p, m[0]);
      }
    }
  };
  for (const sh of document.styleSheets) { try { walk(sh.cssRules); } catch {} }
  const pal = [...palette.keys()].map((h) => [h, rgb(h)]);
  // netral (putih, krem pucat, abu, hitam) tidak dinilai — yang biasanya tertinggal adalah warna aksen lama
  const inPalette = (c) => sat(c) < 0.15 || pal.some(([, p]) => dist(c, p) < 18);
  const nearest = (c) => pal.reduce((b, [h, p]) => (dist(c, p) < b[1] ? [h, dist(c, p)] : b), ['-', 1e9])[0];
  if (!pal.length) res.info.push('palet token CSS tidak terbaca (stylesheet lintas-origin?) — warnaAsing dilewati');

  const icons = [...document.querySelectorAll('link[rel~="icon"]')].map((l) => ({ href: abs(l.href), type: l.type }));
  const apple = [...document.querySelectorAll('link[rel="apple-touch-icon"], link[rel="apple-touch-icon-precomposed"]')].map((l) => abs(l.href));
  const themeMetas = [...document.querySelectorAll('meta[name="theme-color"]')].map((m) => ({ c: m.content, media: m.media }));
  const manifestHref = document.querySelector('link[rel="manifest"]')?.href;
  const isSvg = (u, t) => /svg/.test(t ?? '') || /\.svg(\?|$)/.test(u) || u.startsWith('data:image/svg');

  if (!icons.length) res.tidakAda.push('<link rel="icon"> tidak ada (browser memakai /favicon.ico)');
  else if (!icons.some((i) => isSvg(i.href, i.type))) res.tidakAda.push('favicon SVG tidak ada');
  if (!apple.length) res.tidakAda.push('apple-touch-icon (180px) tidak ada — ikon Home Screen iPhone jadi screenshot halaman');
  if (!themeMetas.length) res.tidakAda.push('<meta name="theme-color"> tidak ada');

  if (pal.length) for (const t of themeMetas) {
    const c = rgb(t.c);
    if (c && !inPalette(c)) res.warnaAsing.push(`theme-color ${t.c}${t.media ? ` (${t.media})` : ''} tidak ada di palet (terdekat ${nearest(c)})`);
  }

  // warna berona yang dominan (≥ 4% piksel) di gambar raster, lewat canvas
  const imgColors = (src) => new Promise((resolve) => {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = c.height = 48;
        const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, 48, 48);
        const d = x.getImageData(0, 0, 48, 48).data, count = new Map();
        for (let i = 0; i < d.length; i += 4) {
          const px = [d[i], d[i + 1], d[i + 2]];
          if (d[i + 3] < 200 || sat(px) < 0.15) continue;
          const k = hex(px.map((v) => Math.round(v / 16) * 16));
          count.set(k, (count.get(k) ?? 0) + 1);
        }
        resolve([...count.entries()].filter(([, n]) => n > 48 * 48 * 0.04).map(([k]) => rgb(k)));
      } catch { resolve(null); }
    };
    im.onerror = () => resolve(null);
    im.src = src;
  });
  const checkRaster = async (src, label) => {
    const cols = await imgColors(src);
    if (!cols) { res.info.push(`${label}: warna tidak bisa dibaca (lintas-origin/gagal dimuat)`); return; }
    for (const c of cols) if (!inPalette(c)) res.warnaAsing.push(`${label} didominasi ${hex(c)} yang tidak ada di palet (terdekat ${nearest(c)})`);
  };

  for (const src of [...new Set([...icons.map((i) => i.href), ...apple])]) {
    if (isSvg(src, icons.find((i) => i.href === src)?.type)) {
      let text = '';
      try { text = src.startsWith('data:') ? decodeURIComponent(src.split(',').slice(1).join(',')) : await (await fetch(src)).text(); } catch {}
      if (!text.includes('<svg')) { res.tidakAda.push(`${short(src)} gagal dimuat`); continue; }
      if (pal.length) for (const m of new Set(text.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) ?? [])) {
        const c = rgb(m);
        if (c && !inPalette(c)) res.warnaAsing.push(`${short(src)} memakai ${m} yang tidak ada di palet (terdekat ${nearest(c)})`);
      }
      // ikon garis ala Lucide/Tabler: semua bentuk (selain kotak latar) hanya stroke bulat tanpa isi
      const doc = new DOMParser().parseFromString(text, 'image/svg+xml');
      const shapes = [...doc.querySelectorAll('path, circle, ellipse, line, polyline, polygon')];
      const strokeOnly = shapes.filter((s) => (s.closest('[fill="none"]') || s.tagName === 'line' || s.tagName === 'polyline') && s.closest('[stroke]'));
      if (shapes.length && strokeOnly.length === shapes.length && /stroke-linecap(=["']|:\s*)round/.test(text))
        res.ikonStok.push(`${short(src)}: ikon garis bergaya set ikon UI (stroke bulat, tanpa isi) — simbol harus digambar khusus dari konsep/wordmark app (tata-letak.md › Logo)`);
    } else if (pal.length) await checkRaster(src, short(src));
  }

  if (manifestHref) {
    try {
      const m = await (await fetch(manifestHref)).json();
      for (const k of ['theme_color', 'background_color']) {
        const c = m[k] && rgb(m[k]);
        if (c && pal.length && !inPalette(c)) res.warnaAsing.push(`manifest ${k} ${m[k]} tidak ada di palet (terdekat ${nearest(c)})`);
      }
      if (pal.length) for (const ic of m.icons ?? []) await checkRaster(new URL(ic.src, manifestHref).href, `manifest ikon ${ic.src}`);
    } catch { res.info.push('manifest gagal dibaca'); }
  }

  const wm = document.querySelector('[class*="wordmark" i], [class*="logo" i], [class*="brand" i], header h1, h1');
  const wmFont = wm ? getComputedStyle(wm).fontFamily.split(',')[0].replace(/["']/g, '') : '-';
  res.info.push(`wordmark ${wm ? `"${wm.textContent.trim().replace(/\s+/g, ' ').slice(0, 30)}" font ${wmFont}` : 'tidak ketemu'} · palet ${pal.length} warna · ikon ${[...icons.map((i) => short(i.href)), ...apple.map(short)].join(', ') || '-'}`);

  if (window.__uiPolishPanel) {
    document.getElementById('__identitas')?.remove();
    const p = document.createElement('div');
    p.id = '__identitas';
    const ico = icons.find((i) => isSvg(i.href, i.type))?.href ?? icons[0]?.href ?? '';
    const tab = (bg, fg) => `<div style="display:flex;gap:8px;align-items:center;padding:8px 12px;border-radius:8px 8px 0 0;background:${bg};color:${fg};width:220px;font:12px system-ui;border:1px solid #0001"><img src="${ico}" width="16" height="16">${document.title.slice(0, 24)}</div>`;
    const sw = (c, t) => `<span title="${t}" style="display:inline-block;width:24px;height:24px;border-radius:5px;background:${c};border:1px solid #0002"></span>`;
    p.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#fff;color:#111;padding:24px;overflow:auto;font:13px system-ui;display:grid;gap:18px;align-content:start';
    p.innerHTML = `<div id="__wm"></div>
      <div style="display:flex;gap:12px;flex-wrap:wrap">${tab('#ffffff', '#1f1f1f')}${tab('#dee1e6', '#1f1f1f')}${tab('#35363a', '#e8eaed')}</div>
      <div style="display:flex;gap:16px;align-items:end;flex-wrap:wrap">${[16, 32, 64].map((s) => `<img src="${ico}" width="${s}" height="${s}">`).join('')}
        ${apple[0] ? `<div style="display:grid;justify-items:center;gap:4px;padding:12px;border-radius:12px;background:linear-gradient(#5b6e8c,#2d3b52);color:#fff;font-size:11px"><img src="${apple[0]}" width="76" height="76" style="border-radius:17px">${document.title.slice(0, 14)}</div>` : '<i>tanpa apple-touch-icon</i>'}</div>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">theme-color ${themeMetas.map((t) => `${sw(t.c, t.c)} ${t.c}`).join(' ') || '-'}</div>
      <div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">palet ${pal.map(([h]) => sw(h, `${palette.get(h)} ${h}`)).join('')}</div>`;
    document.body.appendChild(p);
    if (wm) {
      const s = getComputedStyle(wm), clone = wm.cloneNode(true);
      clone.style.cssText = `font:${s.fontStyle} ${s.fontWeight} 48px/1 ${s.fontFamily};color:${s.color};letter-spacing:${s.letterSpacing};margin:0`;
      p.querySelector('#__wm').appendChild(clone);
    }
    await new Promise((r) => setTimeout(r, 600));
  }
  return res;
})();

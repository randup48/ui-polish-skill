// Cek tumpang tindih & responsif. Dipakai sebagai "js" di shot.mjs (hasilnya tercetak "js <nama>: {...}").
// Jalankan di tiap ukuran (320/390/820/1440/2560), juga dengan menu/dialog terbuka. Menandai:
// elemen yang melebihi lebar layar, teks/elemen interaktif yang tertutup elemen lain (di atas & di dasar halaman),
// teks terpotong tanpa ellipsis, dan z-index ≥ 1000.
(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  await sleep(300);
  const W = document.documentElement.clientWidth;
  const H = window.innerHeight;
  const cs = (el) => getComputedStyle(el);
  const desc = (el) => {
    const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    const txt = (el.getAttribute?.('aria-label') || el.textContent || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${cls}${txt ? ` "${txt}"` : ''}`;
  };
  const shown = (el) => {
    if (el.closest('[hidden], [inert], [aria-hidden="true"]')) return false;
    const s = cs(el);
    if (s.visibility === 'hidden' || s.display === 'none' || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  // induk yang memotong/menggulir horizontal → elemen di dalamnya boleh melebihi layar
  const clippedX = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const o = cs(p).overflowX;
      if (o !== 'visible') return true;
    }
    return false;
  };
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());

  const all = [...document.body.querySelectorAll('*')].filter((el) => !['SCRIPT', 'STYLE', 'svg', 'path', 'BR'].includes(el.tagName));
  const vis = all.filter(shown);

  // 1. lebih lebar dari layar (ambil pelaku terluar saja)
  const wide = new Set();
  const scrollX = document.documentElement.scrollWidth > W + 1;
  for (const el of vis) {
    const r = el.getBoundingClientRect();
    if ((r.right > W + 1 || r.left < -1) && !clippedX(el) && cs(el).position !== 'fixed') {
      if (![...wide].some((w) => w.contains(el))) wide.add(el);
    }
  }
  const lebar = [...wide].map((el) => { const r = el.getBoundingClientRect(); return `${desc(el)} x=${Math.round(r.left)}..${Math.round(r.right)} (layar ${W})`; });

  // 2. tertutup elemen lain — cek titik tengah & 2 titik di dalam tepi; hanya di dalam dialog bila ada dialog terbuka
  const modal = [...document.querySelectorAll('dialog[open], [aria-modal="true"]')].filter(shown).pop();
  const INTER = 'a[href], button, input, select, textarea, [role="button"], [tabindex]:not([tabindex="-1"])';
  const covered = (label) => {
    const out = [];
    const scope = modal ? [...modal.querySelectorAll('*')] : vis;
    for (const el of scope) {
      if (!shown(el) || !(el.matches(INTER) || ownText(el))) continue;
      const r = el.getBoundingClientRect();
      if (r.bottom <= 0 || r.top >= H || r.right <= 0 || r.left >= W) continue; // di luar viewport
      const pts = [[r.left + r.width / 2, r.top + r.height / 2], [r.left + 3, r.top + r.height / 2], [r.right - 3, r.top + r.height / 2]];
      for (const [x, y] of pts) {
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const top = document.elementFromPoint(x, y);
        if (!top || top === el || el.contains(top) || top.contains(el)) continue;
        if (el.labels && [...el.labels].some((l) => l.contains(top))) continue;
        const pos = cs(top).position;
        out.push(`${label}: ${desc(el)} tertutup ${desc(top)}${pos === 'fixed' || pos === 'sticky' ? ` (${pos})` : ''}`);
        break;
      }
    }
    return out;
  };
  const sx = window.scrollX, sy = window.scrollY;
  const tutup = covered('atas');
  if (!modal && document.documentElement.scrollHeight > H + 1) {
    window.scrollTo(0, document.documentElement.scrollHeight);
    await sleep(400);
    tutup.push(...covered('dasar halaman'));
    window.scrollTo(sx, sy);
  }

  // 2b. ikon/elemen absolut di dalam input yang menabrak area teksnya (padding input kurang)
  for (const inp of vis.filter((el) => el.matches('input:not([type=checkbox]):not([type=radio]), textarea, select'))) {
    const r = inp.getBoundingClientRect();
    const s = cs(inp);
    const box = {
      l: r.left + parseFloat(s.borderLeftWidth) + parseFloat(s.paddingLeft),
      r: r.right - parseFloat(s.borderRightWidth) - parseFloat(s.paddingRight),
      t: r.top, b: r.bottom,
    };
    const near = inp.parentElement ? [...inp.parentElement.querySelectorAll('*')] : [];
    for (const el of near) {
      if (el === inp || inp.contains(el) || el.contains(inp) || !shown(el) || cs(el).position !== 'absolute') continue;
      const q = el.getBoundingClientRect();
      if (q.left < box.r - 1 && q.right > box.l + 1 && q.top < box.b && q.bottom > box.t)
        tutup.push(`${desc(el)} menabrak area teks ${desc(inp)} — tambah padding input selebar ikon + jarak`);
    }
  }

  // 3. teks terpotong tanpa ellipsis
  const potong = vis.filter((el) => {
    if (!ownText(el)) return false;
    const s = cs(el);
    const clipX = s.overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1 && s.textOverflow !== 'ellipsis';
    const clipY = s.overflowY === 'hidden' && el.scrollHeight > el.clientHeight + 1 && !s.webkitLineClamp?.match(/\d/);
    return clipX || clipY;
  }).map((el) => `${desc(el)} (${el.scrollWidth}x${el.scrollHeight} > ${el.clientWidth}x${el.clientHeight})`);

  // 4. z-index acak
  const zBesar = vis.filter((el) => Number(cs(el).zIndex) >= 1000).map((el) => `${desc(el)} z-index ${cs(el).zIndex}`);

  const hasil = {
    layar: `${W}x${H}${scrollX ? ` — SCROLL HORIZONTAL (lebar dokumen ${document.documentElement.scrollWidth})` : ''}`,
    melebihiLayar: lebar,
    tertutup: [...new Set(tutup)],
    terpotongTanpaEllipsis: potong,
    zIndexBesar: zBesar,
  };
  const ada = lebar.length + tutup.length + potong.length + zBesar.length;
  return ada ? hasil : `${hasil.layar}: tidak ada tumpang tindih / elemen keluar layar`;
})()

// Cek ikon di dalam tombol benar-benar di tengah. Dipakai sebagai "js" di shot.mjs (hasilnya tercetak "js <nama>: [...]").
// Melaporkan tombol yang hanya berisi ikon (tanpa teks) bila pusat ikon meleset > 0.6px dari pusat tombol.
(async () => {
  await new Promise((r) => setTimeout(r, 300));
  const out = [];
  document.querySelectorAll('button, a[role="button"], [class*="icon-btn"]').forEach((b) => {
    const svg = b.querySelector('svg');
    if (!svg || b.textContent.trim()) return; // tombol berteks wajar tidak di tengah
    const r = b.getBoundingClientRect();
    const q = svg.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const dx = q.x + q.width / 2 - (r.x + r.width / 2);
    const dy = q.y + q.height / 2 - (r.y + r.height / 2);
    if (Math.abs(dx) > 0.6 || Math.abs(dy) > 0.6) {
      out.push(`${b.getAttribute('aria-label') || b.className || b.tagName} dx=${dx.toFixed(1)} dy=${dy.toFixed(1)} (tombol ${r.width}x${r.height}, ikon ${q.width}x${q.height})`);
    }
  });
  return out.length ? out : 'semua ikon di tengah tombolnya';
})()

// Spesimen font dengan teks asli app: tiap arah (display + UI) dalam terang & gelap. Tanpa dependency.
// node font-spesimen.mjs <out.html> '<json>' | <file.json>
// Font: "gf:<Nama Google Fonts>:<400;700>" atau "fs:<slug-fontshare>:<700>". Lihat reference/font.md.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const [out, arg] = process.argv.slice(2);
if (!out || !arg) {
  console.error("Pakai: node font-spesimen.mjs <out.html> '<json>' | <file.json>");
  process.exit(1);
}
const cfg = JSON.parse(existsSync(arg) ? readFileSync(arg, 'utf8') : arg);
const teks = {
  wordmark: 'Namaapp',
  judul: 'Judul layar pertama',
  isi: 'Satu kalimat isi yang biasa muncul di app ini, cukup panjang untuk terlihat bentuk paragrafnya.',
  tombol: 'Aksi utama',
  angka: 'Rp12.500 · 4,8 · 1.204',
  label: 'Label kecil',
  panjang: 'Pemberitahuan pengunduhan',
  ...cfg.teks,
};
if (!Array.isArray(cfg.arah) || !cfg.arah.length) {
  console.error('json butuh "arah": [{ "nama", "display", "ui" }, ...]');
  process.exit(1);
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const parse = (spec) => {
  const [src, name, weights = '400'] = String(spec).split(':');
  if (!['gf', 'fs'].includes(src) || !name) throw new Error(`Format font salah: "${spec}" (pakai gf:Nama:400;700 atau fs:slug:700)`);
  return { src, name, weights: weights.split(';').filter(Boolean) };
};
const links = new Set();
const family = (f) => {
  if (f.src === 'gf') {
    links.add(`https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.name).replace(/%20/g, '+')}:wght@${f.weights.join(';')}&display=swap`);
    return `"${f.name}"`;
  }
  fontshare.push(f);
  // Fontshare mendaftarkan family dengan nama tampilannya (mis. "Clash Display"), jadi turunkan dari slug.
  return `"${f.name.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join(' ')}"`;
};
const fontshare = [];

const blok = cfg.arah.map((a, i) => {
  const d = parse(a.display);
  const u = parse(a.ui);
  const fd = family(d);
  const fu = family(u);
  const wd = d.weights.at(-1);
  const wu = u.weights.at(-1);
  const aksen = a.aksen ?? '#3b5bdb';
  const latar = a.latar ?? '#faf8f5';
  const latarGelap = a.latarGelap ?? `color-mix(in oklch, ${aksen} 18%, #0d0d10)`;
  const css = `--fd:${fd}, system-ui;--fu:${fu}, system-ui;--wd:${wd};--wu:${wu};--aksen:${aksen};` +
    `--tr:${a.tracking ?? '-0.03em'};--var:${a.variasi ?? 'normal'}`;
  const kartu = (tema) => `
    <section class="kartu ${tema}" style="--bg:${tema === 'gelap' ? latarGelap : latar}">
      <div class="wordmark">${esc(teks.wordmark)}</div>
      <h1>${esc(teks.judul)}</h1>
      <p>${esc(teks.isi)}</p>
      <div class="baris"><button>${esc(teks.tombol)}</button><span class="angka">${esc(teks.angka)}</span></div>
      <div class="label">${esc(teks.label)}</div>
      <h2>${esc(teks.panjang)}</h2>
      <code>${esc(`${a.display}  +  ${a.ui}`)}</code>
    </section>`;
  return `<article style='${css}'><h3>${i + 1}. ${esc(a.nama ?? `Arah ${i + 1}`)}</h3><div class="pasang">${kartu('terang')}${kartu('gelap')}</div></article>`;
});

// CSS Fontshare: satu request per keluarga (beberapa keluarga sekaligus hanya mengembalikan yang pertama), lalu ditanam langsung
// karena URL-nya `//cdn...` yang rusak saat spesimen dibuka sebagai file://.
let inline = '';
for (const f of fontshare) {
  const url = `https://api.fontshare.com/v2/css?f[]=${f.name}@${f.weights.join(',')}&display=swap`;
  const res = await fetch(url);
  const css = res.ok ? await res.text() : '';
  if (!css.includes('@font-face')) console.error(`peringatan: Fontshare tidak mengenal "${f.name}" (${url})`);
  inline += css.replaceAll("url('//", "url('https://");
}

const html = `<!doctype html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Spesimen font</title>
${[...links].map((l) => `<link rel="stylesheet" href="${esc(l)}">`).join('\n')}
<style>${inline}
  *{box-sizing:border-box;margin:0}
  body{font:14px/1.5 system-ui,sans-serif;background:#e9e7e3;color:#1a1a1a;padding:24px 16px}
  article{max-width:1200px;margin:0 auto 32px}
  article>h3{font:600 13px system-ui;letter-spacing:.06em;text-transform:uppercase;color:#555;margin-bottom:8px}
  .pasang{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  @media (max-width:700px){.pasang{grid-template-columns:1fr}}
  .kartu{background:var(--bg);color:#16161a;border-radius:16px;padding:28px 24px;display:grid;gap:14px;align-content:start;font-family:var(--fu);font-weight:400}
  .kartu.gelap{color:#f3f1ee}
  .wordmark{font-family:var(--fd);font-weight:var(--wd);font-variation-settings:var(--var);font-size:28px;line-height:1;letter-spacing:var(--tr);color:var(--aksen)}
  .gelap .wordmark{color:color-mix(in oklch,var(--aksen) 70%,white)}
  h1{font-family:var(--fd);font-weight:var(--wd);font-variation-settings:var(--var);font-size:clamp(36px,6vw,64px);line-height:.95;letter-spacing:var(--tr);text-wrap:balance}
  h2{font-family:var(--fd);font-weight:var(--wd);font-variation-settings:var(--var);font-size:clamp(24px,4vw,32px);line-height:1.05;letter-spacing:var(--tr);text-wrap:balance}
  p{font-size:15px;line-height:1.55;max-width:46ch;opacity:.85}
  .baris{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
  button{font:var(--wu) 15px/1 var(--fu);padding:12px 18px;border:0;border-radius:10px;background:var(--aksen);color:#fff}
  .angka{font-size:15px;font-variant-numeric:tabular-nums}
  .label{font-size:12px;font-weight:var(--wu);letter-spacing:.08em;text-transform:uppercase;opacity:.7}
  code{font:11px ui-monospace,monospace;opacity:.55}
</style></head>
<body>${blok.join('\n')}</body></html>
`;
writeFileSync(out, html);
console.log(`spesimen: ${out} (${cfg.arah.length} arah)`);

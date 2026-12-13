// Uji mandiri script cek: memastikan tiap cek MENANGKAP kesalahan yang sengaja dibuat dan TIDAK menandai pola yang wajar.
// Jalankan setelah mengubah script cek apa pun:  node scripts/selftest.mjs
// Menyajikan scripts/fixtures/ lewat server bawaan Node (tanpa npm/npx), lalu menjalankan cek.mjs --screens pada tiap halaman uji.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { join, dirname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, 'fixtures');
const SIZES = ['390x844', '1366x768'];

// Harapan per halaman: "bersih" = tanpa temuan sama sekali; selain itu daftar jenis temuan yang WAJIB muncul per ukuran.
const EXPECT = {
  ok: { bersih: true },
  'align-salah': { '*': ['[align] kiri', '[align] kananBergerigi', '[align] garisDasar', '[align] tengahVertikal', '[a11y] targetKecil', '[a11y] fontTipis', '[overlap] tombolDuaBaris'] },
  menggantung: { '390x844': ['[align] menggantung: isi layar'], '1366x768': ['[align] menggantung: isi layar', '[align] menggantung: main'] },
};

const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
  if (path.includes('..')) { res.writeHead(403).end(); return; }
  try {
    const body = await readFile(join(root, path || 'ok.html'));
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(body);
  } catch { res.writeHead(404).end('tidak ada'); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const screens = Object.keys(EXPECT).map((name) => ({ name, url: `${base}/${name}.html` }));
const output = await new Promise((resolve) => {
  let buf = '';
  const p = spawn(process.execPath, [join(here, 'cek.mjs'), '--screens', JSON.stringify(screens), '--theme', 'light',
    '--sizes', SIZES.join(','), '--wait', '1200', '--out', join(tmpdir(), 'ui-polish-selftest')]);
  p.stdout.on('data', (d) => { buf += d; });
  p.stderr.on('data', (d) => { buf += d; });
  p.on('close', () => resolve(buf));
});
server.close();

// potong keluaran per "<layar>-<ukuran>-light:" → daftar baris temuan
const found = {};
let cur = null;
for (const line of output.split(/\r?\n/)) {
  const m = line.match(/^([\w-]+)-(\d+x\d+)-light: /);
  if (m) { cur = `${m[1]}|${m[2]}`; found[cur] = []; continue; }
  if (cur && line.startsWith('  - ')) found[cur].push(line.slice(4));
  else if (!line.trim()) cur = null;
}

let fail = 0;
for (const [name, exp] of Object.entries(EXPECT)) {
  for (const size of SIZES) {
    const got = found[`${name}|${size}`];
    if (!got) { console.log(`GAGAL ${name} ${size}: tidak ada hasil (cek.mjs error?)`); fail++; continue; }
    if (exp.bersih) {
      if (got.length) { fail++; console.log(`GAGAL ${name} ${size}: seharusnya bersih, tapi ada ${got.length} temuan (positif palsu):`); got.forEach((g) => console.log('    ' + g)); }
      else console.log(`ok    ${name} ${size}: bersih`);
      continue;
    }
    const want = exp[size] ?? exp['*'] ?? [];
    const missing = want.filter((w) => !got.some((g) => g.startsWith(w)));
    if (missing.length) { fail++; console.log(`GAGAL ${name} ${size}: tidak menangkap ${missing.join(', ')}`); got.forEach((g) => console.log('    ada: ' + g)); }
    else console.log(`ok    ${name} ${size}: menangkap ${want.length} kesalahan yang disengaja`);
  }
}
if (!Object.keys(found).length) console.log(output);
console.log(fail ? `\n${fail} uji gagal.` : '\nSemua uji lulus.');
process.exit(fail ? 1 : 0);

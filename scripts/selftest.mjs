// Uji mandiri script cek: memastikan tiap cek MENANGKAP kesalahan yang sengaja dibuat dan TIDAK menandai pola yang wajar.
// Jalankan setelah mengubah script cek apa pun:  node scripts/selftest.mjs
// Membuka scripts/fixtures/ sebagai file:// (tanpa server/npm), lalu menjalankan cek.mjs --screens pada tiap halaman uji.
import { spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, 'fixtures');
const SIZES = ['390x844', '1366x768'];

// Harapan per halaman: "bersih" = tanpa temuan sama sekali; selain itu daftar jenis temuan yang WAJIB muncul per ukuran.
const EXPECT = {
  ok: { bersih: true },
  'align-salah': { '*': ['[align] kiri', '[align] kananBergerigi', '[align] garisDasar', '[align] tengahVertikal', '[a11y] targetKecil', '[a11y] fontTipis', '[overlap] tombolDuaBaris'] },
  'aksen-pekat': { '*': ['[aksen] bidangLuas: aside'], '390x844': ['[aksen] bidangLuas: aside', '[aksen] bidangPekat'] },
  'hierarki-salah': { '*': ['[hierarki] fokusKalah', '[hierarki] itemRamai: li.item', '[hierarki] tombolNgambang', '[hierarki] tebalBerlebih', '[hierarki] tintaRata', '[hierarki] abuKembar'] },
  'hierarki-ok': { tanpa: '[hierarki]' }, // isi sama dengan hierarki-salah; hanya cek hierarki yang harus bersih
  menggantung: { '390x844': ['[align] menggantung: isi layar'], '1366x768': ['[align] menggantung: isi layar', '[align] menggantung: main'] },
};
const FOKUS = { 'hierarki-salah': '.item h2', 'hierarki-ok': '.item h2' };
// identitas.js (sekali per layar): favicon, ikon Home Screen, theme-color
const EXPECT_IDENTITAS = {
  ok: [],
  'align-salah': ['[identitas] tidakAda: apple-touch-icon', '[identitas] warnaAsing: theme-color', '[identitas] warnaAsing: data:… memakai #2f6b3a', '[identitas] ikonStok'],
};

// Fixture dibuka sebagai file:// (statis, tanpa server) — juga lolos di Chrome yang URL http lokalnya diblokir kebijakan organisasi.
const screens = Object.keys(EXPECT).map((name) => ({ name, fokus: FOKUS[name], url: pathToFileURL(join(root, `${name}.html`)).href }));
const output = await new Promise((resolve) => {
  let buf = '';
  const p = spawn(process.execPath, [join(here, 'cek.mjs'), '--screens', JSON.stringify(screens), '--theme', 'light',
    '--sizes', SIZES.join(','), '--wait', '1200', '--out', join(tmpdir(), 'ui-polish-selftest')]);
  p.stdout.on('data', (d) => { buf += d; });
  p.stderr.on('data', (d) => { buf += d; });
  p.on('close', () => resolve(buf));
});

// potong keluaran per "<layar>-<ukuran>-light:" → daftar baris temuan
const found = {};
let cur = null;
for (const line of output.split(/\r?\n/)) {
  const m = line.match(/^([\w-]+)-(\d+x\d+)-light: /);
  if (m) { cur = `${m[1]}|${m[2]}`; found[cur] = []; continue; }
  const mi = line.match(/^identitas ([\w-]+): /);
  if (mi) { cur = `${mi[1]}|identitas`; found[cur] = []; continue; }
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
    if (exp.tanpa) {
      const bad = got.filter((g) => g.startsWith(exp.tanpa));
      if (bad.length) { fail++; console.log(`GAGAL ${name} ${size}: seharusnya tanpa ${exp.tanpa} (positif palsu):`); bad.forEach((g) => console.log('    ' + g)); }
      else console.log(`ok    ${name} ${size}: tanpa ${exp.tanpa}`);
      continue;
    }
    const want = exp[size] ?? exp['*'] ?? [];
    const missing = want.filter((w) => !got.some((g) => g.startsWith(w)));
    if (missing.length) { fail++; console.log(`GAGAL ${name} ${size}: tidak menangkap ${missing.join(', ')}`); got.forEach((g) => console.log('    ada: ' + g)); }
    else console.log(`ok    ${name} ${size}: menangkap ${want.length} kesalahan yang disengaja`);
  }
}
for (const [name, want] of Object.entries(EXPECT_IDENTITAS)) {
  const got = found[`${name}|identitas`];
  if (!got) { console.log(`GAGAL ${name} identitas: tidak ada hasil`); fail++; continue; }
  const missing = want.filter((w) => !got.some((g) => g.startsWith(w)));
  if (missing.length || (!want.length && got.length)) {
    fail++;
    console.log(`GAGAL ${name} identitas: ${missing.length ? `tidak menangkap ${missing.join(', ')}` : 'seharusnya bersih (positif palsu)'}`);
    got.forEach((g) => console.log('    ada: ' + g));
  } else console.log(`ok    ${name} identitas: ${want.length ? `menangkap ${want.length} kesalahan yang disengaja` : 'bersih'}`);
}
if (!Object.keys(found).length) console.log(output);
console.log(fail ? `\n${fail} uji gagal.` : '\nSemua uji lulus.');
process.exit(fail ? 1 : 0);

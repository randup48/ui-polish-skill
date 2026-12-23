// Cek otomatis halaman/layar di semua ukuran layar & tema, sekali jalan. Tanpa dependency (Node ≥ 18 + Chrome).
// Menjalankan overlap.js, tab-order.js, icon-center.js, a11y.js, align.js, aksen.js (porsi latar pekat), hierarki.js (urutan mata) di tiap ukuran, menyimpan screenshot, dan mencetak ringkasan.
// identitas.js (favicon, apple-touch-icon, theme-color, manifest) sekali per layar + foto panel `<layar>-identitas.png`.
//
// node scripts/cek.mjs <url-lengkap-halaman> [opsi]          mis. http://localhost:3000/halaman
// node scripts/cek.mjs <file.html> [opsi]                    file HTML statis (laporan, halaman tanpa server) → dibuka sebagai file://
// node scripts/cek.mjs --screens <file.json | json> [opsi]   beberapa layar sekaligus (login, utama, kosong, error, dialog …)
//   (satu URL lengkap — di Git Bash argumen "/path" terpisah diubah jadi path Windows)
//   --screens             [{ "name": "pin", "url": "http://…", "logout": true },
//                          { "name": "utama", "url": "http://…", "login": "<js>", "before": "<js>" }, …]
//                         name   = awalan nama screenshot & baris ringkasan
//                         logout = hapus cookie + storage origin itu sebelum layar ini (layar login/PIN)
//                         login  = JS sekali jalan sebelum layar ini; sesi dibiarkan untuk layar berikutnya
//                         before = JS sebelum cek di tiap ukuran (buka dialog, paksa fetch gagal, kosongkan daftar …)
//                         Layar dijalankan berurutan: taruh layar yang butuh logout lebih dulu.
//                         fokus  = selector CSS isi yang paling dicari pengguna di layar ini, mis. ".item h3" (dipakai hierarki.js)
//   --fokus '<selector>'  (mode satu URL) sama seperti "fokus" di atas
//   --out <folder>        folder screenshot (default: <tmp>/ui-polish-cek)
//   --theme light,dark    tema yang dicek (default: light,dark). Diset lewat localStorage[THEME_KEY] + prefers-color-scheme.
//   --sizes 390x844,...   ukuran (default: 320x568,390x844,820x1180,1440x900,2560x1440)
//   --login '<js>'        (mode satu URL) JS sekali jalan di halaman pertama untuk login (akun demo dari .env, dirakit dari process.env)
//   --before '<js>'       (mode satu URL) JS sebelum cek di tiap ukuran, mis. membuka menu/dialog yang mau ikut dicek
//   --wait <ms>           tunggu setelah halaman dimuat (default 2500)
// Chrome dijalankan sendiri (headless, profil sementara) bila port CDP 9333 belum terbuka, dan dimatikan lagi di akhir.
import { readFileSync, mkdirSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args.splice(i, 2)[1] : def; };
const out = opt('out', join(tmpdir(), 'ui-polish-cek'));
const themes = opt('theme', 'light,dark').split(',').filter(Boolean);
const sizes = opt('sizes', '320x568,390x844,820x1180,1440x900,2560x1440').split(',').map((s) => s.split('x').map(Number));
const loginJs = opt('login');
const beforeJs = opt('before');
const fokusSel = opt('fokus');
const screensArg = opt('screens');
const wait = Number(opt('wait', 2500));
// URL http(s)/file, atau path file HTML yang ada → file://
const asUrl = (u) => (/^(https?|file):\/\//.test(u ?? '') ? u : u && existsSync(u) ? pathToFileURL(resolve(u)).href : null);
const url = asUrl(args[0]);
const isUrl = (u) => !!asUrl(u);
let screens;
if (screensArg) {
  try { screens = JSON.parse(existsSync(screensArg) ? readFileSync(screensArg, 'utf8') : screensArg); }
  catch (e) { console.error(`--screens bukan file/JSON yang valid: ${e.message}`); process.exit(1); }
  if (!Array.isArray(screens) || !screens.length || screens.some((x) => !x?.name || !isUrl(x.url))) {
    console.error('--screens harus berupa array [{ "name": "...", "url": "http://..." }, ...]');
    process.exit(1);
  }
  screens = screens.map((x) => ({ ...x, url: asUrl(x.url) }));
} else if (url) {
  screens = [{ name: '', url, login: loginJs, before: beforeJs, fokus: fokusSel }];
} else {
  console.error('Pakai: node scripts/cek.mjs <url-lengkap, mis. http://localhost:3000/halaman | file.html> [--theme light,dark] [--sizes 390x844,...] [--login js] [--before js] [--out dir]\n' +
    '  atau: node scripts/cek.mjs --screens layar.json [--theme ...] [--sizes ...] [--out dir]');
  process.exit(1);
}
const here = dirname(fileURLToPath(import.meta.url));
const checks = Object.fromEntries(['overlap', 'tab-order', 'icon-center', 'a11y', 'align', 'aksen', 'hierarki'].map((n) => [n, readFileSync(join(here, `${n}.js`), 'utf8')]));
const identitas = readFileSync(join(here, 'identitas.js'), 'utf8');
const identitasFound = [];
const PORT = Number(process.env.CDP_PORT ?? 9333);
const THEME_KEY = process.env.THEME_KEY ?? 'theme';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
mkdirSync(out, { recursive: true });

// --- Chrome ---
let chrome, profile;
const up = async () => { try { await fetch(`http://127.0.0.1:${PORT}/json/version`); return true; } catch { return false; } };
if (!(await up())) {
  const candidates = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].filter(Boolean);
  const bin = candidates.find((p) => existsSync(p));
  if (!bin) { console.error('Chrome tidak ditemukan — set env CHROME ke path chrome.'); process.exit(1); }
  profile = join(tmpdir(), `ui-polish-chrome-${process.pid}`);
  chrome = spawn(bin, ['--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--no-first-run', 'about:blank'], { stdio: 'ignore' });
  for (let i = 0; i < 40 && !(await up()); i++) await sleep(250);
}

// --- CDP ---
const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
const run = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  return r.result?.exceptionDetails ? `ERROR: ${r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text}` : r.result?.result?.value;
};

await send('Page.enable');
await send('Runtime.enable');

// hasil tiap script → daftar temuan (kosong = bersih)
const issues = (name, v) => {
  if (v === undefined || v === null) return [];
  if (typeof v === 'string') return /^ERROR/.test(v) ? [v] : /tidak ada|semua ikon/.test(v) ? [] : [v];
  if (Array.isArray(v)) return v;
  if (name === 'tab-order') return v.peringatan.filter((p) => !/tidak ada masalah/.test(p));
  return Object.entries(v).filter(([k, x]) => k !== 'info' && Array.isArray(x) && x.length).flatMap(([k, x]) => x.map((i) => `${k}: ${i}`))
    .concat(/SCROLL HORIZONTAL/.test(v.layar ?? '') ? [`scroll horizontal (${v.layar})`] : []);
};

const summary = [];
for (const screen of screens) {
  if (screens.length > 1) console.log(`\n=== ${screen.name} — ${screen.url}`);
  if (screen.logout) {
    await send('Network.clearBrowserCookies');
    await send('Storage.clearDataForOrigin', { origin: new URL(screen.url).origin, storageTypes: 'local_storage,session_storage,indexeddb,cache_storage,service_workers' });
  }
  await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: screen.url });
  await sleep(wait);
  if (screen.login) { console.log('login:', await run(screen.login)); await sleep(1500); }

  // identitas (favicon, ikon Home Screen, theme-color, manifest) sekali per layar + foto panel pembandingnya
  if (screen.before) await run(screen.before);
  const idv = await run(`window.__uiPolishPanel = true; ${identitas}`);
  const idFound = issues('identitas', idv).map((i) => `[identitas] ${i}`);
  const idShot = (await send('Page.captureScreenshot', { format: 'png' })).result;
  writeFileSync(join(out, `${screen.name ? `${screen.name}-` : ''}identitas.png`), Buffer.from(idShot.data, 'base64'));
  identitasFound.push(...idFound);
  console.log(`\nidentitas${screen.name ? ` ${screen.name}` : ''}: ${idFound.length ? `${idFound.length} temuan` : 'bersih'}`);
  idFound.forEach((f) => console.log('  - ' + f));
  (idv?.info ?? []).forEach((f) => console.log('  · ' + f));

  for (const theme of themes) {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: theme }] });
    // THEME_KEY + key lain yang namanya mengandung theme/mode/scheme dan isinya light/dark (mis. "namaapp.theme")
    await run(`(() => { const v = ${JSON.stringify(theme)}; localStorage.setItem(${JSON.stringify(THEME_KEY)}, v);
      Object.keys(localStorage).filter((k) => /theme|mode|scheme/i.test(k) && /^(light|dark)$/.test(localStorage.getItem(k))).forEach((k) => localStorage.setItem(k, v)); })()`);
    for (const [w, h] of sizes) {
      const touch = w <= 820;
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 });
      await send('Emulation.setTouchEmulationEnabled', { enabled: touch, maxTouchPoints: touch ? 5 : 1 }); // 0 ditolak → touch tidak pernah mati
      await send('Page.navigate', { url: screen.url });
      await sleep(wait);
      if (screen.before) {
        const b = await run(screen.before);
        if (typeof b === 'string' && /^ERROR/.test(b)) console.log(`  (before gagal: ${b})`);
        await sleep(600);
      }
      // satu tekan Tab sungguhan → mode keyboard, supaya focus() dari a11y.js memicu :focus-visible seperti pengguna keyboard
      for (const type of ['keyDown', 'keyUp']) await send('Input.dispatchKeyEvent', { type, key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
      const name = `${screen.name ? `${screen.name}-` : ''}${w}x${h}-${theme}`;
      const found = [];
      await run(`window.__fokus = ${JSON.stringify(screen.fokus ?? null)}`);
      const notes = [];
      for (const [n, js] of Object.entries(checks)) {
        const v = await run(js);
        found.push(...issues(n, v).map((i) => `[${n}] ${i}`));
        if (n === 'aksen' || n === 'hierarki') notes.push(...(v?.info ?? []).map((i) => `[${n}] ${i}`));
      }
      const { result } = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(join(out, `${name}.png`), Buffer.from(result.data, 'base64'));
      // foto "picing mata": diburamkan sampai huruf tak terbaca; yang masih menonjol = yang dilihat duluan
      await run(`document.documentElement.style.filter = 'blur(${w < 600 ? 4 : 6}px)'`);
      const squint = (await send('Page.captureScreenshot', { format: 'png' })).result;
      await run(`document.documentElement.style.filter = ''`);
      writeFileSync(join(out, `${name}-picing.png`), Buffer.from(squint.data, 'base64'));
      const prev = summary.find((s) => s.screen === screen.name && s.size === `${w}x${h}` && s.theme !== theme);
      if (prev && prev.shot === result.data)
        found.push(`[tema] screenshot ${theme} sama persis dengan ${prev.theme} — tema tidak berganti: set env THEME_KEY ke key localStorage tema app, atau pakai --theme light bila app memang hanya terang`);
      summary.push({ name, found, screen: screen.name, size: `${w}x${h}`, theme, shot: result.data });
      console.log(`\n${name}: ${found.length ? `${found.length} temuan` : 'bersih'}`);
      found.forEach((f) => console.log('  - ' + f));
      notes.forEach((f) => console.log('  · ' + f));
    }
  }
}

ws.close();
await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`).catch(() => {});
// Windows: chrome.kill() hanya mematikan proses induk, proses anak Chrome tertinggal → matikan seluruh pohon prosesnya
if (chrome) { if (process.platform === 'win32') spawn('taskkill', ['/pid', String(chrome.pid), '/T', '/F'], { stdio: 'ignore' }); else chrome.kill(); await sleep(800); try { rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch {} }
const total = summary.reduce((n, s) => n + s.found.length, 0) + identitasFound.length;
console.log('');
if (screens.length > 1)
  for (const sc of screens) {
    const rows = summary.filter((s) => s.screen === sc.name);
    console.log(`  ${sc.name}: ${rows.reduce((n, s) => n + s.found.length, 0)} temuan di ${rows.length} kombinasi`);
  }
console.log(`Ringkasan: ${screens.length > 1 ? `${screens.length} layar, ` : ''}${summary.length} kombinasi ukuran×tema, ${total} temuan. Screenshot: ${out}`);
console.log('Catatan: hasil script = kandidat; pastikan dengan melihat screenshot. Urutan Tab & hover tetap dicek juga secara manual.');

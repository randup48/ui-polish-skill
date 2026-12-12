// Screenshot halaman lewat Chrome DevTools Protocol (Chrome headless di port 9333). Tanpa dependency.
// node shot.mjs <base-url> <out-dir> '<json-shots>' ['<js-login>']
import { mkdirSync, writeFileSync } from 'node:fs';

const [base, out, shotsJson, loginJs] = process.argv.slice(2);
if (!base || !out || !shotsJson) {
  console.error("Pakai: node shot.mjs <base-url> <out-dir> '<json-shots>' ['<js-login>']");
  process.exit(1);
}
const PORT = Number(process.env.CDP_PORT ?? 9333);
const THEME_KEY = process.env.THEME_KEY ?? 'theme';
const shots = JSON.parse(shotsJson);
mkdirSync(out, { recursive: true });

const target = await (await fetch(`http://127.0.0.1:${PORT}/json/new?about:blank`, { method: 'PUT' })).json();
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  }
});
const send = (method, params = {}) =>
  new Promise((r) => {
    const id = ++seq;
    pending.set(id, r);
    ws.send(JSON.stringify({ id, method, params }));
  });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const run = async (expression) =>
  (await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result?.result?.value;

await send('Page.enable');
await send('Runtime.enable');
await send('Page.navigate', { url: base });
await sleep(2500);
if (loginJs) console.log('login:', await run(loginJs));

for (const s of shots) {
  await send('Emulation.setDeviceMetricsOverride', { width: s.w ?? 1440, height: s.h ?? 900, deviceScaleFactor: 1, mobile: (s.w ?? 1440) < 600 });
  if (s.theme) await run(`localStorage.setItem(${JSON.stringify(THEME_KEY)}, ${JSON.stringify(s.theme)})`);
  await send('Page.navigate', { url: base + (s.path ?? '/') });
  await sleep(s.wait ?? 3000);
  if (s.js) {
    const value = await run(s.js);
    if (value !== undefined) console.log(`js ${s.name}:`, typeof value === 'string' ? value : JSON.stringify(value));
    await sleep(800);
  }
  // hover: [x, y] atau selector CSS — memicu :hover sungguhan lewat mouse event (JS tidak bisa memicu :hover).
  if (s.hover) {
    let [x, y] = Array.isArray(s.hover) ? s.hover : [0, 0];
    if (!Array.isArray(s.hover)) {
      const r = await run(`(() => { const b = document.querySelector(${JSON.stringify(s.hover)})?.getBoundingClientRect();
        return b ? [b.x + b.width / 2, b.y + b.height / 2] : null; })()`);
      if (r) [x, y] = r;
    }
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await sleep(400);
  }
  // clip: [x, y, w, h] — potong & perbesar 2x area kecil (mis. sidebar) untuk mengecek alignment piksel.
  const clip = s.clip ? { x: s.clip[0], y: s.clip[1], width: s.clip[2], height: s.clip[3], scale: s.zoom ?? 2 } : undefined;
  const { result } = await send('Page.captureScreenshot', { format: 'png', ...(clip ? { clip } : {}) });
  writeFileSync(`${out}/${s.name}.png`, Buffer.from(result.data, 'base64'));
  console.log('foto:', s.name);
}
ws.close();
await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`).catch(() => {});

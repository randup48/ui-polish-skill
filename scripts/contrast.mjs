// Hitung rasio kontras WCAG untuk pasangan warna: node contrast.mjs "#fg" "#bg" ["#fg" "#bg" ...]
const hex = (h) => {
  const s = h.replace('#', '');
  const full = s.length === 3 ? [...s].map((c) => c + c).join('') : s;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255);
};
const lum = (h) => {
  const [r, g, b] = hex(h).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

const args = process.argv.slice(2);
if (args.length < 2 || args.length % 2) {
  console.error('Pakai: node contrast.mjs "#fg" "#bg" [pasangan lain...]');
  process.exit(1);
}
for (let i = 0; i < args.length; i += 2) {
  const r = ratio(args[i], args[i + 1]);
  const verdict = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA teks besar saja' : 'GAGAL';
  console.log(`${args[i]} di atas ${args[i + 1]}: ${r.toFixed(2)}:1  ${verdict}`);
}

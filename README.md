# ui-polish

Skill pribadi Claude Code untuk mengecek dan merapikan UI web app sesuai tujuan & tema masing-masing app:
navigasi cepat, tata letak rapi, punya karakter, tanpa overengineering.

Mode: `direction` · `audit` · `critique` · `polish` · `distill` · `quieter` · `speed` · `all`

## Pasang

```bash
git clone https://github.com/randup48/ui-polish-skill ~/.claude/skills/ui-polish
```

Lalu di Claude Code: `/ui-polish audit`, `/ui-polish direction`, dst.

## Isi

- `SKILL.md` — aturan & mode
- `reference/arah-desain.md` — kartu arah desain + titik awal per jenis app
- `scripts/contrast.mjs` — hitung kontras WCAG
- `scripts/shot.mjs` — screenshot lewat Chrome headless (CDP), tanpa dependency

Ide perintah diadaptasi dari [Impeccable](https://github.com/pbakaus/impeccable) (Apache-2.0), ditulis ulang.

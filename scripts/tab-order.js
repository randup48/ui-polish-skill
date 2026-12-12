// Cek urutan Tab & Enter di form. Dipakai sebagai "js" di shot.mjs (hasilnya tercetak "js <nama>: {...}").
// Mencetak urutan fokus halaman, lalu menandai: tabindex positif, urutan yang melompat mundur di dalam form/dialog,
// link/tombol yang menyela field terakhir → submit, <button> tanpa type yang ikut jadi submit, dan enterkeyhint yang salah.
(async () => {
  await new Promise((r) => setTimeout(r, 300));
  const SEL = 'a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"]';
  const shown = (el) => {
    if (el.disabled || el.type === 'hidden' || el.closest('[inert], [hidden]')) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  };
  const tabOrder = (root) => {
    const all = [...root.querySelectorAll(SEL)].filter((el) => el.tabIndex >= 0 && shown(el));
    const pos = all.filter((el) => el.tabIndex > 0).sort((a, b) => a.tabIndex - b.tabIndex);
    // radio dalam satu grup hanya satu perhentian Tab
    const seen = new Set();
    return [...pos, ...all.filter((el) => el.tabIndex === 0)].filter((el) => {
      if (el.type !== 'radio' || !el.name) return true;
      if (seen.has(el.name)) return false;
      seen.add(el.name);
      return true;
    });
  };
  const name = (el) =>
    (el.getAttribute('aria-label') || el.labels?.[0]?.textContent || el.textContent || el.placeholder || el.name || '')
      .trim().replace(/\s+/g, ' ').slice(0, 40);
  const desc = (el) => `${el.tagName.toLowerCase()}${el.type && el.tagName !== 'A' ? `[${el.type}]` : ''} "${name(el)}"`;
  const TEXT = /^(text|email|password|search|tel|url|number|date|datetime-local|time|month|week)$/;
  const isField = (el) => (el.tagName === 'INPUT' && TEXT.test(el.type)) || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA';
  const isSubmit = (el) => (el.tagName === 'BUTTON' && (el.type === 'submit')) || (el.tagName === 'INPUT' && el.type === 'submit');

  const order = tabOrder(document);
  const urutan = order.map((el, i) => `${i + 1}. ${desc(el)}`);
  const warn = [];
  order.filter((el) => el.tabIndex > 0).forEach((el) => warn.push(`tabindex positif (${el.tabIndex}): ${desc(el)}`));

  const scopes = [...document.querySelectorAll('form, dialog[open], [role="dialog"], [role="alertdialog"]')].filter(shown);
  for (const scope of scopes) {
    const heading = (scope.querySelector('h1, h2, h3, legend') ?? scope.closest('section, article, dialog')?.querySelector('h1, h2, h3'))?.textContent.trim();
    const title = scope.id || scope.getAttribute('aria-label') || heading || '';
    const label = `${scope.tagName === 'FORM' ? 'form' : 'dialog'}${title ? ` "${title.slice(0, 30)}"` : ''}`;
    const items = tabOrder(scope);
    // urutan visual: elemen berikutnya tidak boleh jelas di atas, atau di kiri pada baris yang sama
    for (let i = 1; i < items.length; i++) {
      const a = items[i - 1].getBoundingClientRect();
      const b = items[i].getBoundingClientRect();
      const sameRow = b.top < a.bottom && b.bottom > a.top;
      if (b.bottom <= a.top - 4 || (sameRow && b.right <= a.left - 4))
        warn.push(`${label}: Tab melompat mundur ${desc(items[i - 1])} → ${desc(items[i])}`);
    }
    if (scope.tagName !== 'FORM') continue;
    const fields = items.filter(isField);
    // tombol submit utama: yang eksplisit type="submit", kalau tidak ada → submit implisit terakhir
    const submit = items.find((el) => isSubmit(el) && el.getAttribute('type')) ?? items.filter(isSubmit).pop();
    const disabledSubmit = scope.querySelector('button[type="submit"]:disabled, input[type="submit"]:disabled, button:not([type]):disabled');
    if (fields.length && !submit)
      warn.push(disabledSubmit
        ? `${label}: tombol submit ${desc(disabledSubmit)} di-disable sebelum form diisi — biarkan aktif, tampilkan error saat submit (disable hanya saat diproses)`
        : `${label}: tidak ada tombol submit (Enter tidak bekerja)`);
    if (fields.length && submit) {
      const first = items.indexOf(fields[0]);
      const last = items.indexOf(fields[fields.length - 1]);
      const si = items.indexOf(submit);
      if (si < last) warn.push(`${label}: submit ada sebelum field terakhir dalam urutan Tab`);
      items.slice(first + 1, Math.max(si, last)).filter((el) => el !== submit && (el.tagName === 'A' || el.tagName === 'BUTTON'))
        .forEach((el) => warn.push(`${label}: ${desc(el)} menyela field → submit (pindahkan setelah submit atau tabindex="-1")`));
    }
    const implicit = [...scope.querySelectorAll('button:not([type])')].filter(shown);
    implicit.filter((el) => el !== submit).forEach((el) => warn.push(`${label}: ${desc(el)} tanpa type → ikut submit, beri type="button" bila bukan submit`));
    const textFields = fields.filter((el) => el.tagName !== 'TEXTAREA' && el.tagName !== 'SELECT');
    textFields.forEach((el, i) => {
      const hint = el.getAttribute('enterkeyhint');
      const lastOne = i === textFields.length - 1;
      if (!lastOne && hint !== 'next') warn.push(`${label}: ${desc(el)} enterkeyhint="${hint ?? ''}" (harusnya "next")`);
      if (lastOne && textFields.length > 1 && (!hint || hint === 'next'))
        warn.push(`${label}: ${desc(el)} field terakhir enterkeyhint="${hint ?? ''}" (harusnya go/done/send/search)`);
    });
  }
  return { urutan, peringatan: warn.length ? warn : ['tidak ada masalah urutan Tab/Enter'] };
})()

/* Rechner "Gegen den Weltrekord": rechnet nur im Browser, sendet und speichert nichts. Ohne JS bleibt die Beispieltabelle. */
(() => {
  'use strict';
  const box = document.querySelector('.rk-rechner');
  if (!box) return;
  const form = box.querySelector('form');
  const out = box.querySelector('.rk-rechner__ergebnis');
  const zahl = box.querySelector('.rk-rechner__zahl');
  const text = box.querySelector('.rk-rechner__text');
  const du = box.querySelector('.rk-rechner__du');
  const de = box.dataset.lang === 'de';
  const fmt = (x, n = 1) => x.toLocaleString(de ? 'de-DE' : 'en-GB', { minimumFractionDigits: n, maximumFractionDigits: n });
  const zeit = s => s < 60 ? fmt(s, 2) + ' s' : Math.floor(s / 60) + ':' + fmt(s % 60, 2).padStart(5, '0');
  const lesen = v => {
    const s = v.trim().replace(',', '.');
    if (/^\d+(\.\d+)?$/.test(s)) return Number(s);
    const m = s.match(/^(\d{1,2}):(\d{1,2}(?:\.\d+)?)$/);
    return m && Number(m[2]) < 60 ? Number(m[1]) * 60 + Number(m[2]) : NaN;
  };
  const rechnen = () => {
    const opt = form.rekord.selectedOptions[0];
    const dist = Number(opt.dataset.distance), rek = Number(opt.value), name = opt.dataset.name;
    const eigen = lesen(form.zeit.value);
    out.hidden = false;
    if (!Number.isFinite(eigen) || eigen <= 0 || eigen > 3600) {
      form.zeit.setAttribute('aria-invalid', 'true');
      zahl.textContent = de ? 'Zeit prüfen' : 'Check your time';
      text.textContent = de ? 'Gib Sekunden ein (13,8) oder Minuten:Sekunden (2:05,0).' : 'Enter seconds (13.8) or minutes:seconds (2:05.0).';
      du.style.left = '0%';
      return;
    }
    form.zeit.removeAttribute('aria-invalid');
    const pos = dist * rek / eigen;
    if (pos >= dist) {
      zahl.textContent = de ? 'Schneller als der Weltrekord?' : 'Faster than the world record?';
      text.textContent = de ? 'Dann miss das bitte nach. Am besten mit Video.' : 'Then please time that again. Ideally on video.';
      du.style.left = '100%';
      return;
    }
    zahl.textContent = (de ? 'Du bist bei ' : 'You are at ') + fmt(pos) + ' m';
    text.textContent = de
      ? `Wenn ${name} nach ${zeit(rek)} im Ziel ist, fehlen dir noch ${fmt(dist - pos)} m. Gleichmäßiges Tempo angenommen.`
      : `When ${name} finishes in ${zeit(rek)}, you still have ${fmt(dist - pos)} m to go. Constant pace assumed.`;
    du.style.left = (pos / dist * 100).toFixed(2) + '%';
  };
  form.hidden = false;
  form.addEventListener('submit', e => { e.preventDefault(); rechnen(); });
  form.rekord.addEventListener('change', rechnen);
  rechnen();
})();

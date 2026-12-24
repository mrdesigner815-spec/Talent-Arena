/* Talent Arena: animated background and opening splash. Our own design (no third-party art). */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const P = {
    star: 'M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z',
    hex: 'M20 3l15 8.5v17L20 37 5 28.5v-17z',
    moon: 'M26 4a16 16 0 1 0 10 26A13 13 0 1 1 26 4z',
    flower: 'M20 3a7 7 0 1 1 0 14a7 7 0 1 1 0-14zM20 23a7 7 0 1 1 0 14a7 7 0 1 1 0-14zM10 13a7 7 0 1 1 0 14a7 7 0 1 1 0-14zM30 13a7 7 0 1 1 0 14a7 7 0 1 1 0-14z',
    ring: 'M20 4a16 16 0 1 1 0 32 16 16 0 1 1 0-32zm0 7a9 9 0 1 0 0 18 9 9 0 1 0 0-18z',
    tri: 'M20 4l17 30H3z'
  };
  const KINDS = Object.keys(P);
  const COLS = ['#7b2ff7', '#00c2a8', '#ff9f1c', '#f107a3', '#3ecf6e', '#ffd23f'];
  const LETTERS = ['W', '?', '!', 'A', 'T', '★'];
  const svg = (k, c) => `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="${P[k]}" fill="${c}" fill-rule="evenodd"/></svg>`;

  // ---- background layer ----
  const bg = document.createElement('div');
  bg.className = 'fx-bg';
  bg.setAttribute('aria-hidden', 'true');
  let html = '<div class="fx-glow g1"></div><div class="fx-glow g2"></div><div class="fx-grid"></div>';
  const n = innerWidth < 700 ? 14 : 24;
  for (let i = 0; i < n; i++) {
    const size = 26 + Math.random() * 64;
    const left = Math.random() * 100;
    const dur = 18 + Math.random() * 22;
    const delay = -Math.random() * dur;
    const rot = (Math.random() < .5 ? -1 : 1) * (180 + Math.random() * 360);
    const op = .16 + Math.random() * .22;
    const c = COLS[i % COLS.length];
    const inner = i % 5 === 4
      ? `<b style="color:${c}">${LETTERS[i % LETTERS.length]}</b>`
      : svg(KINDS[i % KINDS.length], c);
    html += `<span class="fx-s" style="left:${left}%;width:${size}px;height:${size}px;font-size:${size * .9}px;opacity:${op};animation-duration:${dur}s;animation-delay:${delay}s;--rot:${rot}deg">${inner}</span>`;
  }
  bg.innerHTML = html;
  document.body.prepend(bg);
  document.body.classList.add('fx');

  // ---- opening splash (once per visit) ----
  const KEY = 'ta_splash_' + location.pathname;
  let seen = false;
  try { seen = !!sessionStorage.getItem(KEY); sessionStorage.setItem(KEY, '1'); } catch (e) { seen = true; }
  if (reduce || seen) return;
  const sp = document.createElement('div');
  sp.className = 'fx-splash';
  sp.setAttribute('role', 'presentation');
  let burst = '';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const d = 140 + Math.random() * 120;
    burst += `<span class="fx-b" style="--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;animation-delay:${.35 + i * .02}s">${svg(KINDS[i % 4], COLS[i % 4])}</span>`;
  }
  sp.innerHTML = `<div class="fx-sp-in">${burst}
    <div class="fx-logo"><img src="assets/emblem.svg" alt="" width="150" height="150"></div>
    <div class="fx-title">Talent <span>Arena</span></div><div class="fx-ar">ساحة المواهب</div>
    <div class="fx-tag">DISCOVER · THINK · SHINE</div>
    <div class="fx-tiles">${COLS.slice(0, 4).map((c, i) => `<i style="background:${c};animation-delay:${.9 + i * .08}s">${svg(KINDS[i], '#fff')}</i>`).join('')}</div>
  </div>`;
  document.body.appendChild(sp);
  const close = () => { if (!sp.isConnected) return; sp.classList.add('out'); setTimeout(() => sp.remove(), 500); };
  sp.addEventListener('click', close);
  setTimeout(close, 1800);
  addEventListener('keydown', close, { once: true });
})();

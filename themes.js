/* Talent Arena: question-screen themes. Our own scenes and names, drawn here in SVG and CSS. */
const THEMES = (() => {
  const SUB = '<svg viewBox="0 0 64 40" aria-hidden="true"><ellipse cx="30" cy="24" rx="24" ry="12" fill="#ffd23f"/><rect x="22" y="6" width="14" height="10" rx="4" fill="#ffd23f"/><rect x="28" y="0" width="3" height="8" fill="#e0a800"/><circle cx="20" cy="24" r="4" fill="#5ec8ff" stroke="#e0a800" stroke-width="2"/><circle cx="32" cy="24" r="4" fill="#5ec8ff" stroke="#e0a800" stroke-width="2"/><circle cx="44" cy="24" r="4" fill="#5ec8ff" stroke="#e0a800" stroke-width="2"/><path d="M54 24l8-7v14z" fill="#e0a800"/></svg>';
  const PYR = '<svg viewBox="0 0 40 32" aria-hidden="true"><path d="M20 2 38 30H2z" fill="#f2b84b"/><path d="M20 2 38 30H20z" fill="#d18f2a"/></svg>';
  const T = {
    treasure: { name: 'Treasure Island', icon: '🏝️', mover: '⛵', goal: '💰', fx: ['🪙', '💎', '🪙', '✨'] },
    sea: { name: 'Deep-Sea Dive', icon: '🌊', mover: SUB, goal: '🐚', fx: ['🫧', '🐟', '🫧', '🐠'] },
    desert: { name: 'Desert Pyramids', icon: '🏜️', mover: '🐪', goal: PYR, fx: ['✨', '☀️', '⭐', '✨'] },
    space: { name: 'Space Mission', icon: '🚀', mover: '🚀', goal: '🪐', fx: ['⭐', '✨', '🌟', '💫'] },
    jungle: { name: 'Jungle Quest', icon: '🌴', mover: '🐒', goal: '🏆', fx: ['🍃', '🌺', '🍃', '🦋'] }
  };
  const ORDER = ['treasure', 'sea', 'desert', 'space', 'jungle'];
  const LIST = [['mix', '🎲 Mix: a new world every question'], ...ORDER.map(k => [k, T[k].icon + ' ' + T[k].name])];
  const pick = (theme, qi) => T[theme] ? theme : ORDER[((qi | 0) % ORDER.length + ORDER.length) % ORDER.length];

  const rnd = (a, b) => a + Math.random() * (b - a);
  const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // full scenes (viewBox 1600x900, cropped to fill)
  function scene(k) {
    const wrap = inner => `<svg class="th-svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}</svg>`;
    if (k === 'treasure') return wrap(`<defs><linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3ec5ff"/><stop offset=".55" stop-color="#9be7ff"/><stop offset=".56" stop-color="#1aa7d8"/><stop offset="1" stop-color="#0b6fa8"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#tsky)"/><circle cx="1360" cy="140" r="70" fill="#ffe27a" class="th-pulse"/>
      <g class="th-cloud"><ellipse cx="300" cy="150" rx="110" ry="34" fill="#fff" opacity=".9"/><ellipse cx="360" cy="130" rx="70" ry="38" fill="#fff" opacity=".9"/></g>
      <g class="th-cloud slow"><ellipse cx="900" cy="100" rx="90" ry="28" fill="#fff" opacity=".8"/><ellipse cx="950" cy="84" rx="56" ry="30" fill="#fff" opacity=".8"/></g>
      <path d="M1000 560q180-90 380 0z" fill="#f5d48a"/><rect x="1176" y="380" width="16" height="170" rx="8" fill="#8a5a2b" transform="rotate(8 1184 465)"/>
      <g class="th-sway" style="transform-origin:1196px 384px"><path d="M1196 384q-90-20-150 40q70-60 150-40zM1196 384q90-30 160 30q-80-50-160-30zM1196 384q-30-80-110-100q90 10 110 100zM1196 384q40-80 130-90q-90 20-130 90z" fill="#2fb15a"/></g>
      <g transform="translate(1230 470)"><rect x="0" y="30" width="110" height="60" rx="8" fill="#a8622b"/><path d="M0 34q55-50 110 0z" fill="#c47a35" class="th-lid"/><rect x="48" y="40" width="14" height="18" rx="3" fill="#ffd23f"/></g>
      <g class="th-wave"><path d="M0 640q100-30 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0 200 0v260H0z" fill="#22b7e8" opacity=".55"/></g>
      <g class="th-wave rev"><path d="M-200 700q100-30 200 0t200 0 200 0 200 0 200 0 200 0 200 0 200 0 200 0 200 0v200H-200z" fill="#0d86c4" opacity=".7"/></g>
      <g class="th-boat" transform="translate(220 560)"><path d="M0 40h150l-24 30H24z" fill="#8a3b1f"/><rect x="72" y="-60" width="6" height="100" fill="#5a2a12"/><path d="M80-56 140 20H80z" fill="#fff"/><path d="M72-50 20 20h52z" fill="#ffe9c2"/><path d="M78-62h30l-8 8 8 8H78z" fill="#e94b3c"/></g>`);
    if (k === 'sea') return wrap(`<defs><linearGradient id="tsea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a8fc4"/><stop offset=".6" stop-color="#05487a"/><stop offset="1" stop-color="#021f3d"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#tsea)"/>
      ${many(6, i => `<path d="M${200 + i * 260} 0 l${80 + i * 10} 900 h-60z" fill="#fff" opacity=".05"/>`)}
      ${many(18, i => `<circle class="th-bubble" cx="${rnd(30, 1570) | 0}" cy="${rnd(700, 900) | 0}" r="${rnd(5, 16) | 0}" fill="none" stroke="#bff3ff" stroke-width="3" opacity=".6" style="animation-delay:-${rnd(0, 9).toFixed(1)}s;animation-duration:${rnd(6, 12).toFixed(1)}s"/>`)}
      <g class="th-fish"><path d="M0 0q40-26 80 0q-40 26-80 0zM80 0l26-18v36z" fill="#ff9f1c"/><circle cx="22" cy="-4" r="5" fill="#022"/></g>
      <g class="th-fish f2"><path d="M0 0q30-20 60 0q-30 20-60 0zM60 0l20-14v28z" fill="#ff5d9e"/><circle cx="16" cy="-3" r="4" fill="#022"/></g>
      <path d="M0 820q200-60 420-10t460 0 420-20 300 20v90H0z" fill="#e8c27a"/>
      ${many(7, i => `<path class="th-sway" style="transform-origin:${120 + i * 230}px 860px" d="M${120 + i * 230} 860q-30-80 10-150t-10-150" stroke="${i % 2 ? '#2fd17a' : '#1aa860'}" stroke-width="16" fill="none" stroke-linecap="round"/>`)}
      <g transform="translate(1320 790)"><path d="M0 40q40-80 80 0z" fill="#ff7aa8"/><path d="M20 40q20-40 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".5"/></g>`);
    if (k === 'desert') return wrap(`<defs><linearGradient id="tdes" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8a3d"/><stop offset=".5" stop-color="#ffc36b"/><stop offset="1" stop-color="#ffe0a0"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#tdes)"/><circle cx="800" cy="430" r="150" fill="#fff3b0" class="th-pulse"/>
      <path d="M380 640 640 260 900 640z" fill="#e8a443"/><path d="M640 260 900 640H640z" fill="#c9852c"/>
      <path d="M840 640 1020 380 1200 640z" fill="#e8a443"/><path d="M1020 380 1200 640h-180z" fill="#c9852c"/>
      <path d="M220 640 330 480 440 640z" fill="#e8a443"/><path d="M330 480 440 640H330z" fill="#c9852c"/>
      ${many(8, i => `<path d="M${400 + i * 30} ${640 - i * 46} h${520 - i * 60}" stroke="#b0721f" stroke-width="2" opacity=".35"/>`)}
      <path d="M0 640q300-70 620-10t580 0 400-30v300H0z" fill="#f2c26b"/><path d="M0 760q260-60 560 0t600-10 440 10v150H0z" fill="#e7ab52"/>
      <g class="th-camel" transform="translate(0 610)"><path d="M10 40q10-40 40-30q12-30 30 0q20-10 30 20l10 20H10z" fill="#9b5f2b"/><rect x="18" y="58" width="7" height="34" fill="#9b5f2b"/><rect x="38" y="58" width="7" height="34" fill="#9b5f2b"/><rect x="70" y="58" width="7" height="34" fill="#9b5f2b"/><rect x="92" y="58" width="7" height="34" fill="#9b5f2b"/><path d="M120 50q10-40 26-46l10 10-12 4q-8 20-14 40z" fill="#9b5f2b"/></g>
      ${many(10, i => `<circle class="th-sand" cx="${rnd(0, 1600) | 0}" cy="${rnd(600, 880) | 0}" r="3" fill="#fff6d8" style="animation-delay:-${rnd(0, 6).toFixed(1)}s"/>`)}`);
    if (k === 'space') return wrap(`<defs><radialGradient id="tsp" cx=".3" cy=".3" r="1"><stop offset="0" stop-color="#3b1d8f"/><stop offset=".6" stop-color="#140c45"/><stop offset="1" stop-color="#05031a"/></radialGradient></defs>
      <rect width="1600" height="900" fill="url(#tsp)"/>
      ${many(70, i => `<circle class="th-tw" cx="${rnd(0, 1600) | 0}" cy="${rnd(0, 900) | 0}" r="${rnd(1, 3.4).toFixed(1)}" fill="#fff" style="animation-delay:-${rnd(0, 4).toFixed(1)}s"/>`)}
      <g class="th-float"><circle cx="1320" cy="200" r="110" fill="#ff8a3d"/><ellipse cx="1320" cy="200" rx="190" ry="34" fill="none" stroke="#ffd23f" stroke-width="12" transform="rotate(-18 1320 200)"/><circle cx="1280" cy="170" r="18" fill="#ff6a2e" opacity=".6"/></g>
      <circle cx="220" cy="760" r="180" fill="#2f8fd8"/><path d="M120 700q60-40 100 10t90-20q10 60-40 90t-100 10z" fill="#3ecf6e"/>
      <circle cx="1050" cy="640" r="46" fill="#c9c3e6"/><circle cx="1036" cy="628" r="10" fill="#a59fc6"/><circle cx="1066" cy="656" r="7" fill="#a59fc6"/>
      <g class="th-shoot"><path d="M0 0 160 60" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>`);
    return wrap(`<defs><linearGradient id="tjg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f9d55"/><stop offset=".6" stop-color="#0e6b38"/><stop offset="1" stop-color="#073f22"/></linearGradient></defs>
      <rect width="1600" height="900" fill="url(#tjg)"/>
      ${many(5, i => `<path d="M${i * 380 - 60} 0 l40 900" stroke="#fff" stroke-width="60" opacity=".05"/>`)}
      ${many(9, i => `<path class="th-sway" style="transform-origin:${80 + i * 180}px 0" d="M${80 + i * 180} 0 q${i % 2 ? 30 : -30} ${160 + (i % 3) * 60} 0 ${300 + (i % 3) * 80}" stroke="#2c8a3e" stroke-width="8" fill="none"/>`)}
      ${many(14, i => `<ellipse cx="${(i * 123) % 1600}" cy="${820 + (i % 3) * 20}" rx="${120 + (i % 4) * 30}" ry="70" fill="${['#1aa860', '#2fd17a', '#118a4c'][i % 3]}"/>`)}
      ${many(8, i => `<path d="M${(i * 211) % 1600} 900 q-40-160 ${i % 2 ? 60 : -60}-260" stroke="#0b5c30" stroke-width="18" fill="none"/>`)}
      <g transform="translate(1250 600)"><circle r="16" fill="#ff5d73"/><circle cx="20" cy="6" r="14" fill="#ff8fa3"/><circle cx="-18" cy="8" r="12" fill="#ffd23f"/></g>
      ${many(6, i => `<text class="th-leaf" x="${rnd(0, 1550) | 0}" y="-40" font-size="${rnd(30, 52) | 0}" style="animation-delay:-${rnd(0, 10).toFixed(1)}s">🍃</text>`)}`);
  }

  function journey(k, qi, total) {
    const t = T[k], n = Math.max(1, total), pos = Math.max(0, Math.min(1, (qi + .5) / n));
    return `<div class="th-journey"><span class="th-name">${t.icon} ${t.name}</span><div class="th-track">${many(n, i => `<i class="${i < qi ? 'done' : i === qi ? 'cur' : ''}" style="left:${(i + .5) / n * 100}%"></i>`)}
      <span class="th-mover" style="left:${pos * 100}%">${t.mover}</span><span class="th-goal">${t.goal}</span></div></div>`;
  }

  // wrap stage html in a themed scene
  function stage(theme, qi, total, inner) {
    const k = pick(theme, qi);
    return `<div class="th-scene th-${k}">${scene(k)}</div>${journey(k, qi, total)}<div class="sg-inner">${inner}</div>`;
  }

  // particle burst in the theme's style (used on reveal)
  function burst(el, theme, qi, n = 26) {
    if (!el) return;
    const t = T[pick(theme, qi)], box = document.createElement('div');
    box.className = 'th-burst';
    box.innerHTML = many(n, i => `<span style="left:${rnd(2, 98).toFixed(1)}%;animation-delay:${rnd(0, .8).toFixed(2)}s;font-size:${rnd(24, 52) | 0}px;--dx:${rnd(-80, 80) | 0}px">${t.fx[i % t.fx.length]}</span>`);
    el.appendChild(box); setTimeout(() => box.remove(), 3200);
  }

  // student device: tint the page background with the current world
  function body(theme, qi) {
    const k = theme ? pick(theme, qi) : '';
    if (document.body.dataset.theme === k) return;
    document.body.dataset.theme = k;
    let m = document.querySelector('.th-mini');
    if (!k) { if (m) m.remove(); return; }
    if (!m) { m = document.createElement('div'); m.className = 'th-mini'; m.setAttribute('aria-hidden', 'true'); document.body.prepend(m); }
    m.innerHTML = scene(k);
  }

  return { T, ORDER, LIST, pick, stage, burst, body, name: k => T[k] ? T[k].name : 'Mix' };
})();

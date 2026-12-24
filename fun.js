/* Talent Arena: original avatars ("Arena Heroes"), answer shapes and synthesized sounds. All drawn/generated here. */
const FUN = (() => {
  // ---------- avatars: original hero characters ("Arena Heroes"), all drawn here ----------
  const BUD = [
    { n: 'Astronaut', k: 'astro', c: '#5b7cfa', s: '#f2c7a0' }, { n: 'Knight', k: 'knight', c: '#8a94ad', s: '#e0aa7e' },
    { n: 'Scientist', k: 'sci', c: '#2bb5a0', s: '#f6d2b0' }, { n: 'Explorer', k: 'explorer', c: '#c9a063', s: '#c98c5f' },
    { n: 'Pilot', k: 'pilot', c: '#8b5a3c', s: '#f2c7a0' }, { n: 'Ninja', k: 'ninja', c: '#3a3f5c', s: '#e0aa7e' },
    { n: 'Wizard', k: 'wizard', c: '#7b4fd6', s: '#f6d2b0' }, { n: 'Pirate', k: 'pirate', c: '#d94848', s: '#c98c5f' },
    { n: 'Firefighter', k: 'fire', c: '#e8562e', s: '#a8704a' }, { n: 'Super Hero', k: 'super', c: '#2f6be0', s: '#f2c7a0' },
    { n: 'Inventor', k: 'inventor', c: '#f08a24', s: '#e0aa7e' }, { n: 'Desert Ranger', k: 'ranger', c: '#e0a83a', s: '#c98c5f' },
    { n: 'Falconer', k: 'falcon', c: '#8a5a32', s: '#a8704a' }, { n: 'Diver', k: 'diver', c: '#1f9bb5', s: '#f6d2b0' },
    { n: 'Archer', k: 'archer', c: '#3f9a4a', s: '#e0aa7e' }, { n: 'Detective', k: 'detective', c: '#9a7b52', s: '#f2c7a0' }
  ];
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(Math.min(255, Math.max(0, r * f))); g = Math.round(Math.min(255, Math.max(0, g * f))); b = Math.round(Math.min(255, Math.max(0, b * f)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const INK = '#22203a', HAIR = '#2b1d16';
  // body / face parts
  const body = (c, extra = '') => `<path d="M12 100 Q14 80 34 75 L66 75 Q86 80 88 100Z" fill="${c}" stroke="${shade(c, .7)}" stroke-width="1.5"/>${extra}`;
  const neck = s => `<path d="M42 64 h16 v13 q-8 5 -16 0z" fill="${shade(s, .85)}"/>`;
  const ears = s => `<ellipse cx="28.5" cy="50" rx="4.5" ry="6" fill="${s}" stroke="${shade(s, .75)}" stroke-width="1.2"/><ellipse cx="71.5" cy="50" rx="4.5" ry="6" fill="${s}" stroke="${shade(s, .75)}" stroke-width="1.2"/>`;
  const headShape = s => `<path d="M29 46 Q29 24 50 24 Q71 24 71 46 Q71 66 50 70 Q29 66 29 46Z" fill="${s}" stroke="${shade(s, .75)}" stroke-width="1.4"/>`;
  const eye1 = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.3" ry="5" fill="#fff" stroke="${INK}" stroke-width="1"/><circle cx="${x + .6}" cy="${y + .8}" r="2.8" fill="#3b2a20"/><circle cx="${x + .6}" cy="${y + .8}" r="1.4" fill="${INK}"/><circle cx="${x + 1.6}" cy="${y - .6}" r="1" fill="#fff"/>`;
  const eyes2 = (y = 48) => eye1(41, y) + eye1(59, y);
  const brows = (y = 41, col = HAIR, tilt = 0) => `<path d="M36 ${y + tilt} q5 -3 10 0 M54 ${y} q5 -3 10 ${tilt}" stroke="${col}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const nose = s => `<path d="M50 50 q-2.5 5 0.5 6.5" stroke="${shade(s, .65)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const mouth = () => `<path d="M43 60 q7 6.5 14 0 q-7 2.5 -14 0z" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const cheeks = () => `<ellipse cx="35" cy="57" rx="4" ry="2.6" fill="#ff8a8a" opacity=".35"/><ellipse cx="65" cy="57" rx="4" ry="2.6" fill="#ff8a8a" opacity=".35"/>`;
  const shortHair = (col = HAIR) => `<path d="M28 47 Q26 22 50 21 Q74 22 72 47 Q69 36 62 33 Q55 37 46 33 Q36 35 28 47Z" fill="${col}"/>`;
  const spikyHair = (col = HAIR) => `<path d="M28 46 L27 30 L34 33 L36 22 L43 29 L50 18 L56 28 L64 21 L66 32 L73 30 L72 46 Q68 34 50 32 Q32 34 28 46Z" fill="${col}"/>`;
  const messyHair = (col = '#5a3b25') => `<path d="M27 46 Q22 30 32 26 Q30 16 42 20 Q48 12 56 19 Q68 15 68 26 Q78 30 73 46 Q70 34 60 32 Q50 36 40 32 Q31 35 27 46Z" fill="${col}"/>`;
  const face = (s, o = {}) => `${ears(s)}${headShape(s)}${o.hair || ''}${o.noEyes ? '' : eyes2()}${o.noBrows ? '' : brows()}${nose(s)}${o.mouth ?? mouth()}${cheeks()}`;
  function draw(a) {
    const c = a.c, s = a.s, d = shade(c, .72), l = shade(c, 1.22);
    switch (a.k) {
      case 'astro': return `${body('#eef1f7', `<rect x="40" y="82" width="20" height="12" rx="3" fill="${c}"/><circle cx="50" cy="88" r="3" fill="#ff5d5d"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<circle cx="50" cy="47" r="31" fill="#9fd4ff" opacity=".18" stroke="#eef1f7" stroke-width="6"/><circle cx="50" cy="47" r="31" fill="none" stroke="${c}" stroke-width="2"/><path d="M28 30 q8 -10 20 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;
      case 'knight': return `${body('#9aa3b8', `<path d="M34 75 L50 92 L66 75" fill="none" stroke="#6f7891" stroke-width="2"/><circle cx="50" cy="88" r="4" fill="#ffd34d"/>`)}${neck(s)}${face(s)}<path d="M26 50 Q24 18 50 17 Q76 18 74 50 L70 50 Q70 30 50 29 Q30 30 30 50Z" fill="#b8c0d2" stroke="#6f7891" stroke-width="1.5"/><path d="M50 17 Q48 6 58 3 Q55 10 60 16" fill="#e5484d"/><rect x="47" y="29" width="6" height="12" rx="2" fill="#8a94ad"/>`;
      case 'sci': return `${body('#ffffff', `<path d="M36 76 L50 96 L64 76" fill="${c}"/><path d="M34 75 L44 100 M66 75 L56 100" stroke="#d9dde8" stroke-width="2"/>`)}${neck(s)}${face(s, { hair: messyHair() })}<circle cx="41" cy="48" r="7.5" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="59" cy="48" r="7.5" fill="none" stroke="${INK}" stroke-width="2"/><path d="M48.5 48h3" stroke="${INK}" stroke-width="2"/>`;
      case 'explorer': return `${body('#c9a063', `<path d="M40 76 q10 8 20 0" fill="#e5484d"/><circle cx="38" cy="86" r="2" fill="#7a5a30"/><circle cx="62" cy="86" r="2" fill="#7a5a30"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<ellipse cx="50" cy="32" rx="30" ry="6" fill="#d8b47a" stroke="#9c7a45" stroke-width="1.5"/><path d="M32 31 Q33 14 50 14 Q67 14 68 31Z" fill="#e2c28d" stroke="#9c7a45" stroke-width="1.5"/><rect x="32" y="26" width="36" height="4" fill="#7a5a30"/>`;
      case 'pilot': return `${body('#8b5a3c', `<path d="M30 78 q20 10 40 0 l-4 -4 q-16 7 -32 0z" fill="#f1e3c8"/>`)}${neck(s)}${face(s)}<path d="M27 50 Q25 20 50 19 Q75 20 73 50 L69 52 Q70 32 50 31 Q30 32 31 52Z" fill="#7a4a2c"/><circle cx="40" cy="31" r="6" fill="#9fd4ff" stroke="#5a3a22" stroke-width="2.5"/><circle cx="60" cy="31" r="6" fill="#9fd4ff" stroke="#5a3a22" stroke-width="2.5"/><path d="M46 31h8" stroke="#5a3a22" stroke-width="2.5"/>`;
      case 'ninja': return `${body('#3a3f5c', `<path d="M34 78 L66 92" stroke="#e5484d" stroke-width="4"/>`)}${neck('#3a3f5c')}<path d="M28 48 Q26 20 50 20 Q74 20 72 48 Q72 70 50 72 Q28 70 28 48Z" fill="#3a3f5c"/><rect x="31" y="40" width="38" height="16" rx="7" fill="${s}"/>${eyes2(48)}${brows(42)}<path d="M70 36 l12 -6 l-3 8z" fill="#e5484d"/><rect x="28" y="36" width="44" height="4" fill="#e5484d"/>`;
      case 'wizard': return `${body('#7b4fd6', `<path d="M34 75 L50 100 L66 75" fill="#5a36a8"/><circle cx="50" cy="84" r="3" fill="#ffd34d"/>`)}${neck(s)}${face(s, { hair: shortHair('#4a3022') })}<path d="M24 36 L50 -2 L76 36Z" fill="#7b4fd6" stroke="#5a36a8" stroke-width="1.5"/><ellipse cx="50" cy="36" rx="30" ry="6" fill="#5a36a8"/><path d="M45 14 l2 4 4 1 -4 1 -2 4 -2 -4 -4 -1 4 -1z M58 24 l1.5 3 3 1 -3 1 -1.5 3 -1.5 -3 -3 -1 3 -1z" fill="#ffd34d"/>`;
      case 'pirate': return `${body('#f3f4f9', `<path d="M24 86h52M20 94h60" stroke="#d94848" stroke-width="5"/>`)}${neck(s)}${face(s, { noEyes: true })}${eye1(59, 48)}<ellipse cx="41" cy="48" rx="6" ry="5.5" fill="${INK}"/><path d="M30 38 L70 52" stroke="${INK}" stroke-width="1.8"/><path d="M27 42 Q26 20 50 20 Q74 20 73 42 Q60 34 27 42Z" fill="#d94848"/><path d="M71 38 q10 0 12 8 q-6 -2 -9 1z" fill="#d94848"/><circle cx="42" cy="28" r="2" fill="#fff"/><circle cx="56" cy="27" r="2" fill="#fff"/><circle cx="72" cy="54" r="2.5" fill="#ffd34d"/>`;
      case 'fire': return `${body('#d8b45a', `<path d="M14 90h72" stroke="#f5f065" stroke-width="5"/><path d="M14 90h72" stroke="#c9c9c9" stroke-width="1.5"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<path d="M22 40 Q22 16 50 15 Q78 16 78 40 Q84 42 84 45 L16 45 Q16 42 22 40Z" fill="#e8562e" stroke="#a33a1c" stroke-width="1.5"/><path d="M42 18 h16 v14 q-8 4 -16 0z" fill="#ffd34d" stroke="#a37a10" stroke-width="1.2"/><text x="50" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#a33a1c" font-family="sans-serif">1</text>`;
      case 'super': return `<path d="M18 72 Q8 100 4 100 L96 100 Q92 100 82 72Z" fill="#e5484d"/>${body('#2f6be0', `<path d="M50 80 l4 8 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1z" fill="#ffd34d"/>`)}${neck(s)}${face(s, { hair: spikyHair() })}<path d="M30 44 Q50 38 70 44 L70 52 Q60 55 54 51 Q50 49 46 51 Q40 55 30 52Z" fill="#e5484d"/>${eyes2(48)}`;
      case 'inventor': return `${body('#f08a24', `<rect x="38" y="78" width="24" height="18" rx="3" fill="#ffb15a"/><rect x="36" y="76" width="4" height="24" fill="#c46a14"/><rect x="60" y="76" width="4" height="24" fill="#c46a14"/>`)}${neck(s)}${face(s, { hair: spikyHair('#3a2a1e') })}<rect x="28" y="28" width="44" height="5" fill="#5a4a3a"/><circle cx="40" cy="30" r="7" fill="#7fe0d6" stroke="#5a4a3a" stroke-width="2.5"/><circle cx="60" cy="30" r="7" fill="#7fe0d6" stroke="#5a4a3a" stroke-width="2.5"/>`;
      case 'ranger': return `${body('#f6f3ec', `<path d="M50 75 v25" stroke="#d6cfbf" stroke-width="2"/><circle cx="50" cy="82" r="1.5" fill="#bdb4a0"/><circle cx="50" cy="90" r="1.5" fill="#bdb4a0"/>`)}${neck(s)}<path d="M24 50 Q18 76 22 92 L32 80 Q30 64 30 50Z M76 50 Q82 76 78 92 L68 80 Q70 64 70 50Z" fill="#fff" stroke="#e1a1a1" stroke-width="1"/>${face(s, { noBrows: true })}${brows(41)}<path d="M25 52 Q22 18 50 17 Q78 18 75 52 Q72 32 50 30 Q28 32 25 52Z" fill="#fff" stroke="#d9b3b3" stroke-width="1"/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${30 + i * 7} 22 l3 3 -3 3 -3 -3z" fill="#d94848" opacity=".85"/>`).join('')}<path d="M25 30 Q50 22 75 30" stroke="${INK}" stroke-width="4" fill="none"/><path d="M26 35 Q50 27 74 35" stroke="${INK}" stroke-width="4" fill="none"/>`;
      case 'falcon': return `${body('#8a5a32', `<path d="M40 75 L50 100 L60 75" fill="#f6f3ec"/><path d="M40 75 L44 100 M60 75 L56 100" stroke="#e6c35a" stroke-width="2"/>`)}${neck(s)}<path d="M24 50 Q18 74 24 88 L32 78 Q30 64 30 50Z M76 50 Q82 74 76 88 L68 78 Q70 64 70 50Z" fill="#fff"/>${face(s)}<path d="M25 52 Q22 18 50 17 Q78 18 75 52 Q72 32 50 30 Q28 32 25 52Z" fill="#fff" stroke="#d9dde8" stroke-width="1"/><path d="M25 30 Q50 22 75 30" stroke="${INK}" stroke-width="4" fill="none"/><path d="M26 35 Q50 27 74 35" stroke="${INK}" stroke-width="4" fill="none"/><g transform="translate(72 64)"><path d="M-4 16 Q-8 2 2 -2 Q12 -2 12 10 Q10 18 -4 16Z" fill="#9c7b55"/><circle cx="6" cy="-2" r="6" fill="#b8956a"/><circle cx="8" cy="-3" r="1.6" fill="${INK}"/><path d="M11 -1 l4 2 -4 1z" fill="#e6b84a"/><path d="M-2 8 q6 -2 10 4" stroke="#6e5236" stroke-width="1.5" fill="none"/></g>`;
      case 'diver': return `${body('#1f2a3a', `<path d="M34 76 L50 96 L66 76" fill="none" stroke="${c}" stroke-width="4"/>`)}${neck('#1f2a3a')}<path d="M28 48 Q26 20 50 20 Q74 20 72 48 Q72 70 50 72 Q28 70 28 48Z" fill="#1f2a3a"/>${ears('#1f2a3a')}<path d="M32 46 Q32 32 50 32 Q68 32 68 46 L68 62 Q50 66 32 62Z" fill="${s}"/><rect x="32" y="38" width="36" height="18" rx="8" fill="#9fe6ff" opacity=".55" stroke="${c}" stroke-width="3.5"/>${eyes2(47)}${nose(s)}<path d="M44 62 q6 3 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M72 46 V22 q0 -4 4 -4 h4" stroke="#ffd34d" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      case 'archer': return `${body('#3f9a4a', `<path d="M30 76 L72 100" stroke="#7a5a30" stroke-width="4"/><path d="M68 70 l10 -16" stroke="#7a5a30" stroke-width="3"/><path d="M75 52 l4 -6 2 7z" fill="#e5484d"/>`)}${neck(s)}<path d="M22 58 Q18 14 50 12 Q82 14 78 58 L72 76 L28 76Z" fill="#2f7a38"/>${face(s, { hair: shortHair('#7a4a2c') })}<path d="M28 46 Q28 22 50 21 Q72 22 72 46 Q66 26 50 26 Q34 26 28 46Z" fill="#2f7a38"/>`;
      case 'detective': return `${body('#9a7b52', `<path d="M34 75 L44 92 L50 80 L56 92 L66 75" fill="#7d6240"/><path d="M50 80 v20" stroke="#5e4a30" stroke-width="1.5"/>`)}${neck(s)}${face(s, { hair: shortHair('#6b4a2e') })}<path d="M28 36 Q30 16 50 16 Q70 16 72 36Z" fill="#a08a64"/><path d="M28 36 h44" stroke="#6e5a3c" stroke-width="3"/><path d="M34 22 h32 M30 29 h40" stroke="#7d6a48" stroke-width="1.2" opacity=".7"/><path d="M42 16 V36 M58 16 V36" stroke="#7d6a48" stroke-width="1.2" opacity=".7"/><circle cx="80" cy="74" r="8" fill="#cfefff" opacity=".7" stroke="#5e4a30" stroke-width="3"/><path d="M74 80 l-8 10" stroke="#5e4a30" stroke-width="4" stroke-linecap="round"/>`;
    }
    return body(c) + neck(s) + face(s, { hair: shortHair() });
  }
  function avatar(i, size = 64) {
    const a = BUD[((i | 0) % BUD.length + BUD.length) % BUD.length];
    return `<svg class="bud" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs><clipPath id="hc${i}"><circle cx="50" cy="52" r="48"/></clipPath></defs><circle cx="50" cy="52" r="48" fill="${shade(a.c, 1.35)}" opacity=".55"/><g clip-path="url(#hc${i})">${draw(a)}</g></svg>`;
  }
  const avatarName = i => BUD[((i | 0) % BUD.length + BUD.length) % BUD.length].n;

  // ---------- answer shapes (our own set) ----------
  const COLORS = ['#7c4dff', '#00a6a6', '#ff8a00', '#e8457c'];
  const SHAPES = [
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#fff"/></svg>',
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l15 8.5v17L20 37 5 28.5v-17z" fill="#fff"/></svg>',
    '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M26 4a16 16 0 1 0 10 26A13 13 0 1 1 26 4z" fill="#fff"/></svg>',
    '<svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#fff"><circle cx="20" cy="10" r="7"/><circle cx="20" cy="30" r="7"/><circle cx="10" cy="20" r="7"/><circle cx="30" cy="20" r="7"/></g><circle cx="20" cy="20" r="4" fill="rgba(0,0,0,.18)"/></svg>'
  ];
  const TF = [
    { c: '#00a6a6', s: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M9 21l7 7 15-16" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' },
    { c: '#e8457c', s: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M11 11l18 18M29 11 11 29" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>' }
  ];
  function tile(q, i) {
    if (q.t === 'tf') return { color: TF[i].c, shape: TF[i].s };
    return { color: COLORS[i % 4], shape: SHAPES[i % 4] };
  }
  const TYPE_AR = { mcq: 'Choose the answer', tf: 'True or False?', type: 'Type the answer', order: 'Put in order' };

  // ---------- sound (synthesized, original) ----------
  let ctx = null, muted = localStorage.getItem('ta_mute') === '1', musicT = null, musicKind = null, master = null;
  function ac() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C(); master = ctx.createGain(); master.gain.value = .5; master.connect(ctx.destination); }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function note(f, t0, dur, type = 'triangle', vol = .18) {
    const c = ac(); if (!c || muted) return;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(vol, t0 + .01); g.gain.exponentialRampToValueAtTime(.0008, t0 + dur);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + dur + .05);
  }
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  function sfx(name) {
    const c = ac(); if (!c || muted) return; const t = c.currentTime;
    const seq = {
      tick: [[84, 0, .06, 'square', .05]],
      go: [[67, 0, .12], [72, .1, .12], [79, .2, .25]],
      ok: [[76, 0, .12, 'sine', .22], [83, .1, .3, 'sine', .22]],
      bad: [[50, 0, .25, 'sawtooth', .08], [46, .18, .35, 'sawtooth', .08]],
      gong: [[45, 0, 1.2, 'sine', .3], [57, 0, .8, 'triangle', .1]],
      pop: [[79, 0, .08, 'sine', .15], [86, .05, .1, 'sine', .12]],
      send: [[72, 0, .08, 'sine', .14], [76, .06, .12, 'sine', .14]],
      win: [[60, 0, .18], [64, .16, .18], [67, .32, .18], [72, .48, .5], [67, .7, .15], [72, .82, .7]],
      drum: [[38, 0, .09, 'square', .07], [38, .1, .09, 'square', .07], [38, .2, .09, 'square', .07], [38, .3, .09, 'square', .07], [38, .4, .09, 'square', .07], [38, .5, .09, 'square', .07], [38, .6, .09, 'square', .08], [38, .7, .09, 'square', .09], [38, .8, .09, 'square', .1], [38, .9, .09, 'square', .11], [43, 1.0, .5, 'sawtooth', .12]],
      boom: [[36, 0, .5, 'sine', .3], [48, 0, .25, 'triangle', .12]],
      fanfare: [[67, 0, .15], [67, .15, .15], [67, .3, .15], [72, .45, .6], [76, .45, .6, 'sine', .1], [79, .45, .6, 'sine', .1], [74, 1.1, .15], [76, 1.25, .15], [79, 1.4, .9], [84, 1.4, .9, 'sine', .1]]
    }[name] || [];
    seq.forEach(([m, d, du, ty, v]) => note(hz(m), t + d, du, ty || 'triangle', v || .18));
  }
  // two original loops: calm lobby arpeggio, faster pulse while a question is open
  const LOOPS = {
    lobby: { step: .26, bass: [48, 48, 55, 55, 53, 53, 50, 50], mel: [72, 76, 79, 76, 74, 77, 81, 77, 72, 76, 79, 84, 81, 77, 74, 77] },
    think: { step: .18, bass: [45, 45, 45, 45, 41, 41, 43, 43], mel: [69, 0, 72, 0, 76, 0, 72, 0, 65, 0, 69, 0, 67, 0, 71, 0] }
  };
  let want = null;
  function music(kind) {
    want = kind || null;
    if (musicKind === kind && musicT) return; stopMusic(); if (!kind || muted) return; musicKind = kind;
    const c = ac(); if (!c) return; const L = LOOPS[kind]; let i = 0, next = c.currentTime + .05;
    musicT = setInterval(() => {
      while (next < c.currentTime + .3) {
        const m = L.mel[i % L.mel.length]; if (m) note(hz(m), next, L.step * .9, 'triangle', .06);
        if (i % 2 === 0) note(hz(L.bass[(i / 2) % L.bass.length]), next, L.step * 1.8, 'sine', .09);
        i++; next += L.step;
      }
    }, 80);
  }
  function stopMusic() { clearInterval(musicT); musicT = null; musicKind = null; }
  function setMuted(v) { muted = v; localStorage.setItem('ta_mute', v ? '1' : '0'); const k = want; stopMusic(); if (!v && k) music(k); }
  const isMuted = () => muted;

  return { BUD, avatar, avatarName, tile, TYPE_AR, sfx, music, stopMusic, setMuted, isMuted, unlock: ac, COLORS };
})();

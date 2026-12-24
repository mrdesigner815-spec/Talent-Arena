/* Talent Arena: original avatars ("Arena Buddies"), answer shapes and synthesized sounds. All drawn/generated here. */
const FUN = (() => {
  // ---------- avatars ----------
  const BUD = [
    { n: 'Star',   c: '#7c4dff', b: 'round',  top: 'antenna', eye: 'big',   m: 'smile' },
    { n: 'Lynx',   c: '#ff8a00', b: 'round',  top: 'cat',     eye: 'dots',  m: 'grin' },
    { n: 'Cloud',  c: '#5ec8f2', b: 'blob',   top: 'none',    eye: 'happy', m: 'smile' },
    { n: 'Moon',   c: '#ffd23f', b: 'drop',   top: 'crown',   eye: 'big',   m: 'open' },
    { n: 'Falcon',   c: '#a0663a', b: 'round',  top: 'feather', eye: 'sharp', m: 'beak' },
    { n: 'Palm',  c: '#3cb44b', b: 'square', top: 'leaf',    eye: 'dots',  m: 'smile' },
    { n: 'Gazelle',   c: '#f7b2c4', b: 'round',  top: 'horns',   eye: 'lash',  m: 'smile' },
    { n: 'Bolt',   c: '#2f6fe0', b: 'square', top: 'bolt',    eye: 'big',   m: 'grin' },
    { n: 'Ember',  c: '#e8457c', b: 'drop',   top: 'flame',   eye: 'wink',  m: 'open' },
    { n: 'Dune',  c: '#e3b26b', b: 'blob',   top: 'bear',    eye: 'dots',  m: 'smile' },
    { n: 'Wave',  c: '#00a6a6', b: 'blob',   top: 'antenna', eye: 'happy', m: 'grin' },
    { n: 'Shemagh',  c: '#f2d0a9', b: 'round',  top: 'shemagh', eye: 'dots',  m: 'smile' },
    { n: 'Robo',  c: '#8b95a7', b: 'square', top: 'bolt',    eye: 'visor', m: 'line' },
    { n: 'Rose',   c: '#c04ad6', b: 'round',  top: 'flower',  eye: 'lash',  m: 'smile' },
    { n: 'Olive', c: '#7a9a2e', b: 'drop',   top: 'leaf',    eye: 'wink',  m: 'grin' },
    { n: 'Snow',   c: '#dfe9f5', b: 'blob',   top: 'cat',     eye: 'big',   m: 'open' }
  ];
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(Math.min(255, Math.max(0, r * f))); g = Math.round(Math.min(255, Math.max(0, g * f))); b = Math.round(Math.min(255, Math.max(0, b * f)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function avatar(i, size = 64) {
    const a = BUD[((i | 0) % BUD.length + BUD.length) % BUD.length], c = a.c, d = shade(c, .78), l = shade(c, 1.15);
    let body = '', top = '', eyes = '', mouth = '';
    if (a.b === 'round') body = `<circle cx="50" cy="56" r="34" fill="${c}"/><ellipse cx="50" cy="66" rx="20" ry="14" fill="${l}" opacity=".55"/>`;
    if (a.b === 'square') body = `<rect x="17" y="24" width="66" height="64" rx="20" fill="${c}"/><rect x="30" y="58" width="40" height="22" rx="10" fill="${l}" opacity=".55"/>`;
    if (a.b === 'blob') body = `<path d="M50 20c20 0 36 14 35 36 0 20-12 34-35 34S14 78 15 56c0-22 15-36 35-36z" fill="${c}"/><ellipse cx="50" cy="68" rx="18" ry="11" fill="${l}" opacity=".55"/>`;
    if (a.b === 'drop') body = `<path d="M50 16c14 18 34 30 34 48 0 16-15 26-34 26S16 80 16 64c0-18 20-30 34-48z" fill="${c}"/><ellipse cx="50" cy="70" rx="17" ry="11" fill="${l}" opacity=".55"/>`;
    const T = {
      none: '', antenna: `<line x1="50" y1="24" x2="50" y2="8" stroke="${d}" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="8" r="6" fill="#ffd23f"/>`,
      cat: `<path d="M22 34 26 10 42 26z M78 34 74 10 58 26z" fill="${d}"/>`,
      bear: `<circle cx="24" cy="28" r="10" fill="${d}"/><circle cx="76" cy="28" r="10" fill="${d}"/>`,
      crown: `<path d="M30 26 34 8 43 20 50 6 57 20 66 8 70 26z" fill="#f4c430" stroke="#c99a2e" stroke-width="2"/>`,
      feather: `<path d="M50 24c-4-12 2-20 10-22-2 8 0 14-4 22z" fill="${d}"/><path d="M44 24c-6-8-4-16 2-20 0 8 2 12 2 20z" fill="${shade(c, .6)}"/>`,
      leaf: `<path d="M50 24c0-10 4-16 14-18-1 10-6 16-14 18z" fill="#3cb44b"/><path d="M50 24c0-8-4-12-12-14 1 8 5 12 12 14z" fill="#6bd26b"/>`,
      horns: `<path d="M32 28c-6-8-6-16 0-20 0 8 4 12 6 16z M68 28c6-8 6-16 0-20 0 8-4 12-6 16z" fill="#c99a2e"/>`,
      bolt: `<path d="M54 2 40 22h10l-6 14 16-22H50z" fill="#ffd23f" stroke="#c99a2e" stroke-width="1.5"/>`,
      flame: `<path d="M50 4c8 10 14 14 10 24-2 4-6 4-10 4s-8 0-10-4c-4-10 4-12 10-24z" fill="#ff8a00"/><path d="M50 14c4 6 6 8 4 14-1 2-3 2-4 2s-3 0-4-2c-2-6 2-8 4-14z" fill="#ffd23f"/>`,
      flower: `<g transform="translate(66 22)"><circle r="5" cy="-6" fill="#ffd23f"/><circle r="5" cy="6" fill="#ffd23f"/><circle r="5" cx="-6" fill="#ffd23f"/><circle r="5" cx="6" fill="#ffd23f"/><circle r="4" fill="#e8457c"/></g>`,
      shemagh: `<defs><pattern id="sh${i}" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#fff"/><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="#d23a3a"/></pattern></defs><path d="M14 52c0-24 16-38 36-38s36 14 36 38l-8 2c-2-18-12-28-28-28S24 36 22 54z" fill="url(#sh${i})" stroke="#b02a2a" stroke-width="1.5"/><path d="M18 40c10-6 54-6 64 0" stroke="#111" stroke-width="4" fill="none"/>`
    };
    top = T[a.top] || '';
    const E = {
      dots: `<circle cx="38" cy="52" r="4.5" fill="#1b2140"/><circle cx="62" cy="52" r="4.5" fill="#1b2140"/>`,
      big: `<circle cx="38" cy="50" r="9" fill="#fff"/><circle cx="62" cy="50" r="9" fill="#fff"/><circle cx="40" cy="52" r="5" fill="#1b2140"/><circle cx="64" cy="52" r="5" fill="#1b2140"/><circle cx="42" cy="50" r="1.8" fill="#fff"/><circle cx="66" cy="50" r="1.8" fill="#fff"/>`,
      happy: `<path d="M31 53q7-8 14 0M55 53q7-8 14 0" stroke="#1b2140" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      wink: `<circle cx="38" cy="52" r="4.5" fill="#1b2140"/><path d="M55 53q7-6 14 0" stroke="#1b2140" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      sharp: `<path d="M30 48l14 4-14 4zM70 48l-14 4 14 4z" fill="#1b2140"/>`,
      lash: `<circle cx="38" cy="52" r="5" fill="#1b2140"/><circle cx="62" cy="52" r="5" fill="#1b2140"/><path d="M32 45l3 3M62 44v3M68 45l-3 3M38 44v3" stroke="#1b2140" stroke-width="2" stroke-linecap="round"/>`,
      visor: `<rect x="28" y="44" width="44" height="14" rx="7" fill="#1b2140"/><rect x="34" y="48" width="12" height="5" rx="2.5" fill="#5ef2e0"/><rect x="54" y="48" width="12" height="5" rx="2.5" fill="#5ef2e0"/>`
    };
    eyes = E[a.eye] || E.dots;
    const M = {
      smile: `<path d="M40 66q10 9 20 0" stroke="#1b2140" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
      grin: `<path d="M38 64h24q-2 12-12 12t-12-12z" fill="#1b2140"/><path d="M42 70q8 5 16 0" fill="#ff7a8a"/>`,
      open: `<ellipse cx="50" cy="68" rx="6" ry="7" fill="#1b2140"/>`,
      beak: `<path d="M42 62h16l-8 10z" fill="#f4c430" stroke="#c99a2e" stroke-width="1.5"/>`,
      line: `<rect x="40" y="66" width="20" height="4" rx="2" fill="#1b2140"/>`
    };
    mouth = M[a.m] || M.smile;
    const cheeks = a.eye === 'visor' ? '' : `<circle cx="29" cy="62" r="5" fill="#ff7a8a" opacity=".45"/><circle cx="71" cy="62" r="5" fill="#ff7a8a" opacity=".45"/>`;
    return `<svg class="bud" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><ellipse cx="50" cy="94" rx="26" ry="4" fill="#000" opacity=".12"/>${body}${a.top === 'shemagh' ? '' : top}${eyes}${cheeks}${mouth}${a.top === 'shemagh' ? top : ''}</svg>`;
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
      win: [[60, 0, .18], [64, .16, .18], [67, .32, .18], [72, .48, .5], [67, .7, .15], [72, .82, .7]]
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

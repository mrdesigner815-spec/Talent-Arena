/* Talent Arena: original avatars ("Arena Buddies"), answer shapes and synthesized sounds. All drawn/generated here. */
const FUN = (() => {
  // ---------- avatars: original cartoon animals drawn here ----------
  const BUD = [
    { n: 'Cat', k: 'cat', c: '#ffa24c' }, { n: 'Panda', k: 'panda', c: '#ffffff' }, { n: 'Lion', k: 'lion', c: '#ffc94d' }, { n: 'Penguin', k: 'penguin', c: '#33407a' },
    { n: 'Fox', k: 'fox', c: '#ff7433' }, { n: 'Owl', k: 'owl', c: '#a47861' }, { n: 'Dino', k: 'dino', c: '#4fd383' }, { n: 'Bunny', k: 'bunny', c: '#f3f4f9' },
    { n: 'Bear', k: 'bear', c: '#b07546' }, { n: 'Frog', k: 'frog', c: '#86dd5c' }, { n: 'Koala', k: 'koala', c: '#a3aec0' }, { n: 'Monkey', k: 'monkey', c: '#9b6442' },
    { n: 'Unicorn', k: 'unicorn', c: '#fbe3ff' }, { n: 'Octopus', k: 'octo', c: '#ff6fae' }, { n: 'Robot', k: 'robot', c: '#a7b4cc' }, { n: 'Alien', k: 'alien', c: '#8ef0c8' }
  ];
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(Math.min(255, Math.max(0, r * f))); g = Math.round(Math.min(255, Math.max(0, g * f))); b = Math.round(Math.min(255, Math.max(0, b * f)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const INK = '#22203a';
  const eye = (x, y, r = 8.5) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.12}" fill="#fff"/><circle cx="${x + 1}" cy="${y + 1.5}" r="${r * .6}" fill="${INK}"/><circle cx="${x + 3}" cy="${y - 1.5}" r="${r * .22}" fill="#fff"/>`;
  const eyes = (y = 52, gap = 13, r) => eye(50 - gap, y, r) + eye(50 + gap, y, r);
  const cheeks = (y = 64) => `<ellipse cx="27" cy="${y}" rx="6" ry="4" fill="#ff7d9c" opacity=".5"/><ellipse cx="73" cy="${y}" rx="6" ry="4" fill="#ff7d9c" opacity=".5"/>`;
  const smile = (y = 70, w = 7) => `<path d="M${50 - w} ${y}q${w} ${w * .9} ${w * 2} 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const head = (c, r = 32, cy = 56) => `<circle cx="50" cy="${cy}" r="${r}" fill="${c}"/><ellipse cx="40" cy="${cy - r * .5}" rx="${r * .35}" ry="${r * .18}" fill="#fff" opacity=".22" transform="rotate(-20 40 ${cy - r * .5})"/>`;
  function face(a) {
    const c = a.c, d = shade(c, .75), l = shade(c, 1.18);
    switch (a.k) {
      case 'cat': return `<path d="M22 40 20 12 44 28z M78 40 80 12 56 28z" fill="${c}"/><path d="M25 34 24 19 37 28z M75 34 76 19 63 28z" fill="#ffb3c4"/>${head(c)}${eyes()}${cheeks()}<path d="M47 62h6l-3 3z" fill="#ff6f91"/><path d="M50 65q-4 5-8 2M50 65q4 5 8 2" stroke="${INK}" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M14 60l14 2M14 68l14-2M86 60l-14 2M86 68l-14-2" stroke="${d}" stroke-width="2" stroke-linecap="round"/>`;
      case 'panda': return `<circle cx="24" cy="30" r="11" fill="${INK}"/><circle cx="76" cy="30" r="11" fill="${INK}"/>${head('#fff')}<circle cx="50" cy="56" r="32" fill="none" stroke="#e4e7f0" stroke-width="2"/><ellipse cx="36" cy="53" rx="10" ry="12" fill="${INK}" transform="rotate(20 36 53)"/><ellipse cx="64" cy="53" rx="10" ry="12" fill="${INK}" transform="rotate(-20 64 53)"/>${eye(37, 52, 6)}${eye(63, 52, 6)}${cheeks(66)}<ellipse cx="50" cy="64" rx="5" ry="3.5" fill="${INK}"/>${smile(70, 5)}`;
      case 'lion': return `${[...Array(12)].map((_, i) => { const t = i / 12 * Math.PI * 2; return `<circle cx="${50 + Math.cos(t) * 33}" cy="${56 + Math.sin(t) * 33}" r="13" fill="#e8861a"/>`; }).join('')}<circle cx="27" cy="34" r="8" fill="${c}"/><circle cx="73" cy="34" r="8" fill="${c}"/>${head(c, 30)}${eyes(52, 12, 7.5)}<ellipse cx="50" cy="67" rx="13" ry="9" fill="#fff4d6"/><path d="M45 61h10l-5 5z" fill="#7a4520"/>${smile(70, 5)}${cheeks(64)}`;
      case 'penguin': return `${head(c, 33)}<path d="M50 34c10-10 26-4 26 14 0 16-12 28-26 28S24 64 24 48c0-18 16-24 26-14z" fill="#fff"/>${eyes(50, 11, 7.5)}<path d="M43 60h14l-7 8z" fill="#ffa21f"/>${cheeks(64)}`;
      case 'fox': return `<path d="M20 44 18 12 44 30z M80 44 82 12 56 30z" fill="${c}"/><path d="M19 22 18 12 27 18z M81 22 82 12 73 18z" fill="${INK}"/>${head(c)}<path d="M18 58q16 4 32 26q16-22 32-26q-4 30-32 30t-32-30z" fill="#fff"/>${eyes(50)}<ellipse cx="50" cy="66" rx="5" ry="3.5" fill="${INK}"/>${smile(72, 5)}`;
      case 'owl': return `<path d="M22 36 18 14 38 28z M78 36 82 14 62 28z" fill="${d}"/>${head(c, 33)}<ellipse cx="50" cy="74" rx="18" ry="12" fill="${l}"/><circle cx="36" cy="50" r="13" fill="#ffe08a"/><circle cx="64" cy="50" r="13" fill="#ffe08a"/>${eye(36, 50, 8)}${eye(64, 50, 8)}<path d="M45 60h10l-5 9z" fill="#ff9f1c"/>`;
      case 'dino': return `${[0, 1, 2, 3].map(i => `<path d="M${30 + i * 13} ${30 - (i === 1 || i === 2 ? 6 : 0)} l7 -14 7 14z" fill="#2fa860"/>`).join('')}${head(c)}<ellipse cx="50" cy="70" rx="22" ry="13" fill="${l}"/>${eyes(48, 13)}<circle cx="44" cy="67" r="2" fill="${INK}"/><circle cx="56" cy="67" r="2" fill="${INK}"/>${smile(74, 8)}${cheeks(62)}`;
      case 'bunny': return `<ellipse cx="36" cy="18" rx="8" ry="20" fill="${c}"/><ellipse cx="64" cy="18" rx="8" ry="20" fill="${c}"/><ellipse cx="36" cy="18" rx="4" ry="14" fill="#ffc2d4"/><ellipse cx="64" cy="18" rx="4" ry="14" fill="#ffc2d4"/>${head(c)}<circle cx="50" cy="56" r="32" fill="none" stroke="#e1e3ee" stroke-width="2"/>${eyes()}${cheeks()}<path d="M46 62h8l-4 4z" fill="#ff8fb1"/><rect x="45" y="69" width="10" height="8" rx="2" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M50 69v8" stroke="${INK}" stroke-width="1.2"/>`;
      case 'bear': return `<circle cx="24" cy="30" r="11" fill="${c}"/><circle cx="76" cy="30" r="11" fill="${c}"/><circle cx="24" cy="30" r="6" fill="${l}"/><circle cx="76" cy="30" r="6" fill="${l}"/>${head(c)}<ellipse cx="50" cy="68" rx="14" ry="10" fill="#f1d3b0"/>${eyes(50)}<ellipse cx="50" cy="64" rx="5" ry="3.5" fill="${INK}"/>${smile(70, 5)}${cheeks(62)}`;
      case 'frog': return `<circle cx="32" cy="32" r="14" fill="${c}"/><circle cx="68" cy="32" r="14" fill="${c}"/>${head(c, 31, 60)}${eye(32, 31, 9)}${eye(68, 31, 9)}<path d="M28 66q22 18 44 0" stroke="${INK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>${cheeks(66)}`;
      case 'koala': return `<circle cx="20" cy="38" r="15" fill="${c}"/><circle cx="80" cy="38" r="15" fill="${c}"/><circle cx="20" cy="38" r="9" fill="#f1f3f8"/><circle cx="80" cy="38" r="9" fill="#f1f3f8"/>${head(c)}${eyes(50, 14, 7)}<ellipse cx="50" cy="64" rx="8" ry="10" fill="#3a3550"/>${smile(76, 4)}${cheeks(66)}`;
      case 'monkey': return `<circle cx="18" cy="56" r="11" fill="${c}"/><circle cx="82" cy="56" r="11" fill="${c}"/><circle cx="18" cy="56" r="6" fill="#f2c9a0"/><circle cx="82" cy="56" r="6" fill="#f2c9a0"/>${head(c)}<path d="M50 40c10-8 24-2 22 12 6 4 6 22-22 26-28-4-28-22-22-26-2-14 12-20 22-12z" fill="#f2c9a0"/>${eyes(52, 11, 7.5)}<circle cx="47" cy="64" r="1.8" fill="${INK}"/><circle cx="53" cy="64" r="1.8" fill="${INK}"/>${smile(70, 7)}`;
      case 'unicorn': return `<path d="M50 4l7 26H43z" fill="#ffd34d" stroke="#e0a800" stroke-width="1.5"/><path d="M46 12l8 3M45 18l10 3M44 24l12 3" stroke="#e0a800" stroke-width="1.5"/><path d="M26 34 24 16 40 28z M74 34 76 16 60 28z" fill="${c}"/>${head(c)}<path d="M22 44c-2-20 20-26 26-14-10-4-18 2-18 14z" fill="#ff8ccf"/><path d="M24 50c-6-14 2-24 12-22-8 6-8 14-6 22z" fill="#8fd3ff"/>${eyes(54)}${cheeks(66)}${smile(72, 6)}`;
      case 'octo': return `<path d="M18 66q-4 22 8 22t8-14q2 14 9 14t7-14q2 14 9 14t7-14q2 14 8 14t8-22z" fill="${d}"/>${head(c, 33, 50)}<circle cx="34" cy="30" r="4" fill="${l}"/><circle cx="66" cy="28" r="3" fill="${l}"/><circle cx="58" cy="22" r="2.5" fill="${l}"/>${eyes(52)}${cheeks(64)}${smile(68, 6)}`;
      case 'robot': return `<line x1="50" y1="22" x2="50" y2="8" stroke="${d}" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="#ff5d73"/><rect x="12" y="44" width="8" height="18" rx="3" fill="${d}"/><rect x="80" y="44" width="8" height="18" rx="3" fill="${d}"/><rect x="18" y="22" width="64" height="66" rx="18" fill="${c}"/><rect x="26" y="36" width="48" height="28" rx="12" fill="#26304f"/><circle cx="39" cy="50" r="7" fill="#5ef2e0"/><circle cx="61" cy="50" r="7" fill="#5ef2e0"/><circle cx="41" cy="48" r="2" fill="#fff"/><circle cx="63" cy="48" r="2" fill="#fff"/><rect x="36" y="72" width="28" height="7" rx="3.5" fill="#26304f"/><path d="M40 75.5h20" stroke="#5ef2e0" stroke-width="2" stroke-dasharray="3 2"/>`;
      case 'alien': return `<path d="M36 30 28 10M64 30 72 10" stroke="${d}" stroke-width="3.5" stroke-linecap="round"/><circle cx="28" cy="10" r="6" fill="#ffd34d"/><circle cx="72" cy="10" r="6" fill="#ffd34d"/><path d="M50 22c22 0 34 16 32 34-2 20-16 32-32 32S20 76 18 56c-2-18 10-34 32-34z" fill="${c}"/><ellipse cx="37" cy="52" rx="10" ry="13" fill="${INK}" transform="rotate(-18 37 52)"/><ellipse cx="63" cy="52" rx="10" ry="13" fill="${INK}" transform="rotate(18 63 52)"/><circle cx="40" cy="47" r="3" fill="#fff"/><circle cx="66" cy="47" r="3" fill="#fff"/>${smile(74, 5)}${cheeks(68)}`;
    }
    return head(c) + eyes() + smile();
  }
  function avatar(i, size = 64) {
    const a = BUD[((i | 0) % BUD.length + BUD.length) % BUD.length];
    return `<svg class="bud" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><ellipse cx="50" cy="95" rx="26" ry="4" fill="#000" opacity=".14"/>${face(a)}</svg>`;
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

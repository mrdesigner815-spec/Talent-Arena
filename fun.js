/* Talent Arena: original avatars ("Dream Jobs"), answer shapes and synthesized sounds. All drawn/generated here. */
const FUN = (() => {
  // ---------- avatars: original "Dream Job" characters, all drawn here ----------
  const BUD = [
    { n: 'Doctor', k: 'doctor', c: '#4aa3ff', s: '#f2c7a0' }, { n: 'Dentist', k: 'dentist', c: '#36c2c2', s: '#c98c5f' },
    { n: 'Pharmacist', k: 'pharma', c: '#3fbf8f', s: '#e0aa7e' }, { n: 'Vet', k: 'vet', c: '#3a8de0', s: '#f6d2b0' },
    { n: 'Paramedic', k: 'medic', c: '#2f9d5a', s: '#a8704a' }, { n: 'Pilot', k: 'pilot', c: '#1f2f5c', s: '#e0aa7e' },
    { n: 'Astronaut', k: 'astro', c: '#5b7cfa', s: '#f2c7a0' }, { n: 'Engineer', k: 'engineer', c: '#f08a24', s: '#c98c5f' },
    { n: 'Architect', k: 'architect', c: '#2aa1a1', s: '#f6d2b0' }, { n: 'Scientist', k: 'sci', c: '#2bb5a0', s: '#e0aa7e' },
    { n: 'Programmer', k: 'coder', c: '#5a6175', s: '#f2c7a0' }, { n: 'Game Designer', k: 'gamer', c: '#8a4fe0', s: '#a8704a' },
    { n: 'Teacher', k: 'teacher', c: '#6aa7e8', s: '#e0aa7e' }, { n: 'Police Officer', k: 'police', c: '#253a75', s: '#c98c5f' },
    { n: 'Firefighter', k: 'fire', c: '#e8562e', s: '#f2c7a0' }, { n: 'Soldier', k: 'soldier', c: '#5f7a3a', s: '#a8704a' },
    { n: 'Chef', k: 'chef', c: '#e85a5a', s: '#f6d2b0' }, { n: 'Farmer', k: 'farmer', c: '#c9483e', s: '#c98c5f' },
    { n: 'Footballer', k: 'football', c: '#16a34a', s: '#e0aa7e' }, { n: 'Photographer', k: 'photo', c: '#6b7280', s: '#f2c7a0' },
    { n: 'Reporter', k: 'reporter', c: '#3f4a6b', s: '#a8704a' }, { n: 'Artist', k: 'artist', c: '#3b82f6', s: '#f6d2b0' },
    { n: 'Mechanic', k: 'mechanic', c: '#2563a8', s: '#c98c5f' }, { n: 'Electrician', k: 'electric', c: '#f59e0b', s: '#e0aa7e' },
    { n: 'Businessman', k: 'business', c: '#1e3a5f', s: '#f2c7a0' }, { n: 'Marine Biologist', k: 'diver', c: '#1f9bb5', s: '#e0aa7e' },
    { n: 'Detective', k: 'detective', c: '#9a7b52', s: '#c98c5f' }, { n: 'Inventor', k: 'inventor', c: '#f08a24', s: '#f6d2b0' },
    { n: 'Geologist', k: 'explorer', c: '#c9a063', s: '#a8704a' }, { n: 'Falconer', k: 'falcon', c: '#8a5a32', s: '#c98c5f' },
    { n: 'Astronomer', k: 'astronomer', c: '#26306b', s: '#f2c7a0' }, { n: 'Sports Coach', k: 'coach', c: '#dc2626', s: '#e0aa7e' }
  ];
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(Math.min(255, Math.max(0, r * f))); g = Math.round(Math.min(255, Math.max(0, g * f))); b = Math.round(Math.min(255, Math.max(0, b * f)));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const INK = '#22203a', HAIR = '#2b1d16';
  // ----- parts -----
  const body = (c, extra = '') => `<path d="M12 100 Q14 80 34 75 L66 75 Q86 80 88 100Z" fill="${c}" stroke="${shade(c, .7)}" stroke-width="1.5"/>${extra}`;
  const neck = s => `<path d="M42 64 h16 v13 q-8 5 -16 0z" fill="${shade(s, .85)}"/>`;
  const ears = s => `<ellipse cx="28.5" cy="50" rx="4.5" ry="6" fill="${s}" stroke="${shade(s, .75)}" stroke-width="1.2"/><ellipse cx="71.5" cy="50" rx="4.5" ry="6" fill="${s}" stroke="${shade(s, .75)}" stroke-width="1.2"/>`;
  const headShape = s => `<path d="M29 46 Q29 24 50 24 Q71 24 71 46 Q71 66 50 70 Q29 66 29 46Z" fill="${s}" stroke="${shade(s, .75)}" stroke-width="1.4"/>`;
  const eye1 = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.3" ry="5" fill="#fff" stroke="${INK}" stroke-width="1"/><circle cx="${x + .6}" cy="${y + .8}" r="2.8" fill="#3b2a20"/><circle cx="${x + .6}" cy="${y + .8}" r="1.4" fill="${INK}"/><circle cx="${x + 1.6}" cy="${y - .6}" r="1" fill="#fff"/>`;
  const eyes2 = (y = 48) => eye1(41, y) + eye1(59, y);
  const brows = (y = 41) => `<path d="M36 ${y} q5 -3 10 0 M54 ${y} q5 -3 10 0" stroke="${HAIR}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  const nose = s => `<path d="M50 50 q-2.5 5 0.5 6.5" stroke="${shade(s, .65)}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  const mouth = () => `<path d="M43 60 q7 6.5 14 0 q-7 2.5 -14 0z" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const cheeks = () => `<ellipse cx="35" cy="57" rx="4" ry="2.6" fill="#ff8a8a" opacity=".35"/><ellipse cx="65" cy="57" rx="4" ry="2.6" fill="#ff8a8a" opacity=".35"/>`;
  const shortHair = (col = HAIR) => `<path d="M28 47 Q26 22 50 21 Q74 22 72 47 Q69 36 62 33 Q55 37 46 33 Q36 35 28 47Z" fill="${col}"/>`;
  const spikyHair = (col = HAIR) => `<path d="M28 46 L27 30 L34 33 L36 22 L43 29 L50 18 L56 28 L64 21 L66 32 L73 30 L72 46 Q68 34 50 32 Q32 34 28 46Z" fill="${col}"/>`;
  const messyHair = (col = '#5a3b25') => `<path d="M27 46 Q22 30 32 26 Q30 16 42 20 Q48 12 56 19 Q68 15 68 26 Q78 30 73 46 Q70 34 60 32 Q50 36 40 32 Q31 35 27 46Z" fill="${col}"/>`;
  const face = (s, o = {}) => `${ears(s)}${headShape(s)}${o.hair || ''}${o.noEyes ? '' : eyes2()}${brows()}${nose(s)}${o.mouth ?? mouth()}${cheeks()}`;
  const coat = (shirt, extra = '') => body('#fbfcff', `<path d="M38 75 L50 92 L62 75Z" fill="${shirt}"/><path d="M36 75 L46 100 M64 75 L54 100" stroke="#cfd5e2" stroke-width="2"/>${extra}`);
  const tie = col => `<path d="M47.5 77 h5 l-1 4 3 12 -4.5 5 -4.5 -5 3 -12z" fill="${col}"/>`;
  const capTop = (col, brim, badge = '') => `<path d="M27 40 Q27 18 50 17 Q73 18 73 40Z" fill="${col}" stroke="${shade(col, .7)}" stroke-width="1.2"/><path d="M26 40 Q50 46 74 40 L74 43 Q50 50 26 43Z" fill="${brim}"/>${badge}`;
  const glassesRound = `<circle cx="41" cy="48" r="7.5" fill="none" stroke="${INK}" stroke-width="2"/><circle cx="59" cy="48" r="7.5" fill="none" stroke="${INK}" stroke-width="2"/><path d="M48.5 48h3" stroke="${INK}" stroke-width="2"/>`;
  const glassesSquare = `<rect x="33.5" y="42.5" width="15" height="11" rx="3" fill="none" stroke="${INK}" stroke-width="2"/><rect x="51.5" y="42.5" width="15" height="11" rx="3" fill="none" stroke="${INK}" stroke-width="2"/><path d="M48.5 47h3" stroke="${INK}" stroke-width="2"/>`;
  const ghutra = `<path d="M24 50 Q18 74 24 88 L32 78 Q30 64 30 50Z M76 50 Q82 74 76 88 L68 78 Q70 64 70 50Z" fill="#fff"/>`;
  const ghutraTop = `<path d="M25 52 Q22 18 50 17 Q78 18 75 52 Q72 32 50 30 Q28 32 25 52Z" fill="#fff" stroke="#d9dde8" stroke-width="1"/><path d="M25 30 Q50 22 75 30" stroke="${INK}" stroke-width="4" fill="none"/><path d="M26 35 Q50 27 74 35" stroke="${INK}" stroke-width="4" fill="none"/>`;
  const badge = (x, y, inner, bg = '#fff', r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${bg}" stroke="#c8ced9" stroke-width="1"/>${inner}`;
  const cross = (x, y, col, w = 2.4, h = 8) => `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" fill="${col}"/><rect x="${x - h / 2}" y="${y - w / 2}" width="${h}" height="${w}" fill="${col}"/>`;
  function draw(a) {
    const c = a.c, s = a.s;
    const std = (hair = shortHair()) => neck(s) + face(s, { hair });
    switch (a.k) {
      case 'doctor': return `${coat(c)}${std()}<path d="M38 74 Q34 88 42 92 M62 74 Q66 86 60 90" stroke="#5b6475" stroke-width="2.2" fill="none"/><circle cx="60" cy="91" r="3.5" fill="#9aa3b5" stroke="#5b6475" stroke-width="1.5"/>`;
      case 'dentist': return `${coat(c, badge(64, 86, `<path d="M60.5 83 q3.5 -2 7 0 q1 4 -1 8 l-1.2 -3 -1.3 3 -1.3 -3 -1.2 3 q-2 -4 -1 -8z" fill="#fff" stroke="#36c2c2" stroke-width="1"/>`, '#e6fbfb', 7))}${std(spikyHair())}`;
      case 'pharma': return `${coat(c, badge(64, 86, cross(64, 86, '#16a34a'), '#eafff3', 7))}${std(shortHair('#3a2a1e'))}${glassesSquare}`;
      case 'vet': return `${body(c, `<path d="M40 75 L50 86 L60 75" fill="#2d73b8"/>${badge(64, 88, `<circle cx="64" cy="90" r="2.6" fill="#3a8de0"/><circle cx="61" cy="86.5" r="1.3" fill="#3a8de0"/><circle cx="64" cy="85.5" r="1.3" fill="#3a8de0"/><circle cx="67" cy="86.5" r="1.3" fill="#3a8de0"/>`, '#fff', 6.5)}`)}${std(messyHair('#3a2a1e'))}`;
      case 'medic': return `${body(c, `<path d="M14 90h72" stroke="#f5f065" stroke-width="4"/>${badge(50, 83, cross(50, 83, '#e5484d', 3, 9), '#fff', 7)}`)}${std()}`;
      case 'pilot': return `${body(c, `<path d="M40 75 L50 88 L60 75Z" fill="#fff"/>${tie('#1f2f5c')}<path d="M18 84h12 M70 84h12" stroke="#e6b84a" stroke-width="2.5"/><path d="M18 88h12 M70 88h12" stroke="#e6b84a" stroke-width="2.5"/>`)}${neck(s)}${face(s)}<path d="M24 38 Q26 18 50 17 Q74 18 76 38Z" fill="#fff" stroke="#c8ced9" stroke-width="1.2"/><path d="M27 38 h46 v5 h-46z" fill="${INK}"/><path d="M30 43 Q50 50 70 43" fill="${INK}"/><path d="M46 26 l4 -4 4 4 -4 4z" fill="#e6b84a"/><path d="M38 27 q4 -3 8 0 M54 27 q4 -3 8 0" stroke="#e6b84a" stroke-width="1.6" fill="none"/>`;
      case 'astro': return `${body('#eef1f7', `<rect x="40" y="82" width="20" height="12" rx="3" fill="${c}"/><circle cx="50" cy="88" r="3" fill="#ff5d5d"/>`)}${std()}<circle cx="50" cy="47" r="31" fill="#9fd4ff" opacity=".18" stroke="#eef1f7" stroke-width="6"/><circle cx="50" cy="47" r="31" fill="none" stroke="${c}" stroke-width="2"/><path d="M28 30 q8 -10 20 -12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>`;
      case 'engineer': return `${body('#3a7bd5', `<path d="M24 77 L40 100 M76 77 L60 100" stroke="${c}" stroke-width="11"/><path d="M27 86 l8 0 M65 86 l8 0" stroke="#f5f065" stroke-width="3"/>`)}${neck(s)}${face(s)}<path d="M24 40 Q24 14 50 13 Q76 14 76 40Z" fill="#ffd23f" stroke="#c99a10" stroke-width="1.5"/><path d="M20 40 h60 v4 h-60z" fill="#f5c400"/><path d="M47 14 h6 v26 h-6z" fill="#f5c400"/>`;
      case 'architect': return `${body(c, `<path d="M40 75 L50 86 L60 75" fill="#fff"/>`)}${std(shortHair('#3a2a1e'))}${glassesSquare}<g transform="rotate(-35 72 88)"><rect x="56" y="84" width="34" height="9" rx="4.5" fill="#5aa0e6" stroke="#2f6bb0" stroke-width="1.5"/><ellipse cx="90" cy="88.5" rx="2.5" ry="4.5" fill="#cfe5ff" stroke="#2f6bb0" stroke-width="1"/></g>`;
      case 'sci': return `${coat(c)}${std(messyHair())}${glassesRound}`;
      case 'coder': return `${body(c, `<path d="M36 75 Q50 86 64 75" fill="none" stroke="${shade(c, .7)}" stroke-width="2"/><text x="50" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#5ef2a0" font-family="monospace">&lt;/&gt;</text>`)}${std(spikyHair())}<path d="M27 46 Q27 16 50 16 Q73 16 73 46" stroke="#22203a" stroke-width="3.5" fill="none"/><rect x="22" y="42" width="9" height="14" rx="4" fill="#e5484d"/><rect x="69" y="42" width="9" height="14" rx="4" fill="#e5484d"/><path d="M26 54 Q28 66 42 64" stroke="#22203a" stroke-width="2.5" fill="none"/><circle cx="42" cy="64" r="2.4" fill="#22203a"/>`;
      case 'gamer': return `${body(c, `<rect x="31" y="83" width="38" height="15" rx="7.5" fill="#2b2f45"/><path d="M38 90.5h6 M41 87.5v6" stroke="#fff" stroke-width="2"/><circle cx="58" cy="88" r="2" fill="#5ef2a0"/><circle cx="62" cy="92" r="2" fill="#ffd34d"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<path d="M27 40 Q27 18 50 17 Q73 18 73 40Z" fill="#e5484d" stroke="#a83236" stroke-width="1.2"/><path d="M60 22 Q80 20 84 30 Q76 32 66 30Z" fill="#c43a3e"/>`;
      case 'teacher': return `${body(c, `<path d="M40 75 L50 86 L60 75" fill="#fff"/>${tie('#c43a3e')}<g transform="rotate(-12 72 90)"><rect x="62" y="82" width="22" height="16" rx="2" fill="#e5484d"/><rect x="64" y="84" width="18" height="12" rx="1" fill="#fff4e0"/><path d="M73 84v12" stroke="#e5484d" stroke-width="1.5"/></g>`)}${std(shortHair('#3a2a1e'))}${glassesRound}`;
      case 'police': return `${body(c, `<path d="M40 75 L50 86 L60 75" fill="#a9c4f5"/>${tie('#16213f')}<path d="M62 82 l4 -3 4 3 -1 6 -3 2 -3 -2z" fill="#e6b84a"/>`)}${neck(s)}${face(s)}${capTop(c, INK, `<path d="M47 24 l3 -3 3 3 -1 5 -2 1.5 -2 -1.5z" fill="#e6b84a"/><path d="M27 37 h46" stroke="#e6b84a" stroke-width="1.5"/>`)}`;
      case 'fire': return `${body('#d8b45a', `<path d="M14 90h72" stroke="#f5f065" stroke-width="5"/><path d="M14 90h72" stroke="#c9c9c9" stroke-width="1.5"/>`)}${std()}<path d="M22 40 Q22 16 50 15 Q78 16 78 40 Q84 42 84 45 L16 45 Q16 42 22 40Z" fill="#e8562e" stroke="#a33a1c" stroke-width="1.5"/><path d="M42 18 h16 v14 q-8 4 -16 0z" fill="#ffd34d" stroke="#a37a10" stroke-width="1.2"/><text x="50" y="29" text-anchor="middle" font-size="9" font-weight="800" fill="#a33a1c" font-family="sans-serif">1</text>`;
      case 'soldier': return `${body(c, `<circle cx="28" cy="88" r="5" fill="#465c2a"/><circle cx="44" cy="95" r="4" fill="#7c9550"/><circle cx="66" cy="86" r="5" fill="#465c2a"/><circle cx="76" cy="96" r="4" fill="#7c9550"/><circle cx="56" cy="92" r="3" fill="#3d4f24"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<path d="M26 40 Q22 20 46 18 Q74 16 76 34 L74 40 Q50 32 26 40Z" fill="#7a2e2e"/><circle cx="34" cy="34" r="3" fill="#e6b84a"/>`;
      case 'chef': return `${body('#fbfcff', `<path d="M40 75 Q50 84 60 75" fill="#e5484d"/><circle cx="44" cy="86" r="1.8" fill="#9aa3b5"/><circle cx="56" cy="86" r="1.8" fill="#9aa3b5"/><circle cx="44" cy="94" r="1.8" fill="#9aa3b5"/><circle cx="56" cy="94" r="1.8" fill="#9aa3b5"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<rect x="31" y="24" width="38" height="12" rx="2" fill="#fff" stroke="#d6dbe6" stroke-width="1.2"/><circle cx="38" cy="16" r="10" fill="#fff" stroke="#d6dbe6" stroke-width="1.2"/><circle cx="50" cy="11" r="11" fill="#fff" stroke="#d6dbe6" stroke-width="1.2"/><circle cx="62" cy="16" r="10" fill="#fff" stroke="#d6dbe6" stroke-width="1.2"/><rect x="31" y="20" width="38" height="10" fill="#fff"/>`;
      case 'farmer': return `${body(c, `<path d="M20 85h60M18 93h64M38 76v24M62 76v24" stroke="#f3c7c2" stroke-width="1.6" opacity=".8"/><path d="M34 77 L38 100 M66 77 L62 100" stroke="#3b6fb5" stroke-width="6"/><rect x="38" y="88" width="24" height="12" fill="#3b6fb5"/>`)}${neck(s)}${face(s, { hair: shortHair() })}<ellipse cx="50" cy="33" rx="33" ry="7" fill="#f2cf6b" stroke="#b8902a" stroke-width="1.5"/><path d="M33 32 Q34 14 50 14 Q66 14 67 32Z" fill="#f6d97f" stroke="#b8902a" stroke-width="1.5"/><path d="M33 28 h34" stroke="#c43a3e" stroke-width="3"/>`;
      case 'football': return `${body(c, `<path d="M36 75 Q50 84 64 75" fill="none" stroke="#fff" stroke-width="2.5"/><text x="50" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#fff" font-family="sans-serif">10</text><circle cx="80" cy="86" r="10" fill="#fff" stroke="${INK}" stroke-width="1.5"/><path d="M80 81 l4 3 -1.5 5 h-5 l-1.5 -5z" fill="${INK}"/>`)}${std(spikyHair())}`;
      case 'photo': return `${body(c, `<path d="M30 76 Q50 90 70 76" stroke="${INK}" stroke-width="2" fill="none"/><rect x="34" y="82" width="32" height="18" rx="4" fill="#2b2f45"/><rect x="38" y="79" width="9" height="4" rx="1" fill="#2b2f45"/><circle cx="50" cy="91" r="7" fill="#5b6a8a" stroke="#c8ced9" stroke-width="2"/><circle cx="50" cy="91" r="3" fill="#9fd4ff"/><circle cx="61" cy="86" r="1.6" fill="#ffd34d"/>`)}${std(messyHair('#3a2a1e'))}`;
      case 'reporter': return `${body(c, `<path d="M40 75 L50 88 L60 75Z" fill="#fff"/>${tie('#e5484d')}<path d="M73 100 L68 84" stroke="#2b2f45" stroke-width="4" stroke-linecap="round"/><rect x="61" y="74" width="12" height="9" rx="1.5" fill="#e5484d"/><text x="67" y="81" text-anchor="middle" font-size="5.5" font-weight="900" fill="#fff" font-family="sans-serif">TV</text><circle cx="67" cy="72" r="5" fill="#3a3f55"/>`)}${std()}`;
      case 'artist': return `${body(c, `<path d="M36 75 Q50 84 64 75" fill="none" stroke="#1d4ed8" stroke-width="2"/><path d="M58 86 q14 -12 26 0 q2 8 -6 8 q-6 0 -6 4 q-12 0 -14 -12z" fill="#f6d9a8" stroke="#b88a4a" stroke-width="1.2"/><circle cx="66" cy="85" r="2" fill="#e5484d"/><circle cx="72" cy="83" r="2" fill="#ffd34d"/><circle cx="78" cy="86" r="2" fill="#16a34a"/><circle cx="70" cy="90" r="2" fill="#3b82f6"/>`)}${neck(s)}${face(s, { hair: shortHair('#3a2a1e') })}<path d="M26 38 Q26 20 52 20 Q76 22 76 36 Q60 32 26 38Z" fill="#c43a3e"/><circle cx="54" cy="18" r="2.5" fill="#c43a3e"/>`;
      case 'mechanic': return `${body(c, `<path d="M40 75 L50 84 L60 75" fill="#1d4f86"/><rect x="58" y="84" width="10" height="7" rx="1" fill="#1d4f86"/><g transform="rotate(30 26 90)"><rect x="18" y="88" width="20" height="4" rx="2" fill="#9aa3b5"/><path d="M38 86 a4 4 0 1 1 0 8" fill="none" stroke="#9aa3b5" stroke-width="3.5"/></g>`)}${neck(s)}${face(s)}<path d="M60 58 q3 2 6 0" stroke="#5b6475" stroke-width="2" opacity=".5" fill="none"/>${capTop(c, shade(c, .7))}`;
      case 'electric': return `${body(c, `<path d="M40 75 L50 84 L60 75" fill="#b45309"/>${badge(62, 87, `<path d="M63 81 l-5 7 h4 l-2 6 6 -8 h-4z" fill="#f59e0b"/>`, '#fff', 7)}`)}${neck(s)}${face(s)}<path d="M24 40 Q24 14 50 13 Q76 14 76 40Z" fill="#2563eb" stroke="#1e40af" stroke-width="1.5"/><path d="M20 40 h60 v4 h-60z" fill="#1e40af"/><path d="M52 18 l-6 9 h5 l-3 8 8 -11 h-5z" fill="#ffd34d"/>`;
      case 'business': return `${body(c, `<path d="M40 75 L50 90 L60 75Z" fill="#fff"/>${tie('#c43a3e')}<path d="M40 75 L47 92 M60 75 L53 92" stroke="#13263f" stroke-width="2"/><rect x="66" y="86" width="20" height="14" rx="2" fill="#6b4a2e"/><path d="M72 86 v-3 h8 v3" fill="none" stroke="#4a321f" stroke-width="2"/>`)}${std(shortHair('#1d1410'))}`;
      case 'diver': return `${body('#1f2a3a', `<path d="M34 76 L50 96 L66 76" fill="none" stroke="${c}" stroke-width="4"/>`)}${neck('#1f2a3a')}<path d="M28 48 Q26 20 50 20 Q74 20 72 48 Q72 70 50 72 Q28 70 28 48Z" fill="#1f2a3a"/>${ears('#1f2a3a')}<path d="M32 46 Q32 32 50 32 Q68 32 68 46 L68 62 Q50 66 32 62Z" fill="${s}"/><rect x="32" y="38" width="36" height="18" rx="8" fill="#9fe6ff" opacity=".55" stroke="${c}" stroke-width="3.5"/>${eyes2(47)}${nose(s)}<path d="M44 62 q6 3 12 0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M72 46 V22 q0 -4 4 -4 h4" stroke="#ffd34d" stroke-width="4" fill="none" stroke-linecap="round"/>`;
      case 'detective': return `${body(c, `<path d="M34 75 L44 92 L50 80 L56 92 L66 75" fill="#7d6240"/><path d="M50 80 v20" stroke="#5e4a30" stroke-width="1.5"/>`)}${std(shortHair('#6b4a2e'))}<path d="M28 36 Q30 16 50 16 Q70 16 72 36Z" fill="#a08a64"/><path d="M28 36 h44" stroke="#6e5a3c" stroke-width="3"/><path d="M34 22 h32 M30 29 h40 M42 16 V36 M58 16 V36" stroke="#7d6a48" stroke-width="1.2" opacity=".7"/><circle cx="80" cy="74" r="8" fill="#cfefff" opacity=".7" stroke="#5e4a30" stroke-width="3"/><path d="M74 80 l-8 10" stroke="#5e4a30" stroke-width="4" stroke-linecap="round"/>`;
      case 'inventor': return `${body(c, `<rect x="38" y="78" width="24" height="18" rx="3" fill="#ffb15a"/><rect x="36" y="76" width="4" height="24" fill="#c46a14"/><rect x="60" y="76" width="4" height="24" fill="#c46a14"/>`)}${std(spikyHair('#3a2a1e'))}<rect x="28" y="28" width="44" height="5" fill="#5a4a3a"/><circle cx="40" cy="30" r="7" fill="#7fe0d6" stroke="#5a4a3a" stroke-width="2.5"/><circle cx="60" cy="30" r="7" fill="#7fe0d6" stroke="#5a4a3a" stroke-width="2.5"/>`;
      case 'explorer': return `${body(c, `<path d="M40 76 q10 8 20 0" fill="#e5484d"/><circle cx="38" cy="86" r="2" fill="#7a5a30"/><circle cx="62" cy="86" r="2" fill="#7a5a30"/><g transform="rotate(-30 74 90)"><rect x="72" y="80" width="3.5" height="20" fill="#7a5a30"/><path d="M66 80 h16 l-3 -5 h-10z" fill="#9aa3b5"/></g>`)}${std()}<ellipse cx="50" cy="32" rx="30" ry="6" fill="#d8b47a" stroke="#9c7a45" stroke-width="1.5"/><path d="M32 31 Q33 14 50 14 Q67 14 68 31Z" fill="#e2c28d" stroke="#9c7a45" stroke-width="1.5"/><rect x="32" y="26" width="36" height="4" fill="#7a5a30"/>`;
      case 'falcon': return `${body(c, `<path d="M40 75 L50 100 L60 75" fill="#f6f3ec"/><path d="M40 75 L44 100 M60 75 L56 100" stroke="#e6c35a" stroke-width="2"/>`)}${neck(s)}${ghutra}${face(s)}${ghutraTop}<g transform="translate(72 64)"><path d="M-4 16 Q-8 2 2 -2 Q12 -2 12 10 Q10 18 -4 16Z" fill="#9c7b55"/><circle cx="6" cy="-2" r="6" fill="#b8956a"/><circle cx="8" cy="-3" r="1.6" fill="${INK}"/><path d="M11 -1 l4 2 -4 1z" fill="#e6b84a"/><path d="M-2 8 q6 -2 10 4" stroke="#6e5236" stroke-width="1.5" fill="none"/></g>`;
      case 'astronomer': return `${body(c, `<path d="M28 86 l1.5 3 3 .5 -2 2 .5 3 -3 -1.5 -3 1.5 .5 -3 -2 -2 3 -.5z M44 92 l1 2 2 .3 -1.5 1.5 .3 2 -1.8 -1 -1.8 1 .3 -2 -1.5 -1.5 2 -.3z" fill="#ffd34d"/><g transform="rotate(-38 70 88)"><rect x="58" y="83" width="30" height="8" rx="2" fill="#c8ced9" stroke="#6b7280" stroke-width="1.2"/><rect x="86" y="81" width="6" height="12" rx="1.5" fill="#6b7280"/><rect x="54" y="84.5" width="5" height="5" fill="#6b7280"/></g>`)}${std(messyHair('#2b1d16'))}`;
      case 'coach': return `${body(c, `<path d="M30 77 L36 100 M70 77 L64 100" stroke="#fff" stroke-width="2.5"/><path d="M40 75 L50 84 L60 75" fill="#fff"/><path d="M42 75 Q44 86 54 88" stroke="#22203a" stroke-width="1.5" fill="none"/><rect x="52" y="86" width="9" height="5" rx="2.5" fill="#c8ced9" stroke="#6b7280" stroke-width="1"/>`)}${neck(s)}${face(s)}${capTop('#dc2626', '#991b1b', `<text x="50" y="33" text-anchor="middle" font-size="9" font-weight="900" fill="#fff" font-family="sans-serif">C</text>`)}`;
    }
    return body(c) + std();
  }
  function avatar(i, size = 64) {
    const a = BUD[((i | 0) % BUD.length + BUD.length) % BUD.length];
    return `<svg class="bud" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true"><defs><clipPath id="hc${i}"><circle cx="50" cy="52" r="48"/></clipPath></defs><circle cx="50" cy="52" r="48" fill="${shade(a.c, 1.45)}" opacity=".5"/><g clip-path="url(#hc${i})">${draw(a)}</g></svg>`;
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

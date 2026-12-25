/* Talent Arena: shared helpers (public, no secrets: the key below is Supabase's public "anon" key; all data is protected server-side). */
const GQ = (() => {
  const URL_ = 'https://wupaknfphtvowaskdban.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1cGFrbmZwaHR2b3dhc2tkYmFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxMjQ5NTMsImV4cCI6MjEwOTcwMDk1M30.1-pSyLW3vgjEWoVnAe2tvXlcjuaxvR1xNuM7Q78wFlY';

  const ERR = {
    NO_SESSION: 'Wrong challenge code. Scan the QR again or type the number from the screen.',
    ENDED: 'This challenge has ended.',
    NAME_TAKEN: 'This name is already in the challenge. Add your family name.',
    NAME_RULE: 'This name is not accepted. Please write your real name, for example: Faisal, Omar, Abdullah, Khalid Ahmed, or محمد. Nicknames and rude words are not allowed. You can also tap "Use my job name".',
    BAD_NAME: 'Type a name of 2 to 30 letters.',
    FULL: 'The challenge is full.',
    NOT_STARTED: 'The challenge has not started yet.',
    PAUSED: 'The challenge is paused. Wait for your teacher.',
    TIME_UP: 'Time is up.',
    FINISHED: 'You have finished the quiz.',
    NO_PLAYER: 'Your session ended. Please join again.',
    KICKED: 'Your teacher removed you because your name is not suitable. Please join again with your real name, for example: Faisal, Omar, Abdullah, Khalid Ahmed, or محمد.',
    AUTH: 'Your teacher session ended. Please log in again.',
    LOCKED: 'Too many wrong tries. Wait 5 minutes, then try again.',
    WEAK: 'The password must have 6 characters or more.',
    ALREADY_SET: 'A teacher password already exists. Log in with it.',
    NO_PASSWORD: 'No password has been created yet.',
    WRONG: 'The current password is wrong.',
    BAD_DEADLINE: 'Choose an end time in the future.',
    BAD_INPUT: 'Please check what you typed.',
    NO_TEST: 'Quiz not found.',
    IN_USE: 'This quiz is used in a challenge. Delete that challenge first, or keep the quiz.',
    NET: 'Could not connect. Check the internet and try again.'
  };

  async function rpc(fn, args = {}) {
    let res;
    try {
      res = await fetch(`${URL_}/rest/v1/rpc/${fn}`, {
        method: 'POST',
        headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(args)
      });
    } catch (e) { const err = new Error(ERR.NET); err.code = 'NET'; throw err; }
    const txt = await res.text();
    let data = null; try { data = txt ? JSON.parse(txt) : null; } catch (_) { data = txt; }
    if (!res.ok) {
      const code = (data && data.message) || 'NET';
      const bq = /^BAD_QUESTION:(\d+)/.exec(code);
      const err = new Error(bq ? `Question ${bq[1]} is not complete. Check its text, choices and correct answer.` : (ERR[code] || ERR.NET)); err.code = bq ? 'BAD_QUESTION' : code; throw err;
    }
    return data;
  }

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const mmss = s => {
    if (s == null) return '--:--';
    s = Math.max(0, Math.floor(s));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
  };
  const longLeft = s => {
    if (s == null) return '';
    if (s >= 86400) return `${Math.floor(s / 86400)} d ${Math.floor((s % 86400) / 3600)} h`;
    if (s >= 3600) return `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`;
    return mmss(s);
  };
  const fmtDate = iso => iso ? new Date(iso).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }) : '';

  function toast(msg, kind = '') {
    let t = $('#toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.className = 'show ' + kind;
    clearTimeout(t._h); t._h = setTimeout(() => t.className = '', 3200);
  }

  // custom confirm dialog (no native alerts)
  function ask(title, body, okText = 'Yes', danger = false) {
    return new Promise(resolve => {
      const d = document.createElement('div');
      d.className = 'modal-back';
      d.innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">
        <h3 id="mt">${esc(title)}</h3><p>${esc(body)}</p>
        <div class="modal-actions"><button class="btn ${danger ? 'danger' : 'primary'}" data-ok>${esc(okText)}</button>
        <button class="btn ghost" data-no>Cancel</button></div></div>`;
      document.body.appendChild(d);
      const done = v => { d.remove(); resolve(v); };
      d.querySelector('[data-ok]').onclick = () => done(true);
      d.querySelector('[data-no]').onclick = () => done(false);
      d.onclick = e => { if (e.target === d) done(false); };
      d.querySelector('[data-ok]').focus();
    });
  }

  function confetti(n = 120) {
    const c = document.createElement('canvas');
    c.className = 'confetti'; document.body.appendChild(c);
    const x = c.getContext('2d'); const W = c.width = innerWidth, H = c.height = innerHeight;
    const cols = ['#4cb82e', '#1b2f6e', '#c99a2e', '#e94b3c', '#2f8fd8', '#f2c94c'];
    const p = Array.from({ length: n }, () => ({ x: Math.random() * W, y: -20 - Math.random() * H * .5, r: 4 + Math.random() * 6, c: cols[Math.random() * cols.length | 0], vx: -2 + Math.random() * 4, vy: 2 + Math.random() * 4, a: Math.random() * 6 }));
    let f = 0;
    (function tick() {
      x.clearRect(0, 0, W, H);
      p.forEach(q => { q.x += q.vx; q.y += q.vy; q.a += .1; x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.fillStyle = q.c; x.fillRect(-q.r / 2, -q.r / 2, q.r, q.r * .6); x.restore(); });
      if (++f < 220) requestAnimationFrame(tick); else c.remove();
    })();
  }

  // fireworks (canvas, original)
  function fireworks(ms = 6000) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas');
    c.className = 'confetti fw'; document.body.appendChild(c);
    const x = c.getContext('2d'); const W = c.width = innerWidth, H = c.height = innerHeight;
    const cols = ['#ffd23f', '#ff5d9e', '#5ef2e0', '#7b2ff7', '#ff8a3d', '#3ecf6e', '#ffffff'];
    const sparks = [], rockets = []; const end = Date.now() + ms; let last = 0;
    function launch() { rockets.push({ x: W * (.15 + Math.random() * .7), y: H, vy: -(H * .011 + Math.random() * 4), ty: H * (.12 + Math.random() * .35), c: cols[Math.random() * cols.length | 0] }); }
    (function tick(t) {
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = 'rgba(0,0,0,.22)'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
      if (Date.now() < end && t - last > 320) { last = t; launch(); if (Math.random() < .5) launch(); }
      for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.y += r.vy; x.fillStyle = r.c; x.beginPath(); x.arc(r.x, r.y, 3, 0, 7); x.fill();
        if (r.y <= r.ty) { rockets.splice(i, 1); const n = 60 + Math.random() * 40 | 0; for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2, s = 2 + Math.random() * 4.5; sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 60 + Math.random() * 30, c: Math.random() < .7 ? r.c : cols[Math.random() * cols.length | 0] }); } } }
      for (let i = sparks.length - 1; i >= 0; i--) { const p = sparks[i]; p.x += p.vx; p.y += p.vy; p.vy += .06; p.vx *= .985; p.l--; x.globalAlpha = Math.max(0, p.l / 90); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 2.4, 0, 7); x.fill(); if (p.l <= 0) sparks.splice(i, 1); }
      x.globalAlpha = 1;
      if (Date.now() < end || sparks.length || rockets.length) requestAnimationFrame(tick); else c.remove();
    })(0);
  }

  // "how to play" card (shown on the join and result screens)
  function renderChannel(el) {
    el.innerHTML = `
      <section class="card about" aria-labelledby="ab-t">
        <h2 id="ab-t">How to play in Talent Arena</h2>
        <ol class="howto">
          <li><span>📷</span><div><b>Scan the QR</b><small>Use your iPad camera on the teacher\'s screen. The code fills in by itself.</small></div></li>
          <li><span>🧑‍🚀</span><div><b>Pick your dream job</b><small>Type your name and choose the job you dream of. You will appear on the screen.</small></div></li>
          <li><span>🔍</span><div><b>Notice and discover</b><small>Read the examples, look at the coloured word, and work out the rule yourself.</small></div></li>
          <li><span>⚡</span><div><b>Answer fast</b><small>The faster you answer, the more points you get. A 🔥 streak gives bonus points.</small></div></li>
        </ol>
        <p class="madeby en">Created by <b>Mr. Hamada Dife</b></p>
      </section>`;
  }

  return { rpc, $, $$, esc, mmss, longLeft, fmtDate, toast, ask, confetti, fireworks, renderChannel, ERR };
})();

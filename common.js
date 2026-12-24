/* Talent Arena: shared helpers (public, no secrets: the key below is Supabase's public "anon" key; all data is protected server-side). */
const GQ = (() => {
  const URL_ = 'https://wupaknfphtvowaskdban.supabase.co';
  const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1cGFrbmZwaHR2b3dhc2tkYmFuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQxMjQ5NTMsImV4cCI6MjEwOTcwMDk1M30.1-pSyLW3vgjEWoVnAe2tvXlcjuaxvR1xNuM7Q78wFlY';

  const ERR = {
    NO_SESSION: 'Wrong challenge code. Scan the QR again or type the number from the screen.',
    ENDED: 'This challenge has ended.',
    NAME_TAKEN: 'This name is already in the challenge. Add your family name or a number.',
    BAD_NAME: 'Type a name of 2 to 30 letters.',
    FULL: 'The challenge is full.',
    NOT_STARTED: 'The challenge has not started yet.',
    PAUSED: 'The challenge is paused. Wait for your teacher.',
    TIME_UP: 'Time is up.',
    FINISHED: 'You have finished the quiz.',
    NO_PLAYER: 'Your session ended. Please join again.',
    AUTH: 'Your teacher session ended. Please log in again.',
    LOCKED: 'Too many wrong tries. Wait 5 minutes, then try again.',
    WEAK: 'The password must have 6 characters or more.',
    ALREADY_SET: 'A teacher password already exists. Log in with it.',
    NO_PASSWORD: 'No password has been created yet.',
    WRONG: 'The current password is wrong.',
    BAD_DEADLINE: 'Choose an end time in the future.',
    BAD_INPUT: 'Please check what you typed.',
    NO_TEST: 'Quiz not found.',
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
      const err = new Error(ERR[code] || ERR.NET); err.code = code; throw err;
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

  // "how to play" card (shown on the join and result screens)
  function renderChannel(el) {
    el.innerHTML = `
      <section class="card about" aria-labelledby="ab-t">
        <h2 id="ab-t">How to play in Talent Arena</h2>
        <ol class="howto">
          <li><span>📷</span><div><b>Scan the QR</b><small>Use your iPad camera on the teacher\'s screen. The code fills in by itself.</small></div></li>
          <li><span>🦸</span><div><b>Pick your character</b><small>Type your name and choose your hero. You will appear on the screen.</small></div></li>
          <li><span>🔍</span><div><b>Notice and discover</b><small>Read the examples, look at the coloured word, and work out the rule yourself.</small></div></li>
          <li><span>⚡</span><div><b>Answer fast</b><small>The faster you answer, the more points you get. A 🔥 streak gives bonus points.</small></div></li>
        </ol>
        <p class="madeby en">Created by <b>Hamada Dife</b></p>
      </section>`;
  }

  return { rpc, $, $$, esc, mmss, longLeft, fmtDate, toast, ask, confetti, renderChannel, ERR };
})();

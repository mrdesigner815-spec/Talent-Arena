/* Talent Arena: answer widgets for each question type: mcq, tf, type, order. */
const ANS = (() => {
  const esc = GQ.esc;
  const hl = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>').replace(/\b([A-Z]{3,})\b/g, '<b>$1</b>');
  // guided-discovery examples box ("Look & notice")
  const PICSVG = { svg: '<svg viewBox="0 0 120 120" width="1em" height="1em"><rect x="10" y="8" width="100" height="104" rx="10" fill="#d9dee6" stroke="#6b7280" stroke-width="4"/><rect x="10" y="8" width="100" height="24" rx="10" fill="#9aa5b5"/><circle cx="30" cy="20" r="6" fill="#374151"/><circle cx="50" cy="20" r="6" fill="#374151"/><circle cx="90" cy="20" r="6" fill="#374151"/><rect x="22" y="42" width="76" height="56" rx="6" fill="#374151"/><rect x="30" y="50" width="60" height="40" rx="4" fill="#f59e0b"/><rect x="38" y="66" width="44" height="14" rx="5" fill="#b45309"/></svg>', 'svg-pyramids': '<svg viewBox="0 0 120 90" width="1.3em" height="1em"><rect x="0" y="74" width="120" height="16" fill="#f3d58a"/><path d="M8 76 L42 20 L76 76 Z" fill="#e0b25a"/><path d="M42 20 L76 76 L58 76 Z" fill="#c8913a"/><path d="M58 76 L88 32 L118 76 Z" fill="#e8c06e"/><path d="M88 32 L118 76 L104 76 Z" fill="#cf9a45"/><circle cx="100" cy="14" r="8" fill="#ffc61a"/></svg>', 'svg-gate': '<svg viewBox="0 0 140 100" width="1.4em" height="1em"><rect x="0" y="88" width="140" height="12" fill="#8bc34a"/><rect x="6" y="18" width="18" height="74" rx="2" fill="#a1887f"/><rect x="3" y="12" width="24" height="9" rx="2" fill="#795548"/><rect x="116" y="18" width="18" height="74" rx="2" fill="#a1887f"/><rect x="113" y="12" width="24" height="9" rx="2" fill="#795548"/><g fill="#37474f"><rect x="26" y="30" width="88" height="6" rx="2"/><rect x="26" y="78" width="88" height="6" rx="2"/><rect x="30" y="30" width="5" height="54"/><rect x="43" y="26" width="5" height="58"/><rect x="56" y="22" width="5" height="62"/><rect x="68" y="20" width="5" height="64"/><rect x="80" y="22" width="5" height="62"/><rect x="93" y="26" width="5" height="58"/><rect x="105" y="30" width="5" height="54"/><circle cx="45.5" cy="24" r="4"/><circle cx="58.5" cy="20" r="4"/><circle cx="70.5" cy="18" r="4"/><circle cx="82.5" cy="20" r="4"/><circle cx="95.5" cy="24" r="4"/></g><rect x="66" y="52" width="9" height="8" rx="2" fill="#ffc107"/></svg>', 'svg-helmet': '<svg viewBox="0 0 120 100" width="1.2em" height="1em"><path d="M14 66 C10 30 38 8 66 8 C96 8 112 32 110 58 L108 80 C108 86 103 90 97 90 L30 90 C20 90 15 84 14 76 Z" fill="#e53935"/><path d="M60 40 C74 34 96 36 106 46 C109 53 109 60 106 66 C92 70 76 70 60 66 C54 58 54 48 60 40 Z" fill="#263238"/><path d="M66 44 C80 40 96 42 106 50" stroke="#90a4ae" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M22 52 C26 30 44 16 64 14" stroke="#ffffff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M18 72 L56 72" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/><rect x="26" y="82" width="70" height="8" rx="3" fill="#b71c1c"/><circle cx="40" cy="62" r="4" fill="#b71c1c"/></svg>', 'svg-mat': '<svg viewBox="0 0 120 80" width="1.4em" height="1em"><rect x="14" y="8" width="92" height="64" rx="4" fill="#c0392b"/><rect x="22" y="16" width="76" height="48" rx="3" fill="none" stroke="#f1c40f" stroke-width="4"/><path d="M60 26 L72 40 L60 54 L48 40 Z" fill="#f1c40f"/></svg>' };
  const picHTML = q => q && q.pic ? `<div class="qpic" aria-hidden="true">${PICSVG[q.pic] || esc(q.pic)}</div>` : '';
  const exHTML = q => picHTML(q) + (q && q.ex && q.ex.length ? `<div class="disc"><div class="disc-h"><span>🔍</span> Look &amp; notice <small>Look at the coloured word</small></div>${q.ex.map(e => `<p class="en">${hl(e)}</p>`).join('')}</div>` : '');
  function render(el, q, opt = {}) {
    el.innerHTML = ''; el.className = 'ans ans-' + q.t + (opt.locked ? ' locked' : '');
    if (q.t === 'mcq' || q.t === 'tf') {
      el.innerHTML = `<div class="tiles ${q.t === 'tf' ? 'two' : ''}">${q.c.map((c, i) => { const t = FUN.tile(q, i);
        return `<button type="button" class="tile" style="--tc:${t.color}" data-i="${i}"><span class="shp">${t.shape}</span><span class="tt en">${esc(c)}</span></button>`; }).join('')}</div>`;
      el.querySelectorAll('.tile').forEach(b => b.onclick = () => { if (!el.classList.contains('locked')) opt.onSubmit && opt.onSubmit(+b.dataset.i); });
    } else if (q.t === 'type') {
      el.innerHTML = `<form class="typebox"><input class="en" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer..." aria-label="Type your answer"><button class="btn primary" type="submit">Send</button></form>`;
      const f = el.querySelector('form'), inp = f.querySelector('input');
      f.onsubmit = e => { e.preventDefault(); const v = inp.value.trim(); if (!v || el.classList.contains('locked')) return; opt.onSubmit && opt.onSubmit(v); };
      if (!opt.locked) setTimeout(() => inp.focus({ preventScroll: true }), 50);
    } else if (q.t === 'order') {
      const seq = [];
      el.innerHTML = `<p class="muted ordhint">Tap the parts in the right order: first, then second...</p>
        <div class="ord">${q.items.map((t, i) => `<button type="button" class="oitem" data-i="${i}" style="--tc:${FUN.COLORS[i % 4]}"><span class="onum"></span><span class="en">${esc(t)}</span></button>`).join('')}</div>
        <div class="ordbtns"><button type="button" class="btn ghost sm" data-reset>Reset</button><button type="button" class="btn primary" data-send disabled>Send order</button></div>`;
      const paint = () => {
        el.querySelectorAll('.oitem').forEach(b => { const k = seq.indexOf(+b.dataset.i); b.classList.toggle('on', k >= 0); b.querySelector('.onum').textContent = k >= 0 ? k + 1 : ''; });
        el.querySelector('[data-send]').disabled = seq.length !== q.items.length;
      };
      el.querySelectorAll('.oitem').forEach(b => b.onclick = () => {
        if (el.classList.contains('locked')) return; const i = +b.dataset.i; const k = seq.indexOf(i);
        if (k >= 0) seq.splice(k); else seq.push(i); FUN.sfx('tick'); paint();
      });
      el.querySelector('[data-reset]').onclick = () => { if (el.classList.contains('locked')) return; seq.length = 0; paint(); };
      el.querySelector('[data-send]').onclick = () => { if (seq.length === q.items.length && !el.classList.contains('locked')) opt.onSubmit && opt.onSubmit(seq.slice()); };
    }
  }
  const lock = el => el.classList.add('locked');
  const unlock = el => el.classList.remove('locked');
  function mark(el, val, ok) {
    if (typeof val === 'number') { const b = el.querySelector(`.tile[data-i="${val}"]`); if (b) b.classList.add('picked', ok ? 'ok' : 'bad'); }
    else el.classList.add(ok ? 'res-ok' : 'res-bad');
  }
  function keyHTML(q, key) {
    if (key == null) return '';
    if (q.t === 'mcq' || q.t === 'tf') { const t = FUN.tile(q, key); return `<div class="tile static" style="--tc:${t.color}"><span class="shp">${t.shape}</span><span class="tt en">${esc(q.c[key])}</span></div>`; }
    if (q.t === 'type') return `<div class="keyword en">${esc(key[0])}</div>`;
    if (q.t === 'order') return `<ol class="keyorder en">${key.map(i => `<li>${esc(q.items[i])}</li>`).join('')}</ol>`;
    return '';
  }
  // what a student picked, as text
  function ansText(q, a) {
    if (a == null) return '';
    if (q.t === 'mcq' || q.t === 'tf') return q.c[a] ?? '';
    if (q.t === 'type') return String(a);
    if (q.t === 'order' && Array.isArray(a)) return a.map(i => q.items[i]).join(' ');
    return '';
  }
  // practice check (no score)
  const norm = v => String(v ?? '').toLowerCase().replace(/[^a-z]/g, '');
  function check(q, key, v) {
    if (q.t === 'mcq' || q.t === 'tf') return v === key;
    if (q.t === 'type') return (Array.isArray(key) ? key : [key]).some(k => norm(k) === norm(v));
    if (q.t === 'order') return JSON.stringify(v) === JSON.stringify(key);
    return false;
  }
  return { render, lock, unlock, mark, keyHTML, hl, exHTML, ansText, check };
})();

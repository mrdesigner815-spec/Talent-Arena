/* Talent Arena: question bank editor and AI question helper (teacher page). */
const EDITOR = (() => {
  const { rpc, $, $$, esc, toast, ask } = GQ;
  let tok = () => null, onDone = () => {}, E = null;

  const TYPES = { mcq: 'Choose (A, B, C, D)', tf: 'True or False', type: 'Type the answer', order: 'Put in order' };
  const blank = (t = 'mcq', s = 0) => ({ t, s, time: t === 'order' ? 40 : 30, gold: false, ex: [], q: '', c: t === 'tf' ? ['True', 'False'] : ['', '', '', ''], ans: 0, typed: '', parts: [], expl: '' });

  // ---------- load / save (server <-> editor form) ----------
  function fromServer(T) {
    return {
      id: T.id, title: T.title, used: !!T.used,
      sections: (T.sections || []).map(s => s.t || ''),
      items: T.questions.map((q, i) => {
        const k = T.key[i], it = blank(q.t, q.s || 0);
        Object.assign(it, { time: q.time || 30, gold: !!q.gold, ex: q.ex || [], q: q.q || '', expl: (T.expl || [])[i] || '' });
        if (q.t === 'mcq' || q.t === 'tf') { it.c = q.c.slice(); it.ans = k; }
        if (q.t === 'type') it.typed = (k || []).join(', ');
        if (q.t === 'order') it.parts = (k || []).map(j => q.items[j]);
        return it;
      })
    };
  }
  function shuffledPerm(n) {
    const p = [...Array(n).keys()];
    for (let tries = 0; tries < 10; tries++) {
      for (let i = n - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[p[i], p[j]] = [p[j], p[i]]; }
      if (p.some((v, i) => v !== i)) break;
    }
    return p;
  }
  function toServer() {
    const sections = E.sections.map(t => t.trim()).filter(Boolean);
    if (!sections.length) sections.push('Questions');
    const questions = [], key = [], expl = [];
    E.items.forEach(it => {
      const q = { t: it.t, s: Math.min(it.s, sections.length - 1), q: it.q.trim(), time: +it.time || 30 };
      if (it.gold) q.gold = true;
      const ex = it.ex.map(x => x.trim()).filter(Boolean); if (ex.length) q.ex = ex;
      if (it.t === 'mcq' || it.t === 'tf') { q.c = it.c.map(x => x.trim()); key.push(+it.ans); }
      else if (it.t === 'type') key.push(it.typed.split(/[,\n]/).map(x => x.trim()).filter(Boolean));
      else { const P = it.parts.map(x => x.trim()).filter(Boolean), perm = shuffledPerm(P.length); q.items = perm.map(j => P[j]); key.push(P.map((_, k) => perm.indexOf(k))); }
      questions.push(q); expl.push(it.expl.trim());
    });
    return { sections: sections.map(t => ({ t })), questions, key, expl };
  }
  function problems() {
    const out = [];
    if ((E.title || '').trim().length < 2) out.push('Give the quiz a title.');
    if (!E.items.length) out.push('Add at least one question.');
    E.items.forEach((it, i) => {
      const n = i + 1;
      if (!it.q.trim()) out.push(`Question ${n}: write the question.`);
      if (it.t === 'mcq' && it.c.some(x => !x.trim())) out.push(`Question ${n}: fill every choice or remove the empty one.`);
      if (it.t === 'type' && !it.typed.trim()) out.push(`Question ${n}: write at least one accepted answer.`);
      if (it.t === 'order' && it.parts.map(x => x.trim()).filter(Boolean).length < 2) out.push(`Question ${n}: write 2 or more parts, one per line.`);
    });
    return out;
  }

  // ---------- UI ----------
  function open(T) {
    E = T ? fromServer(T) : { id: null, title: '', used: false, sections: ['Step 1: Look & Notice', 'Step 2: Find the Rule', 'Step 3: Practise', 'Step 4: Challenge'], items: [blank()] };
    render();
  }
  const sel = (opts, v) => opts.map(([k, n]) => `<option value="${esc(k)}" ${String(k) === String(v) ? 'selected' : ''}>${esc(n)}</option>`).join('');
  function qBody(it, i) {
    if (it.t === 'mcq') return `<div class="qe-opts">${it.c.map((c, j) => `<label class="qe-opt ${+it.ans === j ? 'on' : ''}"><input type="radio" name="ans${i}" data-f="ans" value="${j}" ${+it.ans === j ? 'checked' : ''} aria-label="Correct answer ${'ABCDEF'[j]}"><b>${'ABCDEF'[j]}</b><input class="en" data-f="c" data-j="${j}" value="${esc(c)}" placeholder="Choice ${'ABCDEF'[j]}" maxlength="120">${it.c.length > 2 ? `<button type="button" class="qe-x" data-act="delopt" data-j="${j}" aria-label="Remove choice">✕</button>` : ''}</label>`).join('')}
      ${it.c.length < 6 ? '<button type="button" class="btn ghost sm" data-act="addopt">+ Add a choice</button>' : ''}<p class="qe-hint">Tick the circle next to the correct choice.</p></div>`;
    if (it.t === 'tf') return `<div class="qe-opts tf">${['True', 'False'].map((c, j) => `<label class="qe-opt ${+it.ans === j ? 'on' : ''}"><input type="radio" name="ans${i}" data-f="ans" value="${j}" ${+it.ans === j ? 'checked' : ''}><b>${c}</b></label>`).join('')}<p class="qe-hint">Choose the correct answer.</p></div>`;
    if (it.t === 'type') return `<label class="field"><span>Accepted answers (separate with commas)</span><input class="en" data-f="typed" value="${esc(it.typed)}" placeholder="e.g. people, person"></label>`;
    return `<label class="field"><span>Parts in the CORRECT order, one per line (students see them mixed)</span><textarea class="en" rows="4" data-f="parts" placeholder="This is the bag\nwhich\nI bought\nyesterday.">${esc(it.parts.join('\n'))}</textarea></label>`;
  }
  function card(it, i) {
    return `<div class="qe" data-i="${i}">
      <div class="qe-top"><span class="qe-n">${i + 1}</span>
        <select data-f="t" aria-label="Question type">${sel(Object.entries(TYPES), it.t)}</select>
        <select data-f="s" aria-label="Step">${sel(E.sections.map((s, k) => [k, s || 'Step ' + (k + 1)]), it.s)}</select>
        <label class="qe-time">⏱ <input type="number" min="5" max="180" data-f="time" value="${it.time}" aria-label="Seconds"> s</label>
        <label class="qe-gold"><input type="checkbox" data-f="gold" ${it.gold ? 'checked' : ''}> ⭐ Gold ×2</label>
        <span class="grow"></span>
        <button type="button" class="qe-b" data-act="up" title="Move up" aria-label="Move up">↑</button><button type="button" class="qe-b" data-act="down" title="Move down" aria-label="Move down">↓</button>
        <button type="button" class="qe-b" data-act="dup" title="Duplicate" aria-label="Duplicate">⧉</button><button type="button" class="qe-b del" data-act="del" title="Delete" aria-label="Delete question">✕</button></div>
      <label class="field"><span>Examples to notice (optional, one per line, put the key word in [[ ]])</span><textarea class="en" rows="2" data-f="ex" placeholder="The boy [[who]] won the race is my brother.">${esc(it.ex.join('\n'))}</textarea></label>
      <label class="field"><span>Question</span><textarea class="en" rows="2" data-f="q" maxlength="600" placeholder="Write the question...">${esc(it.q)}</textarea></label>
      ${qBody(it, i)}
      <label class="field"><span>💡 Explanation (shown after the answer)</span><textarea class="en" rows="2" data-f="expl" maxlength="600" placeholder="Why is this the answer?">${esc(it.expl)}</textarea></label>
    </div>`;
  }
  function render() {
    const v = $('#vEdit');
    v.innerHTML = `<div class="dhead"><button class="btn ghost sm" type="button" data-act="back">← Back</button>
        <div style="flex:1;min-width:220px"><h1 style="margin:0">${E.id ? '✏️ Edit quiz' : '➕ New quiz'}</h1><span class="muted">${E.items.length} question${E.items.length === 1 ? '' : 's'}</span></div>
        <button class="btn ghost" type="button" data-act="mix">🔀 Mix answer positions</button><button class="btn primary" type="button" data-act="save">💾 Save quiz</button></div>
      ${E.used ? '<p class="qe-note">Students already answered this quiz, so saving makes a new copy. Old results stay as they were.</p>' : ''}
      <section class="card"><div class="grid2"><label class="field"><span>Quiz title</span><input id="qeTitle" maxlength="120" value="${esc(E.title)}" placeholder="e.g. Top Goal 3 · Unit 4"></label>
        <label class="field"><span>Steps (one per line)</span><textarea id="qeSecs" rows="3">${esc(E.sections.join('\n'))}</textarea></label></div></section>
      ${aiPanel()}
      <div id="qeList">${E.items.map(card).join('')}</div>
      <div class="qe-add">${Object.entries(TYPES).map(([k, n]) => `<button class="btn ghost" type="button" data-act="add" data-t="${k}">+ ${n}</button>`).join('')}</div>
      <p class="err" id="qeErr" role="alert"></p>
      <div style="text-align:center;margin:10px 0 30px"><button class="btn primary" type="button" data-act="save" style="font-size:1.15rem">💾 Save quiz</button></div>`;
    bind(v);
    $('#aiFile', v).onchange = ev => { readFiles([...ev.target.files]); ev.target.value = ''; };
  }
  function rerenderList() { $('#qeList').innerHTML = E.items.map(card).join(''); $('#vEdit .dhead .muted').textContent = `${E.items.length} question${E.items.length === 1 ? '' : 's'}`; }

  function bind(v) {
    $('#qeTitle', v).oninput = e => E.title = e.target.value;
    $('#qeSecs', v).oninput = e => { E.sections = e.target.value.split('\n'); };
    $('#qeSecs', v).onchange = () => { E.sections = E.sections.filter(s => s.trim()); if (!E.sections.length) E.sections = ['Questions']; rerenderList(); };
    v.oninput = v.onchange = e => {
      const el = e.target, f = el.dataset.f, box = el.closest('.qe'); if (!f || !box) return;
      const it = E.items[+box.dataset.i];
      if (f === 'q' || f === 'expl' || f === 'typed') it[f] = el.value;
      else if (f === 'ex') it.ex = el.value.split('\n');
      else if (f === 'parts') it.parts = el.value.split('\n');
      else if (f === 'c') it.c[+el.dataset.j] = el.value;
      else if (f === 'time') it.time = el.value;
      else if (f === 'gold') it.gold = el.checked;
      else if (f === 's') it.s = +el.value;
      else if (f === 'ans' && e.type === 'change') { it.ans = +el.value; $$('.qe-opt', box).forEach((l, j) => l.classList.toggle('on', j === it.ans)); }
      else if (f === 't' && e.type === 'change') { const nu = blank(el.value, it.s); nu.q = it.q; nu.ex = it.ex; nu.expl = it.expl; nu.gold = it.gold; E.items[+box.dataset.i] = nu; rerenderList(); }
    };
    v.onclick = async e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const act = b.dataset.act, box = b.closest('.qe'), i = box ? +box.dataset.i : -1;
      if (act === 'back') { if (await ask('Leave the editor?', 'Changes you didn\'t save will be lost.', 'Leave')) onDone(); return; }
      if (act === 'save') return save();
      if (act === 'mix') { mixAll(); rerenderList(); toast('Correct answers are now in mixed positions ✓', 'ok'); return; }
      if (act === 'add') { E.items.push(blank(b.dataset.t, E.items.length ? E.items[E.items.length - 1].s : 0)); rerenderList(); $$('.qe').pop().scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      if (act === 'up' && i > 0) [E.items[i - 1], E.items[i]] = [E.items[i], E.items[i - 1]];
      if (act === 'down' && i < E.items.length - 1) [E.items[i + 1], E.items[i]] = [E.items[i], E.items[i + 1]];
      if (act === 'dup') E.items.splice(i + 1, 0, JSON.parse(JSON.stringify(E.items[i])));
      if (act === 'del') { if (!await ask(`Delete question ${i + 1}?`, '', 'Delete', true)) return; E.items.splice(i, 1); }
      if (act === 'addopt') E.items[i].c.push('');
      if (act === 'delopt') { const it = E.items[i], j = +b.dataset.j; it.c.splice(j, 1); if (+it.ans === j) it.ans = 0; else if (+it.ans > j) it.ans--; }
      if (['up', 'down', 'dup', 'del', 'addopt', 'delopt'].includes(act)) rerenderList();
      if (act.startsWith('ai')) aiAction(act, b);
    };
  }
  function mixAll() {
    E.items.forEach(it => {
      if (it.t !== 'mcq') return;
      const right = it.c[+it.ans], perm = shuffledPerm(it.c.length);
      it.c = perm.map(j => it.c[j]); it.ans = it.c.indexOf(right);
    });
  }
  async function save() {
    const errs = problems();
    $('#qeErr').innerHTML = errs.length ? errs.slice(0, 6).map(esc).join('<br>') : '';
    if (errs.length) return $('#qeErr').scrollIntoView({ behavior: 'smooth', block: 'center' });
    const S = toServer();
    $$('[data-act=save]').forEach(b => b.disabled = true);
    try {
      const r = await rpc('ta_admin_test_save', { p_tok: tok(), p_test: E.id, p_title: E.title, p_sections: S.sections, p_questions: S.questions, p_key: S.key, p_expl: S.expl });
      toast(r.copied ? 'Saved as a new copy ✓' : 'Quiz saved ✓', 'ok');
      onDone(r.id);
    } catch (err) { $('#qeErr').textContent = err.message; }
    finally { $$('[data-act=save]').forEach(b => b.disabled = false); }
  }

  // ---------- AI helper ----------
  function aiPanel() {
    return `<details class="card ai" id="aiBox"><summary><span class="ai-ic">✨</span><b>AI question helper</b><small>Describe the lesson, copy the prompt to an AI, paste its answer back here, and the questions are added for you.</small></summary>
      <div class="grid2">
        <label class="field"><span>Lesson or topic</span><input id="aiTopic" placeholder="e.g. Top Goal 3, Unit 4: comparatives"></label>
        <label class="field"><span>Students</span><select id="aiLevel">${sel([['Grade 5 (A1-A2)', 'Grade 5'], ['Grade 6 (A2)', 'Grade 6'], ['Grade 7 (A2-B1)', 'Grade 7'], ['Grade 8 (B1)', 'Grade 8']], 'Grade 6 (A2)')}</select></label>
        <label class="field"><span>How many questions</span><input id="aiNum" type="number" min="3" max="40" value="10"></label>
        <label class="field"><span>Approach</span><select id="aiWay">${sel([['guided', 'Guided discovery (notice, find the rule, practise)'], ['practice', 'Practice and review'], ['reading', 'Reading comprehension'], ['vocab', 'Vocabulary']], 'guided')}</select></label>
      </div>
      <div class="field"><span>Question types</span><div class="ai-types">${Object.entries(TYPES).map(([k, n]) => `<label><input type="checkbox" class="aiT" value="${k}" checked> ${n}</label>`).join('')}</div></div>
      <div class="ai-file"><label class="btn navy" for="aiFile">📎 Add file or image</label><input type="file" id="aiFile" accept="image/*,application/pdf" multiple hidden>
        <span class="muted">A photo or screenshot of a book page, or a PDF. The page reads the words in it and puts them in the box below.</span>
        <div class="ai-prog hidden" id="aiProg"><i></i><span></span></div><div class="ai-thumbs" id="aiThumbs"></div></div>
      <label class="field"><span>Lesson text, words or rules from the book (filled from your file, or paste it here)</span><textarea id="aiText" rows="5" placeholder="Paste the vocabulary list, grammar box or reading text here..."></textarea></label>
      <div class="ai-steps"><button class="btn primary" type="button" data-act="aicopy">1. Copy the prompt</button>
        <a class="btn ghost" href="https://claude.ai/new" target="_blank" rel="noopener">2. Open Claude ↗</a><span class="muted">Paste the prompt there, then copy the whole answer.</span></div>
      <label class="field"><span>3. Paste the AI's answer here</span><textarea id="aiPaste" rows="5" class="en" placeholder='[{"type":"mcq", ...}]'></textarea></label>
      <button class="btn primary" type="button" data-act="aiadd">4. Add these questions</button> <span class="muted" id="aiMsg"></span>
    </details>`;
  }
  function prompt() {
    const types = $$('.aiT').filter(x => x.checked).map(x => x.value); const ty = types.length ? types : ['mcq'];
    const way = $('#aiWay').value, n = Math.max(3, Math.min(40, +$('#aiNum').value || 10)), text = $('#aiText').value.trim();
    const wayTxt = {
      guided: 'Use a guided discovery / inquiry-based approach in 4 steps: "Step 1: Look & Notice" (show 2-3 example sentences with the key word marked like [[word]], and ask what students notice), "Step 2: Find the Rule" (students infer the rule), "Step 3: Practise" (apply the rule in new sentences), "Step 4: Challenge" (harder questions). Most questions in steps 1-2 should include "examples".',
      practice: 'Use mixed practice and review questions, from easy to harder. Steps: "Practise", "Challenge".',
      reading: 'Write a short reading text inside the examples of the first questions where needed, then comprehension questions. Steps: "Read & Notice", "Understand", "Think".',
      vocab: 'Focus on the unit vocabulary: meaning, use in sentences, spelling. Steps: "Words", "Use", "Challenge".'
    }[way];
    return `You are an expert ESL teacher writing a quiz for ${$('#aiLevel').value} students in a Saudi school.
Topic: ${$('#aiTopic').value.trim() || '(write the lesson topic)'}
Number of questions: exactly ${n}
${wayTxt}
Allowed question types: ${ty.join(', ')} (mcq = 4 choices, tf = true/false, type = one word or short phrase typed by the student, order = put 3-6 sentence parts in order).
Rules: simple clear English for young learners; one correct answer only; vary which choice is correct (do NOT always use the first choice); mark the key word in examples with [[ ]]; give a one or two sentence explanation in simple English; mark 1 or 2 important questions as "gold": true.
${text ? `Use ONLY this lesson content from the book (it may come from a photo, so ignore small reading mistakes):\n"""\n${text}\n"""\n` : ''}
Answer with ONLY a JSON array, no other text, in this exact format:
[
 {"type":"mcq","step":"Step 1: Look & Notice","examples":["The boy [[who]] won is my brother."],"question":"WHO talks about:","options":["things","places","times","people"],"answer":3,"explanation":"...","gold":false},
 {"type":"tf","step":"...","question":"...","answer":true,"explanation":"..."},
 {"type":"type","step":"...","question":"We use WHO for ______.","answer":["people","person"],"explanation":"..."},
 {"type":"order","step":"...","question":"Put the parts in order.","parts":["This is the bag","which","I bought","yesterday."],"explanation":"..."}
]
("answer" for mcq is the 0-based index of the correct option; "parts" for order are in the CORRECT order.)`;
  }
  function parseAI(raw) {
    let s = raw.trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim();
    const a = s.indexOf('['), b = s.lastIndexOf(']'); if (a < 0 || b < a) throw new Error('No question list found. Copy the whole answer from the AI.');
    const arr = JSON.parse(s.slice(a, b + 1)); if (!Array.isArray(arr) || !arr.length) throw new Error('The answer has no questions.');
    const out = [];
    arr.forEach(o => {
      if (!o || typeof o !== 'object') return;
      const t = ({ mcq: 'mcq', multiple: 'mcq', tf: 'tf', truefalse: 'tf', type: 'type', typing: 'type', order: 'order' })[String(o.type || 'mcq').toLowerCase().replace(/[^a-z]/g, '')] || 'mcq';
      let s = 0; const step = String(o.step || '').trim();
      if (step) { s = E.sections.findIndex(x => x.trim().toLowerCase() === step.toLowerCase()); if (s < 0) { E.sections.push(step); s = E.sections.length - 1; } }
      const it = blank(t, s);
      it.q = String(o.question || '').trim(); it.expl = String(o.explanation || '').trim(); it.gold = !!o.gold;
      it.ex = Array.isArray(o.examples) ? o.examples.map(String) : [];
      if (o.time) it.time = Math.max(5, Math.min(180, +o.time || 30));
      if (t === 'mcq') { it.c = (Array.isArray(o.options) ? o.options : []).map(String).slice(0, 6); while (it.c.length < 2) it.c.push(''); it.ans = typeof o.answer === 'number' ? o.answer : Math.max(0, it.c.findIndex(c => c.trim().toLowerCase() === String(o.answer).trim().toLowerCase())); if (!(it.ans >= 0 && it.ans < it.c.length)) it.ans = 0; }
      if (t === 'tf') { it.ans = (o.answer === false || /^f/i.test(String(o.answer))) ? 1 : 0; }
      if (t === 'type') it.typed = (Array.isArray(o.answer) ? o.answer : [o.answer]).filter(x => x != null).map(String).join(', ');
      if (t === 'order') it.parts = (Array.isArray(o.parts) ? o.parts : Array.isArray(o.answer) ? o.answer : []).map(String);
      if (it.q) out.push(it);
    });
    if (!out.length) throw new Error('No questions could be read from the answer.');
    return out;
  }
  // ---------- read a book page from a photo or PDF (all in the browser, free, no key) ----------
  const loadJS = src => new Promise((res, rej) => { if (document.querySelector(`script[src="${src}"]`)) return res(); const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load the reading tool. Check the internet.')); document.head.appendChild(s); });
  const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js';
  function progress(msg, p) {
    const box = $('#aiProg'); if (!box) return;
    box.classList.toggle('hidden', msg == null); if (msg == null) return;
    $('span', box).textContent = msg; $('i', box).style.width = Math.round((p || 0) * 100) + '%';
  }
  let ocrWorker = null;
  async function ocr(img, label) {
    await loadJS(TESS);
    if (!ocrWorker) ocrWorker = await Tesseract.createWorker('eng', 1, { logger: m => { if (m.status === 'recognizing text') progress(`Reading ${label}...`, m.progress); } });
    const r = await ocrWorker.recognize(img);
    return (r.data.text || '').trim();
  }
  async function readPDF(file) {
    await loadJS(PDFJS);
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
    const doc = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
    const n = Math.min(doc.numPages, 12), out = [];
    if (doc.numPages > 12) toast(`Only the first 12 pages are read. Send the unit's pages alone for best results.`);
    for (let i = 1; i <= n; i++) {
      progress(`Reading page ${i} of ${n}...`, (i - 1) / n);
      const page = await doc.getPage(i);
      let txt = (await page.getTextContent()).items.map(x => x.str).join(' ').replace(/\s+/g, ' ').trim();
      if (txt.length < 40) {
        const vp = page.getViewport({ scale: 2 }), cv = document.createElement('canvas');
        cv.width = vp.width; cv.height = vp.height;
        await page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
        txt = await ocr(cv, `page ${i} of ${n}`);
      }
      if (txt) out.push(`[Page ${i}]\n${txt}`);
    }
    return out.join('\n\n');
  }
  async function readFiles(files) {
    if (!files.length) return;
    const box = $('#aiText'), thumbs = $('#aiThumbs');
    $('#aiMsg').textContent = '';
    try {
      for (const f of files) {
        if (f.size > 40 * 1024 * 1024) { toast(`${f.name} is too big (40 MB max).`, 'bad'); continue; }
        const isPDF = f.type === 'application/pdf' || /\.pdf$/i.test(f.name), isImg = f.type.startsWith('image/');
        if (!isPDF && !isImg) { toast(`${f.name}: use a photo or a PDF.`, 'bad'); continue; }
        thumbs.insertAdjacentHTML('beforeend', isImg ? `<img alt="" src="${URL.createObjectURL(f)}">` : `<span class="pdfchip">📄 ${esc(f.name)}</span>`);
        progress(`Reading ${f.name}...`, 0);
        const txt = isPDF ? await readPDF(f) : await ocr(f, f.name);
        if (txt) box.value = (box.value.trim() ? box.value.trim() + '\n\n' : '') + txt;
      }
      progress(null);
      $('#aiMsg').textContent = box.value.trim() ? '✓ The page is read. Check the text in the box, then press "1. Copy the prompt".' : '✗ No words were found. Try a clearer, closer photo.';
      FUN.sfx('ok');
    } catch (err) { progress(null); toast(err.message || 'Could not read the file.', 'bad'); }
  }

  async function aiAction(act) {
    if (act === 'aicopy') {
      const p = prompt();
      try { await navigator.clipboard.writeText(p); toast('Prompt copied ✓ Paste it into Claude', 'ok'); }
      catch (_) { const t = $('#aiPaste'); t.value = p; t.select(); toast('Copy the prompt from the box below', 'bad'); }
      return;
    }
    if (act === 'aiadd') {
      try {
        const qs = parseAI($('#aiPaste').value);
        // drop the empty starter question
        if (E.items.length === 1 && !E.items[0].q.trim()) E.items = [];
        const start = E.items.length; E.items.push(...qs);
        E.items.slice(start).forEach(it => { if (it.t === 'mcq') { const right = it.c[it.ans], perm = shuffledPerm(it.c.length); it.c = perm.map(j => it.c[j]); it.ans = it.c.indexOf(right); } });
        $('#qeSecs').value = E.sections.join('\n');
        $('#aiPaste').value = ''; $('#aiMsg').textContent = `✓ ${qs.length} questions added. Check them below, then save.`;
        rerenderList(); FUN.sfx('ok');
      } catch (err) { $('#aiMsg').textContent = '✗ ' + (err instanceof SyntaxError ? 'The answer is not in the right format. Copy the whole answer from the AI, starting with [' : err.message); }
    }
  }

  return { init(getTok, done) { tok = getTok; onDone = done; }, open, _parse: parseAI, _toServer: () => toServer(), _set: x => { E = x; } };
})();

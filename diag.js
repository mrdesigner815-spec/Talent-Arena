/* Talent Arena · Excel export with a Diagnostic analysis chart tab.
   build(ExcelJS, makeCanvas, D, T) returns an ExcelJS workbook.
   D = dashboard data (session, total, players with ans), T = ta_admin_tags (sections, tags, qs, title). */
(function (root) {
  const LEVELS = [
    { min: 80, name: 'Mastered', fill: 'FFC8E6C9', bar: '#43a047' },
    { min: 60, name: 'Developing', fill: 'FFFFE0B2', bar: '#fb8c00' },
    { min: 0, name: 'Needs support', fill: 'FFFFCDD2', bar: '#e53935' }
  ];
  const level = p => LEVELS.find(l => p >= l.min);
  const UNIT_ORDER = ['Welcome Unit', 'Unit 1', 'Unit 2', 'Unit 3', 'Unit 4', 'All units'];
  const SKILL_ORDER = ['Vocabulary', 'Grammar', 'Spelling', 'Sentence order', 'Writing', 'Reading'];
  const sortBy = order => (a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  };
  const mmss = s => s == null ? '' : `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  function tagsFor(D, T) {
    const n = D.total, secs = (T && T.sections) || D.sections || [];
    const out = [];
    for (let i = 0; i < n; i++) {
      const t = T && T.tags && T.tags[i];
      if (t) out.push({ u: t.u, k: t.k });
      else out.push({ u: 'All questions', k: (secs[i] && secs[i].t) || 'Questions' });
    }
    return out;
  }

  // per player stats
  function analyse(D, T) {
    const tags = tagsFor(D, T);
    const first = f => [...new Set(tags.map(t => t[f]))];
    const units = first('u').sort(sortBy([...UNIT_ORDER, ...first('u')]));
    const skills = first('k').sort(sortBy([...SKILL_ORDER, ...first('k')]));
    const unitsShown = units.length > 1 ? units : [];
    const players = D.players.map(p => {
      const by = (field, list) => {
        const r = {};
        list.forEach(name => {
          const idx = tags.map((t, i) => t[field] === name ? i : -1).filter(i => i >= 0);
          const ok = idx.filter(i => p.ans[String(i)] === true).length;
          r[name] = { n: idx.length, ok, pct: idx.length ? Math.round(ok / idx.length * 100) : 0 };
        });
        return r;
      };
      const wrong = [], skipped = [];
      for (let i = 0; i < D.total; i++) {
        const a = p.ans[String(i)];
        if (a === false) wrong.push(i + 1); else if (a !== true) skipped.push(i + 1);
      }
      return { p, unit: by('u', units), skill: by('k', skills), wrong, skipped, pct: Math.round(p.score / D.total * 100) };
    });
    const started = players.filter(x => x.p.started);
    const avg = (field, name) => started.length ? Math.round(started.reduce((s, x) => s + x[field][name].pct, 0) / started.length) : 0;
    const cls = {
      unit: Object.fromEntries(units.map(u => [u, { n: tags.filter(t => t.u === u).length, pct: avg('unit', u) }])),
      skill: Object.fromEntries(skills.map(k => [k, { n: tags.filter(t => t.k === k).length, pct: avg('skill', k) }])),
      score: started.length ? Math.round(started.reduce((s, x) => s + x.pct, 0) / started.length) : 0,
      started: started.length
    };
    // questions most of the class missed
    const qmiss = [];
    for (let i = 0; i < D.total; i++) {
      const tried = started.filter(x => x.p.ans[String(i)] !== undefined);
      const bad = started.filter(x => x.p.ans[String(i)] !== true).length;
      if (started.length) qmiss.push({ q: i + 1, pct: Math.round(bad / started.length * 100), tried: tried.length, tag: tags[i] });
    }
    qmiss.sort((a, b) => b.pct - a.pct || a.q - b.q);
    return { tags, units, unitsShown, skills, players, cls, qmiss };
  }

  // a horizontal bar chart drawn on a canvas, returned as base64 PNG
  function barChart(makeCanvas, title, rows, w) {
    const rowH = 30, top = 46, left = 170, right = 60, h = top + rows.length * rowH + 30;
    const c = makeCanvas(w, h), g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#1a237e'; g.font = 'bold 17px Arial'; g.textBaseline = 'middle';
    g.fillText(title, 12, 22);
    const span = w - left - right;
    // grid
    g.strokeStyle = '#e0e0e0'; g.lineWidth = 1; g.font = '11px Arial'; g.fillStyle = '#757575';
    [0, 20, 40, 60, 80, 100].forEach(v => {
      const x = left + span * v / 100;
      g.beginPath(); g.moveTo(x, top - 4); g.lineTo(x, top + rows.length * rowH); g.stroke();
      g.fillText(v + '%', x - 10, top + rows.length * rowH + 14);
    });
    // 60% line
    g.strokeStyle = '#9e9e9e'; g.setLineDash([5, 4]);
    const x60 = left + span * 0.6; g.beginPath(); g.moveTo(x60, top - 4); g.lineTo(x60, top + rows.length * rowH); g.stroke(); g.setLineDash([]);
    rows.forEach((r, i) => {
      const y = top + i * rowH;
      g.fillStyle = '#212121'; g.font = '14px Arial'; g.textAlign = 'right';
      g.fillText(r.label, left - 10, y + rowH / 2); g.textAlign = 'left';
      g.fillStyle = '#f5f5f5'; g.fillRect(left, y + 6, span, rowH - 12);
      g.fillStyle = r.color || level(r.pct).bar; g.fillRect(left, y + 6, Math.max(2, span * r.pct / 100), rowH - 12);
      g.fillStyle = '#212121'; g.font = 'bold 13px Arial';
      g.fillText(r.pct + '%', left + span * r.pct / 100 + 6, y + rowH / 2);
    });
    return { b64: c.toDataURL('image/png').split(',')[1], w, h };
  }

  const thin = { style: 'thin', color: { argb: 'FFBDBDBD' } };
  const box = { top: thin, left: thin, bottom: thin, right: thin };
  function head(cell) { cell.font = { bold: true, color: { argb: 'FFFFFFFF' } }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF3949AB' } }; cell.alignment = { vertical: 'middle', horizontal: 'center', wrapText: true }; cell.border = box; }
  function pctCell(cell, p) { cell.value = p / 100; cell.numFmt = '0%'; cell.alignment = { horizontal: 'center' }; cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: level(p).fill } }; cell.border = box; }

  function build(ExcelJS, makeCanvas, D, T) {
    const wb = new ExcelJS.Workbook();
    wb.creator = 'Talent Arena';
    addChallenge(wb, makeCanvas, D, T, 'Results', 'Diagnostic analysis chart');
    wb.views = [{ activeTab: 1 }];
    return wb;
  }

  function addChallenge(wb, makeCanvas, D, T, resName, diagName) {
    const A = analyse(D, T);
    const cls = D.session.class_name || '';
    const title = (T && T.title) || D.session.title || 'Challenge';
    const date = new Date().toISOString().slice(0, 10);

    // ---- Results (same columns as before)
    const R = wb.addWorksheet(resName);
    const cols = ['Rank', 'Name', 'Class', 'Score', 'Out of', 'Percent %', 'Points', 'Answered', 'Time', 'Status'];
    for (let q = 0; q < D.total; q++) cols.push('Q' + (q + 1));
    R.addRow(cols).eachCell(head);
    D.players.forEach((p, i) => {
      const row = [i + 1, p.name, cls, p.score, D.total, Math.round(p.score / D.total * 100), p.points || 0, p.answered,
        p.secs != null ? mmss(p.fsecs ?? p.secs) : '', p.finished ? 'Finished' : p.started ? 'Not finished' : 'Not started'];
      for (let q = 0; q < D.total; q++) { const a = p.ans[String(q)]; row.push(a === true ? '✓' : a === false ? '✗' : '-'); }
      R.addRow(row);
    });
    [7, 24, 7, 7, 6, 9, 9, 10, 8, 12].forEach((w, i) => R.getColumn(i + 1).width = w);
    for (let q = 0; q < D.total; q++) R.getColumn(11 + q).width = 5;
    R.views = [{ state: 'frozen', xSplit: 2, ySplit: 1 }];
    R.pageSetup = { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 };

    // ---- Diagnostic analysis chart
    const S = wb.addWorksheet(diagName, { properties: { tabColor: { argb: 'FF3949AB' } },
      pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9, margins: { left: 0.3, right: 0.3, top: 0.4, bottom: 0.4, header: 0.2, footer: 0.2 } } });
    S.getColumn(1).width = 26;
    for (let c = 2; c <= 16; c++) S.getColumn(c).width = 13;
    let r = 1;
    const put = (row, col, v, style) => { const c = S.getCell(row, col); c.value = v; if (style) Object.assign(c, style); return c; };
    put(r, 1, `Diagnostic analysis · ${title}`, { font: { bold: true, size: 16, color: { argb: 'FF1A237E' } } });
    r++;
    put(r, 1, `Class ${cls || '-'} · Code ${D.session.code} · ${date} · ${A.cls.started} of ${D.players.length} students started · Class average ${A.cls.score}%`, { font: { italic: true, color: { argb: 'FF616161' } } });
    r++;
    put(r, 1, 'Levels: 80% and more = Mastered · 60% to 79% = Developing · under 60% = Needs support. Unanswered questions count as not correct.', { font: { size: 9, color: { argb: 'FF757575' } } });
    r += 2;

    // class summary tables + charts
    put(r, 1, 'Class summary', { font: { bold: true, size: 13, color: { argb: 'FF3949AB' } } }); r++;
    const tblTop = r;
    const table = (label, obj, order) => {
      ['' + label, 'Questions', 'Class average', 'Level'].forEach((h, i) => head(S.getCell(r, 1 + i)));
      S.getCell(r, 1).value = label; S.getCell(r, 2).value = 'Questions'; S.getCell(r, 3).value = 'Class average'; S.getCell(r, 4).value = 'Level';
      r++;
      order.forEach(name => {
        const v = obj[name];
        put(r, 1, name).border = box;
        const q = put(r, 2, v.n); q.alignment = { horizontal: 'center' }; q.border = box;
        pctCell(S.getCell(r, 3), v.pct);
        const l = put(r, 4, level(v.pct).name); l.border = box; l.alignment = { horizontal: 'center' };
        r++;
      });
      r++;
    };
    table(T && T.tags ? 'Unit' : 'Part', A.cls.unit, A.units);
    table('Skill', A.cls.skill, A.skills);
    const chartW = 560;
    const c1 = barChart(makeCanvas, 'Class average by unit', A.units.map(u => ({ label: u, pct: A.cls.unit[u].pct })), chartW);
    const c2 = barChart(makeCanvas, 'Class average by skill', A.skills.map(k => ({ label: k, pct: A.cls.skill[k].pct })), chartW);
    S.addImage(wb.addImage({ base64: c1.b64, extension: 'png' }), { tl: { col: 5.2, row: tblTop - 1 }, ext: { width: c1.w, height: c1.h } });
    S.addImage(wb.addImage({ base64: c2.b64, extension: 'png' }), { tl: { col: 5.2, row: tblTop - 1 + Math.ceil(c1.h / 20) + 1 }, ext: { width: c2.w, height: c2.h } });
    r = Math.max(r, tblTop + Math.ceil((c1.h + c2.h) / 20) + 3);

    // hardest questions
    const hard = A.qmiss.filter(x => x.pct >= 50).slice(0, 10);
    put(r, 1, 'Questions most of the class got wrong', { font: { bold: true, size: 13, color: { argb: 'FF3949AB' } } }); r++;
    if (!hard.length) { put(r, 1, 'None: more than half the class got every question right.'); r += 2; }
    else {
      ['Question', 'Not correct', 'Unit', 'Skill'].forEach((h, i) => { const c = S.getCell(r, 1 + i); c.value = h; head(c); });
      S.getCell(r, 5).value = 'Question text'; head(S.getCell(r, 5)); S.mergeCells(r, 5, r, 12); r++;
      hard.forEach(x => {
        put(r, 1, 'Q' + x.q).border = box;
        const c = S.getCell(r, 2); c.value = x.pct / 100; c.numFmt = '0%'; c.alignment = { horizontal: 'center' }; c.border = box;
        c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: level(100 - x.pct).fill } };
        put(r, 3, x.tag.u).border = box; put(r, 4, x.tag.k).border = box;
        put(r, 5, (T && T.qs && T.qs[x.q - 1]) || '', { font: { size: 10 } }); S.mergeCells(r, 5, r, 12);
        r++;
      });
      r++;
    }

    // student table
    put(r, 1, 'Each student at a glance', { font: { bold: true, size: 13, color: { argb: 'FF3949AB' } } }); r++;
    const U = A.unitsShown;
    const hdr = ['Name', 'Score', ...U, ...A.skills, 'Needs study'];
    hdr.forEach((h, i) => { const c = S.getCell(r, 1 + i); c.value = h; head(c); });
    S.getRow(r).height = 30; r++;
    const needs = x => x.p.started ? [...A.unitsShown.filter(u => x.unit[u].pct < 60 && u !== 'All units'), ...A.skills.filter(k => x.skill[k].pct < 60)] : null;
    A.players.forEach(x => {
      put(r, 1, x.p.name).border = box;
      S.getRow(r).height = 18;
      if (!x.p.started) { put(r, 2, 'Not started', { font: { italic: true, color: { argb: 'FF9E9E9E' } } }); r++; return; }
      pctCell(S.getCell(r, 2), x.pct);
      U.forEach((u, i) => pctCell(S.getCell(r, 3 + i), x.unit[u].pct));
      A.skills.forEach((k, i) => pctCell(S.getCell(r, 3 + U.length + i), x.skill[k].pct));
      const n = needs(x);
      const c = put(r, 3 + U.length + A.skills.length, n.length ? n.join(', ') : 'Nothing below 60%');
      c.border = box; c.alignment = { wrapText: true, vertical: 'middle' };
      S.getRow(r).height = Math.max(18, 15 * Math.ceil(String(c.value).length / 44) + 3);
      r++;
    });
    S.getColumn(3 + U.length + A.skills.length).width = 40;
    r += 2;

    // one card per student
    put(r, 1, 'Student reports', { font: { bold: true, size: 13, color: { argb: 'FF3949AB' } } }); r++;
    A.players.forEach(x => {
      if (!x.p.started) return;
      const rows = [...A.unitsShown.map(u => ({ label: u, pct: x.unit[u].pct })), ...A.skills.map(k => ({ label: k, pct: x.skill[k].pct }))];
      const ch = barChart(makeCanvas, `${x.p.name}: results by ${A.unitsShown.length ? 'unit and skill' : 'skill'}`, rows, 520);
      const rowsNeeded = Math.max(6, Math.ceil(ch.h / 24));
      const start = r;
      for (let k = 0; k < rowsNeeded + 1; k++) S.getRow(start + k).height = 18;
      const bar = put(r, 1, `${x.p.name} · ${x.p.score}/${D.total} (${x.pct}%) · ${level(x.pct).name}`);
      for (let c = 1; c <= 5; c++) S.getCell(r, c).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF3949AB' } };
      bar.font = { bold: true, size: 12, color: { argb: 'FFFFFFFF' } };
      S.addImage(wb.addImage({ base64: ch.b64, extension: 'png' }), { tl: { col: 5.15, row: start - 1 }, ext: { width: ch.w, height: ch.h }, editAs: 'oneCell' });
      r++;
      const strong = [...A.unitsShown.filter(u => x.unit[u].pct >= 80 && u !== 'All units'), ...A.skills.filter(k => x.skill[k].pct >= 80)];
      const n = needs(x);
      const lines = [
        ['Strong in', strong.length ? strong.join(', ') : '-'],
        ['Needs study', n.length ? n.join(', ') : 'Nothing below 60%'],
        ['Questions to review', x.wrong.length ? x.wrong.map(q => 'Q' + q).join(', ') : 'None'],
        ['Not answered', x.skipped.length ? x.skipped.map(q => 'Q' + q).join(', ') : 'None'],
        ['Time', x.p.secs != null ? mmss(x.p.fsecs ?? x.p.secs) + (x.p.finished ? '' : ' (not finished)') : '-']
      ];
      lines.forEach(([k, v]) => {
        put(r, 1, k, { font: { bold: true } });
        const c = put(r, 2, v); c.alignment = { wrapText: true, vertical: 'top' }; S.mergeCells(r, 2, r, 5);
        if (k === 'Needs study' && n.length) c.font = { bold: true, color: { argb: 'FFC62828' } };
        S.getRow(r).height = Math.max(18, 15 * Math.ceil(v.length / 52) + 3);
        r++;
      });
      r = Math.max(r, start + rowsNeeded) + 2;
    });
    return A;
  }

  // ---------- one KPI workbook for many challenges
  const safeName = n => n.replace(/[\[\]:*?\/\\]/g, ' ').slice(0, 31);
  function buildKPI(ExcelJS, makeCanvas, list) {
    const wb = new ExcelJS.Workbook(); wb.creator = 'Talent Arena';
    const K = wb.addWorksheet('KPI Dashboard', { properties: { tabColor: { argb: 'FF1A237E' } },
      pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
    const ST = wb.addWorksheet('Students', { properties: { tabColor: { argb: 'FF00897B' } },
      pageSetup: { orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9 } });
    const rows = [];
    const used = new Set();
    list.forEach(({ D, T }) => {
      const cls = D.session.class_name || 'No class';
      let base = `${cls} ${D.session.code}`; let b = base, i = 2; while (used.has(b)) b = base + ' ' + i++; used.add(b);
      const resName = safeName(b + ' Results'), diagName = safeName(b + ' Diagnostic');
      const A = addChallenge(wb, makeCanvas, D, T, resName, diagName);
      const st = A.players.filter(x => x.p.started);
      const pcts = st.map(x => x.pct);
      const weakest = [...A.unitsShown.filter(u => u !== 'All units').map(u => [u, A.cls.unit[u].pct]), ...A.skills.map(k => [k, A.cls.skill[k].pct])].sort((a, c) => a[1] - c[1])[0];
      rows.push({ D, T, A, cls, resName, diagName, st, pcts,
        date: D.session.created_at ? String(D.session.created_at).slice(0, 10) : '',
        title: (T && T.title) || D.session.title || '',
        avg: A.cls.score, hi: pcts.length ? Math.max(...pcts) : 0, lo: pcts.length ? Math.min(...pcts) : 0,
        mastered: st.filter(x => x.pct >= 80).length, dev: st.filter(x => x.pct >= 60 && x.pct < 80).length, needs: st.filter(x => x.pct < 60).length,
        finished: D.players.filter(p => p.finished).length, weakest });
    });

    // ---- KPI Dashboard
    [24, 34, 10, 12, 10, 10, 10, 11, 10, 10, 12, 13, 26, 12, 12].forEach((w, i) => K.getColumn(i + 1).width = w);
    let r = 1;
    const put = (row, col, v, style) => { const c = K.getCell(row, col); c.value = v; if (style) Object.assign(c, style); return c; };
    put(r, 1, 'Talent Arena · KPI Dashboard', { font: { bold: true, size: 18, color: { argb: 'FF1A237E' } } }); r++;
    put(r, 1, `Made ${new Date().toISOString().slice(0, 10)} · ${rows.length} challenges · Use the tabs at the bottom, or the links in the table, to open each challenge.`, { font: { italic: true, color: { argb: 'FF616161' } } }); r += 2;
    const all = rows.flatMap(x => x.pcts);
    const attempts = all.length;
    const avgAll = attempts ? Math.round(all.reduce((a, c) => a + c, 0) / attempts) : 0;
    const mAll = all.filter(p => p >= 80).length, nAll = all.filter(p => p < 60).length;
    const tiles = [['Challenges', rows.length, null], ['Student attempts', attempts, null], ['Average score', avgAll, '%'],
      ['Mastered (80%+)', attempts ? Math.round(mAll / attempts * 100) : 0, '%'], ['Needs support (<60%)', attempts ? Math.round(nAll / attempts * 100) : 0, '%']];
    const tileCols = [1, 2, 4, 7, 11];
    tiles.forEach(([lab, v, unit], i) => {
      const c0 = tileCols[i], c1 = (tileCols[i + 1] || 14) - 1;
      K.mergeCells(r, c0, r, c1); K.mergeCells(r + 1, c0, r + 1, c1);
      const a = K.getCell(r, c0); a.value = lab; a.font = { bold: true, color: { argb: 'FFFFFFFF' } }; a.alignment = { horizontal: 'center' };
      a.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: ['FF3949AB', 'FF00897B', 'FF5E35B1', 'FF43A047', 'FFE53935'][i] } };
      const b = K.getCell(r + 1, c0); b.value = unit ? v / 100 : v; if (unit) b.numFmt = '0%';
      b.font = { bold: true, size: 20, color: { argb: 'FF212121' } }; b.alignment = { horizontal: 'center', vertical: 'middle' };
      b.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF5F5F5' } }; b.border = box;
    });
    K.getRow(r + 1).height = 34; r += 3;

    put(r, 1, 'Every challenge', { font: { bold: true, size: 13, color: { argb: 'FF3949AB' } } }); r++;
    const H = ['Class', 'Challenge', 'Code', 'Date', 'Questions', 'Started', 'Finished', 'Average', 'Highest', 'Lowest', 'Mastered', 'Needs support', 'Weakest area', 'Results', 'Diagnostic'];
    H.forEach((h, i) => { const c = K.getCell(r, i + 1); c.value = h; head(c); }); K.getRow(r).height = 28; r++;
    rows.forEach(x => {
      const vals = [x.cls, x.title, x.D.session.code, x.date, x.D.total, x.st.length, x.finished];
      vals.forEach((v, i) => { const c = put(r, i + 1, v); c.border = box; c.alignment = { vertical: 'middle', wrapText: i === 1, horizontal: i > 1 ? 'center' : 'left' }; });
      pctCell(K.getCell(r, 8), x.avg); pctCell(K.getCell(r, 9), x.hi); pctCell(K.getCell(r, 10), x.lo);
      [[11, x.mastered], [12, x.needs]].forEach(([c, v]) => { const cc = put(r, c, `${v} of ${x.st.length}`); cc.border = box; cc.alignment = { horizontal: 'center' }; });
      const w = put(r, 13, x.weakest ? `${x.weakest[0]} (${x.weakest[1]}%)` : '-'); w.border = box;
      [[14, x.resName], [15, x.diagName]].forEach(([c, n]) => { const cc = put(r, c, { text: 'Open ›', hyperlink: `#'${n}'!A1` }); cc.font = { color: { argb: 'FF1565C0' }, underline: true }; cc.border = box; cc.alignment = { horizontal: 'center' }; });
      K.getRow(r).height = 30; r++;
    });
    r++;

    // by class
    const classes = [...new Set(rows.map(x => x.cls))].sort();
    put(r, 1, 'Each class', { font: { bold: true, size: 13, color: { argb: 'FF3949AB' } } }); r++;
    const tableTop = r;
    ['Class', 'Challenges', 'Attempts', 'Average', 'Mastered', 'Needs support'].forEach((h, i) => { const c = K.getCell(r, [1, 2, 3, 4, 5, 6][i]); c.value = h; head(c); }); r++;
    const byClass = classes.map(c => {
      const rs = rows.filter(x => x.cls === c), ps = rs.flatMap(x => x.pcts);
      return { c, n: rs.length, att: ps.length, avg: ps.length ? Math.round(ps.reduce((a, b) => a + b, 0) / ps.length) : 0,
        m: ps.filter(p => p >= 80).length, nd: ps.filter(p => p < 60).length };
    });
    byClass.forEach(x => {
      [x.c, x.n, x.att].forEach((v, i) => { const c = put(r, i + 1, v); c.border = box; c.alignment = { horizontal: i ? 'center' : 'left' }; });
      pctCell(K.getCell(r, 4), x.avg);
      [[5, x.m], [6, x.nd]].forEach(([c, v]) => { const cc = put(r, c, `${v} of ${x.att}`); cc.border = box; cc.alignment = { horizontal: 'center' }; });
      r++;
    });
    r += 2;
    // charts
    const chartTop = r;
    const c1 = barChart(makeCanvas, 'Average score by challenge', rows.map(x => ({ label: `${x.cls} · ${x.D.session.code}`, pct: x.avg })), 560);
    const c2 = barChart(makeCanvas, 'Average score by class', byClass.map(x => ({ label: x.c, pct: x.avg })), 560);
    const c3 = barChart(makeCanvas, 'All attempts by level', [
      { label: 'Mastered (80%+)', pct: attempts ? Math.round(mAll / attempts * 100) : 0, color: '#43a047' },
      { label: 'Developing (60-79%)', pct: attempts ? Math.round((attempts - mAll - nAll) / attempts * 100) : 0, color: '#fb8c00' },
      { label: 'Needs support (<60%)', pct: attempts ? Math.round(nAll / attempts * 100) : 0, color: '#e53935' }], 560);
    K.addImage(wb.addImage({ base64: c1.b64, extension: 'png' }), { tl: { col: 0, row: chartTop - 1 }, ext: { width: c1.w, height: c1.h }, editAs: 'oneCell' });
    K.addImage(wb.addImage({ base64: c2.b64, extension: 'png' }), { tl: { col: 7, row: chartTop - 1 }, ext: { width: c2.w, height: c2.h }, editAs: 'oneCell' });
    const hMax = Math.max(c1.h, c2.h);
    for (let k = 0; k < Math.ceil(hMax / 20) + Math.ceil(c3.h / 20) + 4; k++) K.getRow(chartTop + k).height = 15;
    K.addImage(wb.addImage({ base64: c3.b64, extension: 'png' }), { tl: { col: 0, row: chartTop - 1 + Math.ceil(hMax / 20) + 1 }, ext: { width: c3.w, height: c3.h }, editAs: 'oneCell' });

    // ---- Students
    [10, 26, 12, 10, 10, 10, 36, 14, 44].forEach((w, i) => ST.getColumn(i + 1).width = w);
    let s2 = 1;
    const sp = (row, col, v, style) => { const c = ST.getCell(row, col); c.value = v; if (style) Object.assign(c, style); return c; };
    sp(s2, 1, 'Students across all challenges', { font: { bold: true, size: 16, color: { argb: 'FF00695C' } } }); s2++;
    sp(s2, 1, 'Students are matched by the class and the name they typed, so a student who typed his name differently shows on two rows.', { font: { italic: true, size: 9, color: { argb: 'FF757575' } } }); s2 += 2;
    ['Class', 'Name', 'Challenges', 'Average', 'Best', 'Latest', 'Latest challenge', 'Level', 'Needs study (latest)'].forEach((h, i) => { const c = ST.getCell(s2, i + 1); c.value = h; head(c); });
    ST.getRow(s2).height = 26; s2++;
    const people = new Map();
    rows.slice().sort((a, b) => (a.D.session.created_at || '').localeCompare(b.D.session.created_at || '')).forEach(x => {
      x.st.forEach(y => {
        const key = x.cls + '|' + y.p.name.trim().toLowerCase();
        if (!people.has(key)) people.set(key, { cls: x.cls, name: y.p.name.trim(), list: [] });
        const needs = [...x.A.unitsShown.filter(u => y.unit[u].pct < 60 && u !== 'All units'), ...x.A.skills.filter(k => y.skill[k].pct < 60)];
        people.get(key).list.push({ pct: y.pct, title: `${x.title} (${x.D.session.code})`, needs });
      });
    });
    [...people.values()].sort((a, b) => a.cls.localeCompare(b.cls) || (b.list.reduce((s, v) => s + v.pct, 0) / b.list.length) - (a.list.reduce((s, v) => s + v.pct, 0) / a.list.length)).forEach(pp => {
      const avg = Math.round(pp.list.reduce((s, v) => s + v.pct, 0) / pp.list.length), last = pp.list[pp.list.length - 1];
      [pp.cls, pp.name, pp.list.length].forEach((v, i) => { const c = sp(s2, i + 1, v); c.border = box; c.alignment = { horizontal: i === 2 ? 'center' : 'left' }; });
      pctCell(ST.getCell(s2, 4), avg); pctCell(ST.getCell(s2, 5), Math.max(...pp.list.map(v => v.pct))); pctCell(ST.getCell(s2, 6), last.pct);
      const t = sp(s2, 7, last.title); t.border = box; t.alignment = { wrapText: true, vertical: 'middle' };
      const l = sp(s2, 8, level(avg).name); l.border = box; l.alignment = { horizontal: 'center' };
      const n = sp(s2, 9, last.needs.length ? last.needs.join(', ') : 'Nothing below 60%'); n.border = box; n.alignment = { wrapText: true, vertical: 'middle' };
      if (last.needs.length) n.font = { color: { argb: 'FFC62828' } };
      ST.getRow(s2).height = Math.max(18, 15 * Math.ceil(Math.max(last.title.length / 34, n.value.length / 42)) + 3);
      s2++;
    });
    ST.views = [{ state: 'frozen', ySplit: 4 }];
    wb.views = [{ activeTab: 0 }];
    return wb;
  }

  const api = { build, buildKPI, analyse };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TA_XLSX = api;
})(typeof window !== 'undefined' ? window : globalThis);

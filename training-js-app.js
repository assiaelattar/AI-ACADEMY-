/* AIM Performance × IA — Réunion de cadrage. Vanilla JS, sans build. */
(function () {
  'use strict';
  var S = window.AIM_FORM_SCHEMA;
  var organizer = window.TRAINING_INVITATION.workspace;
  if (organizer?.slug === 'aimperformance') {
    var logo = document.querySelector('.top .logo');
    logo.querySelector('.logo-word b').textContent = 'AIM';
    logo.querySelector('.logo-word > span').textContent = 'Performance';
    logo.setAttribute('aria-label', 'AIM Performance, retour à l’accueil du formulaire');
    document.title = 'Réunion de cadrage IA — AIM Performance';
  }
  var DATA = window.AIM_FORM_DATA = window.AIM_FORM_DATA || { form: S.id, version: S.version, current: null, responses: [] };
  var KEY = 'makerlab-training:' + window.TRAINING_INVITATION.id + ':v' + S.version;
  var LETTERS = 'ABCDEFGHIJKLMNOP';
  var CHECK = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var $ = function (id) { return document.getElementById(id); };
  var stage = $('stage'), nextBtn = $('next'), backBtn = $('back'), skipBtn = $('skip'), nextLabel = $('nextLabel');
  var byId = {}; S.questions.forEach(function (q) { byId[q.id] = q; });
  var secById = {}; S.sections.forEach(function (s, i) { s.index = i; secById[s.id] = s; });

  /* ---------- état ---------- */
  function uid() { return crypto.randomUUID(); }
  function fresh() { var t = new Date().toISOString(); return { id: uid(), startedAt: t, updatedAt: t, submittedAt: null, step: 'intro', answers: {} }; }
  var state;
  try { state = JSON.parse(localStorage.getItem(KEY)) || fresh(); } catch (e) { state = fresh(); }
  if (!state.answers) state = fresh();
  var A = state.answers;
  var returnToSummary = false, autoTimer = null, savedTimer = null;

  function save() {
    if(S.adaptive) window.TrainingRouting.pruneAnswers(S,A);
    state.updatedAt = new Date().toISOString();
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* navigation privée : on garde en mémoire */ }
    DATA.current = buildResponse();
    var s = $('saved'); s.textContent = state.submittedAt ? 'Envoi confirmé' : 'Brouillon sur cet appareil'; s.classList.add('on');
    clearTimeout(savedTimer); savedTimer = setTimeout(function () { s.classList.remove('on'); }, 1100);
  }

  /* ---------- écrans ---------- */
  function skipped(q) {
    if(window.TrainingRouting) return !window.TrainingRouting.visible(q,A);
    if (!q.skipIf) return false;
    return Object.keys(q.skipIf).some(function (k) {
      var v = A[k], w = q.skipIf[k];
      return Array.isArray(v) ? v.indexOf(w) > -1 : v === w;
    });
  }
  function screens() {
    var list = ['intro'];
    S.sections.forEach(function (s) {
      list.push('sec:' + s.id);
      S.questions.forEach(function (q) { if (q.section === s.id && !skipped(q)) list.push('q:' + q.id); });
    });
    list.push('summary', 'done');
    return list;
  }

  function hasValue(v) { return Array.isArray(v) ? v.some(function (x) { return x && String(x).trim(); }) : v !== undefined && v !== null && String(v).trim() !== ''; }
  function valid(q) {
    q=window.TrainingRouting.resolveQuestion(q,A);
    var v = A[q.id];
    if(q.options && v!==undefined && (Array.isArray(v)?v.some(function(x){return !q.options.includes(x);}):!q.options.includes(v))) return false;
    if (q.type === 'missions') return Array.isArray(v) && v.length === q.count && v.every(function(x) { return typeof x === 'string' && x.trim(); });
    if (q.optional) return true;
    if (!hasValue(v)) return false;
    return true;
  }

  /* ---------- rendu ---------- */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function eyebrow(q) {
    var s = secById[q.section];
    return el('p', 'eyebrow mono', String(s.index + 1).padStart(2, '0') + ' — ' + s.title + (q.num ? ' · Q' + q.num : ''));
  }

  var dir = 1;
  function go(key, d) {
    clearTimeout(autoTimer);
    dir = d || 1; state.step = key; save(); render();
  }
  var submitting = false;
  async function move(delta) {
    if(submitting) return;
    var list = screens(), i = list.indexOf(state.step);
    if (delta > 0 && returnToSummary && state.step.indexOf('q:') === 0) { returnToSummary = false; return go('summary', 1); }
    var n = list[Math.max(0, Math.min(list.length - 1, i + delta))];
    if (n === 'done' && !state.submittedAt) {
      var missing = S.questions.find(function(q) { return !skipped(q) && !valid(q); });
      if(missing) return go('q:' + missing.id, 1);
      submitting = true; nextBtn.disabled = true; backBtn.disabled = true; nextLabel.textContent = 'Envoi en cours…';
      try {
        var result = await window.trainingRequest('submit', { token: window.TRAINING_TOKEN, submission_id: state.id, answers: A, website: '' });
        state.submittedAt = result.submitted_at; state.receipt = result.receipt;
      } catch(e) {
        var notice = document.getElementById('submit-error');
        if(!notice) { notice = el('p','q-hint'); notice.id='submit-error'; notice.setAttribute('role','alert'); stage.prepend(notice); }
        notice.textContent = e.message + ' Tes réponses restent dans le brouillon. Tu peux réessayer.'; notice.scrollIntoView({block:'center'});
        submitting=false;nextBtn.disabled=false;backBtn.disabled=false;nextLabel.textContent='Réessayer l’envoi';return;
      }
      submitting = false; backBtn.disabled = false;
    }
    go(n, delta);
  }

  function render() {
    var list = screens();
    if (list.indexOf(state.step) === -1) state.step = 'intro';
    var key = state.step, i = list.indexOf(key);
    stage.innerHTML = '';
    var scr = el('section', 'screen' + (dir < 0 ? ' back' : ''));
    stage.appendChild(scr);

    // progression : intro = 0, résumé = 100
    var pct = Math.round(Math.max(0, i) / (list.length - 2) * 100);
    $('progressBar').style.width = Math.min(100, pct) + '%';
    $('progress').setAttribute('aria-valuenow', Math.min(100, pct));
    var qList = list.filter(function (k) { return k.indexOf('q:') === 0; });
    var qi = qList.indexOf(key);
    $('count').textContent = qi > -1 ? (qi + 1) + ' / ' + qList.length : '';
    document.querySelector('.top').classList.toggle('hide-progress', key === 'intro' || key === 'done');

    $('nav').hidden = key === 'done';
    backBtn.hidden = key === 'intro';
    skipBtn.hidden = true;
    nextLabel.textContent = 'Continuer';

    if (key === 'intro') renderIntro(scr);
    else if (key.indexOf('sec:') === 0) renderSection(scr, secById[key.slice(4)]);
    else if (key === 'summary') renderSummary(scr);
    else if (key === 'done') renderDone(scr);
    else renderQuestion(scr, byId[key.slice(2)]);
    refreshNext();
    window.scrollTo(0, 0);
    var f = scr.querySelector('input, textarea');
    if (f && window.matchMedia('(pointer: fine)').matches) f.focus({ preventScroll: true }); else stage.focus({ preventScroll: true });
  }

  function refreshNext() {
    var key = state.step;
    if (key.indexOf('q:') === 0) {
      var q = byId[key.slice(2)], ok = valid(q);
      nextBtn.disabled = !ok;
      skipBtn.hidden = !(q.optional && !hasValue(A[q.id]));
      if (returnToSummary) nextLabel.textContent = 'Retour au résumé';
    } else nextBtn.disabled = false;
  }

  function targetSvg() {
    return '<svg class="target" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
      '<circle cx="32" cy="32" r="27" stroke="currentColor" stroke-width="2.4" stroke-dasharray="137.4 22 200" stroke-linecap="round"/>' +
      '<circle cx="32" cy="32" r="16.5" stroke="currentColor" stroke-width="2.4" stroke-dasharray="85.4 14.4 200" stroke-linecap="round"/>' +
      '<circle class="core" cx="32" cy="32" r="7" fill="#4CFF00"/></svg>';
  }

  function renderIntro(scr) {
    scr.insertAdjacentHTML('beforeend', targetSvg());
    scr.appendChild(el('p', 'eyebrow mono', (window.TRAINING_INVITATION.workspace?.name||'MakerLab')+' / '+window.TRAINING_INVITATION.company + ' · ' + window.TRAINING_INVITATION.title));
    var h = el('h1', 'h-xl'); h.innerHTML = 'Où en est l’équipe avec l’<em>IA</em> ?'; scr.appendChild(h);
    scr.appendChild(el('p', 'intro-lead', 'Quelques minutes pour nous dire comment tu travailles, ce qui te prend du temps et ce que tu sais déjà de l’IA. Tes réponses nous aident à choisir par où commencer avec ton équipe.'));
    var f = el('div', 'facts');
    [[String(S.sections.length), 'sections'], [S.adaptive?'5–7':'≈ 10', 'minutes'], ['1', 'question par écran']].forEach(function (x) {
      var p = el('span', 'fact'); p.appendChild(el('b', null, x[0])); p.appendChild(document.createTextNode(' ' + x[1])); f.appendChild(p);
    });
    scr.appendChild(f);
    scr.appendChild(el('p','note','Tes réponses nominatives sont utilisées pour préparer la formation. Elles sont stockées dans notre base Supabase en région Paris et accessibles aux administrateurs autorisés de l’espace organisateur ainsi qu’à l’équipe MakerLab qui administre la plateforme. Les autres participants ne peuvent pas les lire. Ne saisis aucun secret ni donnée sensible. Pour demander une correction ou une suppression, contacte ton formateur. Le brouillon reste sur cet appareil jusqu’à l’envoi.'));
    var n = Object.keys(A).length;
    if (n) {
      var r = el('p', 'resume');
      r.appendChild(el('b', null, (A.prenom ? A.prenom + ', tes ' : 'Tes ') + 'réponses sont conservées sur cet appareil. '));
      r.appendChild(document.createTextNode('Tu reprends là où tu t’étais arrêté·e.'));
      scr.appendChild(r);
      nextLabel.textContent = 'Reprendre';
    } else nextLabel.textContent = 'Commencer';
  }

  function renderSection(scr, s) {
    scr.appendChild(el('div', 'sec-num', String(s.index + 1).padStart(2, '0')));
    scr.appendChild(el('p', 'sec-of mono', 'Section ' + (s.index + 1) + ' sur ' + S.sections.length));
    scr.appendChild(el('h1', 'h-xl', s.title));
    scr.appendChild(el('p', 'intro-lead', s.intro));
    var m = el('div', 'sec-map'); m.setAttribute('aria-hidden', 'true');
    S.sections.forEach(function (x) { m.appendChild(el('i', x.index < s.index ? 'done' : x.index === s.index ? 'now' : '')); });
    scr.appendChild(m);
    nextLabel.textContent = s.index === 0 ? 'C’est parti' : 'Continuer';
  }

  function renderQuestion(scr, q) {
    q=window.TrainingRouting.resolveQuestion(q,A);
    scr.appendChild(eyebrow(q));
    if (q.type === 'level') return renderLevel(scr, q);
    var title = q.title;
    if (q.id !== 'prenom' && A.prenom && q === S.questions[1]) title = 'Merci ' + A.prenom + '. ' + title;
    var h = el('h1', 'q-title', title); h.id = 'qt'; scr.appendChild(h);
    if (q.hint) scr.appendChild(el('p', 'q-hint', q.hint));
    var body = el('div', 'q-body'); scr.appendChild(body);
    ({ text: fText, textarea: fText, single: fSingle, multi: fMulti, scale: fScale, missions: fMissions })[q.type](body, q);
  }

  function bindText(input, q, sub) {
    input.addEventListener('input', function () {
      if (sub) A[sub] = input.value; else A[q.id] = input.value;
      save(); refreshNext();
    });
  }
  function fText(body, q) {
    var i = el(q.type === 'textarea' ? 'textarea' : 'input', 'field');
    if (q.type === 'text') { i.type = 'text'; i.autocomplete = q.id === 'prenom' ? 'given-name' : 'off'; }
    i.placeholder = q.placeholder || ''; i.value = A[q.id] || ''; i.setAttribute('aria-labelledby', 'qt');
    i.maxLength = q.type === 'text' ? 160 : 3000; bindText(i, q); body.appendChild(i);
  }

  function optButton(label, idx, multi) {
    var b = el('button', 'opt' + (multi ? ' multi' : ''));
    b.type = 'button';
    var k = el('span', 'key'); k.textContent = LETTERS[idx]; b.appendChild(k);
    b.appendChild(el('span', null, label));
    return b;
  }
  function setKey(b, on, idx) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.querySelector('.key').innerHTML = on ? CHECK : LETTERS[idx]; }

  function fSingle(body, q) {
    var wrap = el('div', 'opts'); wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-labelledby', 'qt'); body.appendChild(wrap);
    var fu = null;
    function showFollow() {
      if (!q.followUp) return;
      var show = A[q.id] === q.followUp.when;
      if (show && !fu) {
        fu = el('div', 'followup');
        var l = el('label', 'mono', q.followUp.label); l.htmlFor = 'fu'; fu.appendChild(l);
        var t = el('textarea', 'field'); t.id = 'fu'; t.placeholder = q.followUp.placeholder || ''; t.value = A[q.id + '_detail'] || '';
        bindText(t, q, q.id + '_detail'); fu.appendChild(t); body.appendChild(fu);
        setTimeout(function () { t.focus(); }, 50);
      } else if (!show && fu) { fu.remove(); fu = null; delete A[q.id + '_detail']; }
    }
    q.options.forEach(function (o, idx) {
      var b = optButton(o, idx, false); wrap.appendChild(b); setKey(b, A[q.id] === o, idx);
      b.addEventListener('click', function () {
        if(S.adaptive && A[q.id]!==o && ['department','q1_poste'].includes(q.id)){delete A.job_tasks;delete A.job_tasks_autre;delete A.job_other;if(q.id==='department')delete A.q1_poste;}
        A[q.id] = o;
        [].forEach.call(wrap.children, function (c, j) { setKey(c, j === idx, j); });
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
        save(); refreshNext(); showFollow();
        if (!(q.followUp && o === q.followUp.when)) autoAdvance();
      });
    });
    showFollow();
  }

  function fMulti(body, q) {
    var wrap = el('div', 'opts' + (q.options.length > 6 && q.options.every(function (o) { return o.length < 30; }) ? ' chips' : ''));
    wrap.setAttribute('role', 'group'); wrap.setAttribute('aria-labelledby', 'qt'); body.appendChild(wrap);
    var otherBox = el('div', 'other-wrap'); body.appendChild(otherBox);
    function cur() { return Array.isArray(A[q.id]) ? A[q.id] : []; }
    function paint() {
      var v = cur();
      [].forEach.call(wrap.children, function (c, j) { setKey(c, v.indexOf(q.options[j]) > -1, j); });
      var needOther = q.other && v.indexOf(q.other) > -1;
      if (needOther && !otherBox.firstChild) {
        var l = el('label', 'other-label mono', 'Précise :'); l.htmlFor = 'oth';
        var i = el('input', 'field'); i.id = 'oth'; i.type = 'text'; i.placeholder = 'Lesquels ?'; i.value = A[q.id + '_autre'] || '';
        bindText(i, q, q.id + '_autre'); otherBox.appendChild(l); otherBox.appendChild(i);
      } else if (!needOther && otherBox.firstChild) { otherBox.innerHTML = ''; delete A[q.id + '_autre']; }
    }
    q.options.forEach(function (o, idx) {
      var b = optButton(o, idx, true); wrap.appendChild(b);
      b.addEventListener('click', function () {
        var v = cur().slice(), at = v.indexOf(o), ex = q.exclusive || [];
        if (at > -1) v.splice(at, 1);
        else if (ex.indexOf(o) > -1) v = [o];
        else { v = v.filter(function (x) { return ex.indexOf(x) === -1; }); v.push(o); }
        A[q.id] = q.options.filter(function (x) { return v.indexOf(x) > -1; });
        if (!A[q.id].length) delete A[q.id];
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
        paint(); save(); refreshNext();
      });
    });
    paint();
  }

  function fScale(body, q) {
    if(q.labels)q=Object.assign({},q,{min:q.labels[0],max:q.labels[1]});
    var wrap = el('div', 'scale'); wrap.setAttribute('role', 'radiogroup'); wrap.setAttribute('aria-labelledby', 'qt'); body.appendChild(wrap);
    [1, 2, 3, 4, 5].forEach(function (n) {
      var b = el('button', 'opt', String(n)); b.type = 'button'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', A[q.id] === n ? 'true' : 'false');
      b.setAttribute('aria-label', n + (n === 1 ? ' — ' + q.min : n === 5 ? ' — ' + q.max : ''));
      b.addEventListener('click', function () {
        A[q.id] = n;
        [].forEach.call(wrap.children, function (c, j) { c.setAttribute('aria-checked', j + 1 === n ? 'true' : 'false'); });
        b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
        save(); refreshNext(); autoAdvance();
      });
      wrap.appendChild(b);
    });
    var lg = el('div', 'scale-legend mono'); lg.appendChild(el('span', null, '1 · ' + q.min)); lg.appendChild(el('span', null, q.max + ' · 5'));
    body.appendChild(lg);
  }

  function fMissions(body, q) {
    var v = Array.isArray(A[q.id]) ? A[q.id].slice() : [];
    var f = el('div', 'fields'); body.appendChild(f);
    for (var n = 0; n < q.count; n++) (function (n) {
      var row = el('div', 'num-field'); row.appendChild(el('span', 'n', String(n + 1)));
      var i = el('input', 'field'); i.type = 'text'; i.placeholder = 'Mission ' + (n + 1); i.value = v[n] || ''; i.setAttribute('aria-label', 'Mission ' + (n + 1));
      i.addEventListener('input', function () { v[n] = i.value; A[q.id] = v.slice(0, q.count).map(function (x) { return x || ''; }); save(); refreshNext(); });
      i.addEventListener('keydown', function (e) { if (e.key === 'Enter' && n < q.count - 1) { e.preventDefault(); e.stopPropagation(); f.querySelectorAll('input')[n + 1].focus(); } });
      row.appendChild(i); f.appendChild(row);
    })(n);
  }

  function renderLevel(scr, q) {
    var group = S.questions.filter(function (x) { return x.type === 'level' && x.num === q.num; });
    scr.appendChild(el('p', 'lead-q', q.lead));
    var t = el('h1', 'term', q.term); t.id = 'qt'; scr.appendChild(t);
    if (q.sub) scr.appendChild(el('p', 'term-sub', q.sub));
    var d = el('div', 'dots'); d.setAttribute('aria-label', (group.indexOf(q) + 1) + ' sur ' + group.length);
    group.forEach(function (g, j) { d.appendChild(el('i', j <= group.indexOf(q) ? 'on' : '')); });
    scr.appendChild(d);
    var body = el('div', 'q-body'); scr.appendChild(body);
    fSingle(body, { id: q.id, options: S.levelScales[q.scale] });
  }

  function autoAdvance() { clearTimeout(autoTimer); autoTimer = setTimeout(function () { if (!nextBtn.disabled) move(1); }, 420); }

  /* ---------- résumé ---------- */
  function display(q) {
    var v = A[q.id];
    if (!hasValue(v)) return null;
    var out;
    if (q.type === 'missions') out = v.filter(function (x) { return x && x.trim(); }).map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n');
    else if (q.type === 'scale') out = v + ' / 5';
    else if (Array.isArray(v)) out = v.join(' · ');
    else out = String(v);
    if (A[q.id + '_autre']) out += ' (' + A[q.id + '_autre'] + ')';
    if (A[q.id + '_detail']) out += '\n' + A[q.id + '_detail'];
    return out;
  }
  function qLabel(q) { return q.type === 'level' ? q.lead.replace('…', '') + ' ' + q.term + (q.sub ? ' (' + q.sub + ')' : '') : q.title; }

  function renderSummary(scr) {
    scr.appendChild(el('p', 'eyebrow mono', 'Récapitulatif'));
    var h = el('h1', 'q-title'); h.innerHTML = 'Tout est bon' + (A.prenom ? ', ' : '') + '<em></em> ?'; h.querySelector('em').textContent = A.prenom || ''; scr.appendChild(h);
    scr.appendChild(el('p', 'q-hint', 'Relis tes réponses. Touche « Modifier » pour corriger une réponse, puis valide.'));
    S.sections.forEach(function (s) {
      var box = el('div', 'sum-sec'); var t = el('h2', 'mono'); var sp = el('span', null, String(s.index + 1).padStart(2, '0')); t.appendChild(sp); t.appendChild(document.createTextNode(' ' + s.title)); box.appendChild(t);
      S.questions.forEach(function (q) {
        if (q.section !== s.id || skipped(q)) return;
        var r = el('div', 'sum-row'); r.appendChild(el('p', 'sum-q', qLabel(q)));
        var a = display(q); r.appendChild(el('p', 'sum-a' + (a ? '' : ' empty'), a || 'Pas de réponse'));
        var e = el('button', 'sum-edit', 'Modifier'); e.type = 'button';
        e.addEventListener('click', function () { returnToSummary = true; go('q:' + q.id, -1); });
        r.appendChild(e); box.appendChild(r);
      });
      scr.appendChild(box);
    });
    nextLabel.textContent = 'Valider mes réponses';
  }

  /* ---------- fin ---------- */
  function confetti() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = el('div', 'confetti'), cols = ['#4CFF00', '#F2F0E9', '#1C6B00', '#A9ADA5'];
    for (var i = 0; i < 70; i++) {
      var p = el('i'); p.style.left = Math.random() * 100 + '%'; p.style.background = cols[i % 4];
      p.style.setProperty('--dx', (Math.random() * 160 - 80) + 'px'); p.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      p.style.animationDelay = Math.random() * .5 + 's'; c.appendChild(p);
    }
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 2600);
  }

  function renderDone(scr) {
    scr.insertAdjacentHTML('beforeend', targetSvg());
    scr.appendChild(el('p', 'eyebrow mono', 'Réponses reçues par ' + (organizer?.name || 'MakerLab')));
    scr.appendChild(el('h1', 'h-xl', 'Merci' + (A.prenom ? ' ' + A.prenom : '') + '.'));
    scr.appendChild(el('p', 'intro-lead', 'Tes réponses ont été enregistrées pour ' + window.TRAINING_INVITATION.company + '. Ton formateur peut maintenant préparer une formation adaptée à ton équipe.'));
    scr.appendChild(el('p','note','Référence : ' + state.receipt + ' · ' + new Date(state.submittedAt).toLocaleString('fr-FR')));
    var download=el('button','btn btn-primary','Télécharger ma copie (JSON)');
    download.onclick=function(){ var link=document.createElement('a');var url=URL.createObjectURL(new Blob([JSON.stringify(buildResponse(),null,2)],{type:'application/json'}));link.href=url;link.download='mes-reponses.json';link.click();setTimeout(function(){URL.revokeObjectURL(url);},1000); };
    scr.appendChild(download);
    var clear=el('button','btn btn-ghost','Effacer le brouillon de cet appareil');
    clear.onclick=function(){localStorage.removeItem(KEY);state=fresh();A=state.answers;go('intro',1);};scr.appendChild(clear);
    if (!state._celebrated) { state._celebrated = true; save(); confetti(); }
  }

  /* ---------- données ---------- */
  function buildResponse() {
    var items = [];
    S.questions.forEach(function (q) {
      if (skipped(q)) return;
      var it = { id: q.id, section: secById[q.section].title, num: q.num || null, question: qLabel(q), answer: A[q.id] === undefined ? null : A[q.id] };
      if (A[q.id + '_autre']) it.autre = A[q.id + '_autre'];
      if (A[q.id + '_detail']) it.detail = A[q.id + '_detail'];
      items.push(it);
    });
    // indicateur agentique : moyenne 0–3 sur Q22–Q23 (0 = jamais entendu, 3 = je l'utilise)
    var lv = S.questions.filter(function (q) { return q.type === 'level' && A[q.id]; });
    var score = lv.length ? lv.reduce(function (t, q) { return t + S.levelScales[q.scale].indexOf(A[q.id]); }, 0) / lv.length : null;
    return {
      id: state.id, form: S.id, version: S.version,
      prenom: A.prenom || null, poste: A.q1_poste || null,
      startedAt: state.startedAt, updatedAt: state.updatedAt, submittedAt: state.submittedAt,
      complete: !!state.submittedAt,
      indicateurs: {
        confortIA: A.q19_confort || null,
        pretAChanger: A.q20_changement || null,
        niveauAgentique: score === null ? null : Math.round(score * 100) / 100,
        niveauDeclare: A.q26_niveau || null
      },
      answers: items,
      raw: JSON.parse(JSON.stringify(A))
    };
  }

  /* ---------- navigation ---------- */
  nextBtn.addEventListener('click', function () {
    if (nextBtn.disabled) return;
    if (state.step === 'intro' && Object.keys(A).length) {
      var list = screens(), last = state._last && list.indexOf(state._last) > -1 ? state._last : 'sec:s1';
      return go(last, 1);
    }
    move(1);
  });
  backBtn.addEventListener('click', function () { returnToSummary = false; move(-1); });
  skipBtn.addEventListener('click', function () { move(1); });
  document.querySelector('[data-act="home"]').addEventListener('click', function (e) { e.preventDefault(); if(state.submittedAt) return; if (state.step !== 'intro') { state._last = state.step; go('intro', -1); } });

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var t = e.target, typing = t && (t.tagName === 'TEXTAREA' || t.tagName === 'INPUT');
    if (e.key === 'Enter' && !(t && t.tagName === 'TEXTAREA') && !(t && t.tagName === 'BUTTON')) { e.preventDefault(); nextBtn.click(); return; }
    if (typing) return;
    var opts = stage.querySelectorAll('.opts .opt, .scale .opt');
    if (!opts.length) return;
    var k = e.key.toUpperCase(), idx = stage.querySelector('.scale') ? '12345'.indexOf(k) : LETTERS.indexOf(k);
    if (k.length === 1 && idx > -1 && idx < opts.length) { e.preventDefault(); opts[idx].click(); }
  });

  // reprise après rafraîchissement : on garde la dernière question vue
  if (state.step === 'intro' && state._last === undefined && Object.keys(A).length) state._last = 'sec:s1';
  DATA.current = Object.keys(A).length ? buildResponse() : null;
  if(state.submittedAt) state.step='done';
  render();
})();

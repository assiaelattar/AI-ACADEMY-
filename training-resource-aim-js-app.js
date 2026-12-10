{
const D = window.AIM_DATA || {prompts:{}, notes:{}};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const store = {get(k, d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}, set(k, v){try{localStorage.setItem(k, JSON.stringify(v))}catch(e){}}};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const secs = $$('.scr');
let cur = 0;

const toastEl = $('#toast');
let toastT;
const toast = m => {toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('on'), 1800);};
const copy = async (txt) => {
  try { await navigator.clipboard.writeText(txt); toast('Copié dans le presse-papiers'); }
  catch (e) { const t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} t.remove(); toast(ok ? 'Copié dans le presse-papiers' : 'Sélectionnez le texte pour le copier'); }
};

/* ---------- rail ---------- */
const rail = $('#rail');
const chapters = secs.filter(s => /^ch-|^top$|^pause$/.test(s.id));
rail.innerHTML = chapters.map(s => {
  const n = s.id === 'top' ? '◎' : s.id === 'pause' ? '☕' : s.id.slice(3);
  return `<a href="#${s.id}" data-id="${s.id}"><i></i><span>${n} · ${(s.dataset.label || '').replace(/^Bloc \d+ · /, '').replace(/ · \d\d:\d\d$/, '')}</span></a>`;
}).join('');
const railLinks = $$('a', rail);

/* ---------- agent console ---------- */
const agentTxt = $('#agentTxt');
let agentJob;
const say = (txt) => {
  clearInterval(agentJob);
  if (reduce) { agentTxt.textContent = txt; return; }
  let i = 0; agentTxt.textContent = '';
  agentJob = setInterval(() => { agentTxt.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(agentJob); }, 18);
};

/* ---------- section tracking ---------- */
const where = $('#where'), prog = $('#prog');
const setCur = (i) => {
  cur = i; const s = secs[i];
  where.textContent = s.dataset.label || '';
  prog.style.width = (i / (secs.length - 1) * 100) + '%';
  say(s.dataset.agent || '…');
  const chIdx = chapters.reduce((a, c, k) => secs.indexOf(c) <= i ? k : a, 0);
  railLinks.forEach((a, k) => { a.classList.toggle('on', k === chIdx); a.classList.toggle('done', k < chIdx); });
  document.body.classList.toggle('lt-on', s.classList.contains('lt'));
};
if ('IntersectionObserver' in window) {
  const ioIn = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); onEnter(e.target); } }), {threshold: .28});
  const ioCur = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setCur(secs.indexOf(e.target)); }), {rootMargin: '-45% 0px -50% 0px'});
  secs.forEach(s => { ioIn.observe(s); ioCur.observe(s); });
} else { document.body.classList.add('noio'); secs.forEach(s => s.classList.add('in')); }

const go = (i) => { i = Math.max(0, Math.min(secs.length - 1, i)); secs[i].scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block: 'start'}); };
$('#up').onclick = () => go(cur - 1);
$('#down').onclick = () => go(cur + 1);
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { const t = document.getElementById(g.dataset.go); if (t) go(secs.indexOf(t)); }
  const p = e.target.closest('[data-prompt]'); if (p) openPrompt(p.dataset.prompt);
  const n = e.target.closest('[data-notes]'); if (n) openNotes(n.dataset.notes);
  const r = e.target.closest('[data-replay]'); if (r) replay(r.dataset.replay);
});

/* ---------- prompt drawer ---------- */
const drw = $('#drw'), scrim = $('#scrim'), drwP = $('#drwP');
let typing, fullText = '';
const finishType = () => { clearInterval(typing); drwP.textContent = fullText; };
const showPrompt = (title, meta, text) => {
  closeAll(); fullText = text;
  $('#drwT').textContent = title; $('#drwM').textContent = meta;
  drw.classList.add('on'); drw.setAttribute('aria-hidden', 'false'); scrim.classList.add('on');
  say('rédaction du prompt › ' + title.toLowerCase());
  if (reduce) { drwP.textContent = text; return; }
  let i = 0; const cur = document.createElement('span'); cur.className = 'c';
  clearInterval(typing);
  typing = setInterval(() => { i = Math.min(text.length, i + Math.max(3, Math.round(text.length / 90))); drwP.textContent = text.slice(0, i); drwP.appendChild(cur); if (i >= text.length) { clearInterval(typing); } }, 16);
};
const openPrompt = (k) => { const p = D.prompts[k]; if (!p) return; showPrompt(p.t, 'Prompt prêt à copier · ' + p.x.split(/\s+/).length + ' mots', p.x); };
$('#drwCopy').onclick = () => { finishType(); copy(fullText); };
$('#drwAll').onclick = finishType;
drwP.onclick = finishType;

/* ---------- script sheet ---------- */
const sheet = $('#sheet');
const openNotes = (id) => {
  const ns = D.notes[id]; closeAll();
  const sec = document.getElementById(id) || secs[cur];
  $('#shT').textContent = 'Script · ' + ((sec && sec.dataset.label) || id);
  const box = $('#shB'); box.innerHTML = '';
  (ns || [{h: 'Script', t: 'Pas de script pour cette section.'}]).forEach(n => {
    const d = document.createElement('div'); const h = document.createElement('h4'); h.textContent = n.h; const p = document.createElement('p'); p.textContent = n.t; d.append(h, p); box.appendChild(d);
  });
  sheet.classList.add('on'); sheet.setAttribute('aria-hidden', 'false'); scrim.classList.add('on');
};
const closeAll = () => { [drw, sheet].forEach(x => { x.classList.remove('on'); x.setAttribute('aria-hidden', 'true'); }); scrim.classList.remove('on'); clearInterval(typing); };
$('#drwX').onclick = closeAll; $('#shX').onclick = closeAll; scrim.onclick = closeAll;
const notesFor = (s) => { const b = $('[data-notes]', s); return b ? b.dataset.notes : s.id; };
$('#bScript').onclick = () => mode === 'pres' ? null : sheet.classList.contains('on') ? closeAll() : openNotes(notesFor(secs[cur]));
const full = () => { try { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => toast('Plein écran indisponible ici')); } catch (e) { toast('Plein écran indisponible ici'); } };
$('#bFull').onclick = full;
document.addEventListener('keydown', e => {
  if (e.target.closest('input,textarea,select')) return;
  const k = e.key;
  if (k === 'Escape') { closeWs(); return closeAll(); }
  if (wsm.classList.contains('on')) return;
  if (['ArrowDown', 'PageDown', ' '].includes(k)) { e.preventDefault(); closeAll(); go(cur + 1); }
  else if (['ArrowUp', 'PageUp'].includes(k)) { e.preventDefault(); closeAll(); go(cur - 1); }
  else if (k === 'm' || k === 'M') { setMode(mode === 'pres' ? 'form' : 'pres'); toast(mode === 'pres' ? 'Mode présentation' : 'Mode formateur'); }
  else if (k === 'a' || k === 'A') { if (WS[secs[cur].id]) openWs(secs[cur].id); }
  else if ((k === 's' || k === 'S') && mode !== 'pres') { sheet.classList.contains('on') ? closeAll() : openNotes(notesFor(secs[cur])); }
  else if (k === 'p' || k === 'P') { const b = $('[data-prompt]', secs[cur]); if (b) openPrompt(b.dataset.prompt); }
  else if (k === 'f' || k === 'F') full();
});

/* ---------- section enter hooks ---------- */
const onEnter = (s) => {
  if (s.querySelector('.lay')) drawLay(s);
};
const replay = () => {};
const esc = (v) => String(v == null ? '' : v);
const csvCell = (v) => { v = esc(v); return /[",\n;]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
const toCsv = (rows) => rows.map(r => r.map(csvCell).join(',')).join('\n');

/* ---------- s02: ideas board ---------- */
let notes = store.get('aim-ideas', []);
const drawNotes = () => { const box = $('#notes'); box.innerHTML = ''; notes.forEach((n, i) => { const d = document.createElement('span'); d.className = 'note'; d.textContent = n; const x = document.createElement('button'); x.textContent = '✕'; x.setAttribute('aria-label', 'Retirer'); x.onclick = () => { notes.splice(i, 1); store.set('aim-ideas', notes); drawNotes(); }; d.appendChild(x); box.appendChild(d); }); };
$('#noteForm').onsubmit = e => { e.preventDefault(); const v = $('#noteIn').value.trim(); if (!v) return; notes.push(v); store.set('aim-ideas', notes); $('#noteIn').value = ''; drawNotes(); say('idée notée › ' + v); };
drawNotes();

/* ---------- connectors (hub layouts) ---------- */
const drawLay = (s) => {
  const lay = s && $('.lay', s); if (!lay || !lay.offsetWidth) return; let svg = $('svg', lay);
  if (!svg) { svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); lay.prepend(svg); }
  const R = lay.getBoundingClientRect(), br = $('.brain', lay).getBoundingClientRect();
  const bx = br.left - R.left, bx2 = br.right - R.left, by = br.top + br.height / 2 - R.top;
  svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
  let d = '';
  $$('.col.l .pill', lay).forEach(p => { const b = p.getBoundingClientRect(); const x = b.right - R.left, y = b.top + b.height / 2 - R.top; d += `<path d="M${x} ${y} C ${x + 50} ${y}, ${bx - 50} ${by}, ${bx} ${by}"/>`; });
  $$('.col.r .pill', lay).forEach(p => { const b = p.getBoundingClientRect(); const x = b.left - R.left, y = b.top + b.height / 2 - R.top; d += `<path d="M${bx2} ${by} C ${bx2 + 50} ${by}, ${x - 50} ${y}, ${x} ${y}"/>`; });
  const g = $('.gate', lay); if (g) { const gb = g.getBoundingClientRect(); const gx = gb.left - R.left, gy = gb.top + gb.height / 2 - R.top; $$('.col.r .pill', lay).forEach(p => { const b = p.getBoundingClientRect(); const x = b.right - R.left, y = b.top + b.height / 2 - R.top; d += `<path d="M${x} ${y} C ${x + 40} ${y}, ${gx - 40} ${gy}, ${gx} ${gy}"/>`; }); }
  svg.innerHTML = d;
};
new ResizeObserver(() => secs.forEach(s => { if (s.querySelector('.lay')) drawLay(s); })).observe(document.body);

/* ---------- s03: work chain ---------- */
const chainSteps = [['Personne', 'Qui fait le travail'], ['Tâche', 'Ce qui doit être fait'], ['Outil', 'Où on le fait'], ['Données', 'Ce qu’on utilise'], ['Relais', 'À qui on passe la main'], ['Résultat', 'Ce qui est livré']];
let gaps = store.get('aim-chain', []);
const drawChain = () => {
  const box = $('#chain'); box.innerHTML = '';
  chainSteps.forEach(([b, t], i) => {
    const n = document.createElement('div'); n.className = 'cn rv'; n.style.setProperty('--d', i);
    n.innerHTML = `<span class="n">0${i + 1}</span><b></b><span></span>`; $('b', n).textContent = b; $('span:last-child', n).textContent = t; box.appendChild(n);
    if (i < chainSteps.length - 1) {
      const l = document.createElement('button'); l.className = 'cl2' + (gaps.includes(i) ? ' gap' : ''); l.style.setProperty('--d', i);
      l.setAttribute('aria-label', 'Marquer un maillon manquant entre ' + b + ' et ' + chainSteps[i + 1][0]);
      l.innerHTML = '<i></i><em>?</em>';
      l.onclick = () => { gaps = gaps.includes(i) ? gaps.filter(x => x !== i) : [...gaps, i]; store.set('aim-chain', gaps); drawChain(); $('#chain').closest('section').classList.add('in'); say(gaps.includes(i) ? `maillon manquant › ${b} → ${chainSteps[i + 1][0]}` : 'lien rétabli'); };
      box.appendChild(l);
    }
  });
};
drawChain();

/* ---------- s04: technology inventory ---------- */
const invCols = [['p', 'Participant'], ['w', 'Workflow'], ['t', 'Outil'], ['l', 'Plan / licence'], ['d', 'Données (lieu général)'], ['f', 'Friction'], ['a', 'Accès / intégration'], ['x', 'Action proposée'], ['r', 'Priorité']];
const invSel = {a: ['Inconnu', 'Vérifié', 'Non disponible'], x: ['—', 'KEEP', 'OPTIMIZE', 'CONNECT', 'UPGRADE', 'BUILD'], r: ['—', '1', '2', '3']};
const blankRow = () => ({p: '', w: '', t: '', l: '', d: '', f: '', a: 'Inconnu', x: '—', r: '—'});
let inv = store.get('aim-inv', null) || [blankRow(), blankRow(), blankRow()];
const saveInv = () => store.set('aim-inv', inv);
const drawInv = () => {
  const tb = $('#inv'); tb.innerHTML = '';
  const th = document.createElement('thead'); const hr = document.createElement('tr');
  invCols.forEach(([, l]) => { const h = document.createElement('th'); h.textContent = l; hr.appendChild(h); }); hr.appendChild(document.createElement('th')); th.appendChild(hr); tb.appendChild(th);
  const body = document.createElement('tbody');
  inv.forEach((row, ri) => {
    const tr = document.createElement('tr');
    invCols.forEach(([k, l]) => {
      const td = document.createElement('td'); let el;
      if (invSel[k]) { el = document.createElement('select'); invSel[k].forEach(o => { const op = document.createElement('option'); op.textContent = o; el.appendChild(op); }); el.value = row[k]; el.onchange = () => { row[k] = el.value; saveInv(); td.dataset.v = el.value; }; td.dataset.v = row[k]; td.className = 'sel'; }
      else { el = document.createElement('input'); el.value = row[k]; el.placeholder = k === 'l' ? 'inconnu' : ''; el.oninput = () => { row[k] = el.value; saveInv(); }; }
      el.setAttribute('aria-label', l + ', ligne ' + (ri + 1)); td.appendChild(el); tr.appendChild(td);
    });
    const td = document.createElement('td'); const x = document.createElement('button'); x.className = 'rm'; x.textContent = '✕'; x.setAttribute('aria-label', 'Supprimer la ligne ' + (ri + 1));
    x.onclick = () => { inv.splice(ri, 1); if (!inv.length) inv.push(blankRow()); saveInv(); drawInv(); }; td.appendChild(x); tr.appendChild(td);
    body.appendChild(tr);
  });
  tb.appendChild(body);
};
$('#invAdd').onclick = () => { inv.push(blankRow()); saveInv(); drawInv(); const ins = $$('#inv tbody tr:last-child input'); if (ins[0]) ins[0].focus(); };
$('#invCsv').onclick = () => copy(toCsv([invCols.map(c => c[1]), ...inv.map(r => invCols.map(([k]) => k === 'l' && !r[k] ? 'inconnu' : r[k]))]));
$('#invClr').onclick = () => { inv = [blankRow(), blankRow(), blankRow()]; saveInv(); drawInv(); toast('Fiche vidée'); };
drawInv();

/* ---------- s05: capability map ---------- */
const capList = ['Graphic design', 'Software development', 'Community management', 'Video & audio production', 'Market research', 'Data analysis', 'Workflow automation', 'AI assistants & agents', 'Digital learning', 'Knowledge management', 'CRM & sales', 'Project management'];
const capSt = [['u', 'Inconnue'], ['m', 'Maîtrisée'], ['l', 'Limitée'], ['o', 'Externalisée'], ['n', 'Indisponible']];
let caps = store.get('aim-caps', {});
const drawCaps = () => {
  const box = $('#caps'); box.innerHTML = '';
  capList.forEach((c, i) => {
    const k = caps[i] || 0; const b = document.createElement('button'); b.className = 'cap rv st-' + capSt[k][0]; b.style.setProperty('--d', i % 4);
    b.innerHTML = '<b lang="en"></b><span></span>'; $('b', b).textContent = c; $('span', b).textContent = capSt[k][1];
    b.setAttribute('aria-label', c + ' : ' + capSt[k][1] + '. Cliquer pour changer');
    b.onclick = () => { caps[i] = ((caps[i] || 0) + 1) % capSt.length; store.set('aim-caps', caps); drawCaps(); say(`${c.toLowerCase()} › ${capSt[caps[i]][1].toLowerCase()}`); };
    box.appendChild(b);
  });
  $('#capLeg').innerHTML = capSt.map(([k, l], j) => `<span class="st-${k}"><i></i>${l} · ${capList.filter((_, i) => (caps[i] || 0) === j).length}</span>`).join('');
};
$('#capCsv').onclick = () => copy(toCsv([['Capability', 'Current status (mastered/limited/outsourced/unavailable/unknown)'], ...capList.map((c, i) => [c, ['unknown', 'mastered', 'limited', 'outsourced', 'unavailable'][caps[i] || 0]])]));
$('#capClr').onclick = () => { caps = {}; store.set('aim-caps', caps); drawCaps(); };
drawCaps();

/* ---------- s06: assistant / agent / automation ---------- */
const ecoCaps = ['Assistant : vous posez la question, l’IA prépare, vous décidez. Chaque échange part de vous.', 'Agent : une mission déléguée, avec des outils contrôlés et des permissions définies. L’IA enchaîne plusieurs actions, puis vous validez.', 'Automatisation : un déclencheur et des règles. Le même traitement se répète sans conversation. Ce n’est pas forcément de l’IA.'];
const setEco = (k) => { $$('#ecoTog button').forEach(b => b.classList.toggle('on', +b.dataset.e === k)); $('#ecoPipe').dataset.e = k; $('#ecoCap').textContent = ecoCaps[k]; };
$$('#ecoTog button').forEach(b => b.onclick = () => { setEco(+b.dataset.e); say(['mode assistant › vous gardez la main à chaque étape', 'mode agent › mission déléguée, outils contrôlés', 'mode automatisation › déclencheur + règles'][+b.dataset.e]); });
setEco(0);

/* ---------- s07 stairs ---------- */
let lvl = -1;
$('#climb').onclick = () => { lvl = (lvl + 1) % 5; $$('#stairs .st').forEach((s, i) => { s.classList.toggle('on', i <= lvl); s.classList.toggle('cur', i === lvl); }); say('niveau ' + (lvl + 1) + ' › ' + $$('#stairs .st b')[lvl].textContent); };

/* ---------- s08 A/B ---------- */
$('#abGo').onclick = () => { const a = $('#ab'); a.classList.remove('go'); void a.offsetWidth; a.classList.add('go'); say('deux conversations lancées › comparez besoins, hypothèses et vérifications'); };

/* ---------- s09: keep / optimize / connect / upgrade / build ---------- */
const kCols = [['KEEP', 'Garder ce qui marche'], ['OPTIMIZE', 'Mieux utiliser l’existant'], ['CONNECT', 'Relier les outils'], ['UPGRADE', 'Monter en gamme si justifié'], ['BUILD', 'Construire ce qui manque']];
let kb = store.get('aim-kb', []);
$('#kCol').innerHTML = kCols.map(([c], i) => `<option value="${i}">${c}</option>`).join('');
const drawK = () => {
  const box = $('#kBoard'); box.innerHTML = '';
  kCols.forEach(([c, d], ci) => {
    const col = document.createElement('div'); col.className = 'kc';
    const items = kb.filter(x => x.c === ci).sort((a, b) => (b.v + b.f + b.s + b.e) - (a.v + a.f + a.s + a.e));
    col.innerHTML = `<div class="kh"><b lang="en">${c}</b><span>${d}</span><i>${items.length}</i></div>`;
    items.forEach(it => {
      const k = document.createElement('div'); k.className = 'kcard';
      const t = document.createElement('b'); t.textContent = it.n; k.appendChild(t);
      const sc = document.createElement('p'); sc.className = 'sc'; sc.innerHTML = `<span>V ${it.v}</span><span>F ${it.f}</span><span>C ${it.s}</span><span>E ${it.e}</span><strong>${it.v + it.f + it.s + it.e}/12</strong>`; k.appendChild(sc);
      const ctl = document.createElement('div'); ctl.className = 'kctl';
      [['←', -1, 'Colonne précédente'], ['→', 1, 'Colonne suivante']].forEach(([s, dir, lab]) => { const b = document.createElement('button'); b.textContent = s; b.setAttribute('aria-label', lab); b.disabled = (ci + dir < 0 || ci + dir > 4); b.onclick = () => { it.c = ci + dir; store.set('aim-kb', kb); drawK(); }; ctl.appendChild(b); });
      const x = document.createElement('button'); x.textContent = '✕'; x.setAttribute('aria-label', 'Retirer'); x.onclick = () => { kb = kb.filter(y => y !== it); store.set('aim-kb', kb); drawK(); }; ctl.appendChild(x);
      k.appendChild(ctl); col.appendChild(k);
    });
    box.appendChild(col);
  });
};
$('#kForm').onsubmit = e => {
  e.preventDefault(); const n = $('#kIn').value.trim(); if (!n) return;
  const g = (s) => +$(`#kForm [data-s="${s}"]`).value;
  kb.push({n, c: +$('#kCol').value, v: g('v'), f: g('f'), s: g('c'), e: g('e')}); store.set('aim-kb', kb); $('#kIn').value = ''; drawK();
  say(`${n} › ${kCols[+$('#kCol').value][0]}`);
};
$('#kClr').onclick = () => { kb = []; store.set('aim-kb', kb); drawK(); };
drawK();

/* ---------- timers ---------- */
$$('.timer').forEach(t => {
  const mins = t.dataset.timer.split(',').map(Number), names = t.dataset.names.split(','), total = mins.reduce((a, b) => a + b, 0) * 60;
  const big = $('.big', t), phs = $('.phs', t), btn = $('.tgo', t);
  phs.innerHTML = mins.map((m, i) => `<div class="ph" style="--w:${m}"><i></i><span>${names[i]} · ${m} min</span></div>`).join('');
  let left = total, run = false, last = 0, job;
  const draw = () => { const s = Math.ceil(left); big.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); let el = total - left; $$('.ph', phs).forEach((p, i) => { const len = mins[i] * 60; const pr = Math.max(0, Math.min(1, el / len)); el -= len; p.style.setProperty('--p', pr); p.classList.toggle('on', pr > 0 && pr < 1); }); };
  const tick = () => { const n = Date.now(); left = Math.max(0, left - (n - last) / 1000); last = n; draw(); if (!left) { run = false; clearInterval(job); btn.textContent = 'Terminé'; toast('Temps écoulé'); } };
  btn.onclick = () => { run = !run; btn.textContent = run ? 'Pause' : 'Reprendre'; if (run) { last = Date.now(); job = setInterval(tick, 250); } else clearInterval(job); };
  $('.trs', t).onclick = () => { run = false; clearInterval(job); left = total; btn.textContent = 'Démarrer'; draw(); };
  draw();
});

/* ---------- s12: sample prospects (fictional) ---------- */
const pros = [['Atlas Industries', 'Adoption IA et management', 'Qualification', 2, 'Vérifier le brief'], ['Nova Services', 'Formation management', 'Offre envoyée', 10, 'Examiner la relance'], ['Horizon Group', 'Transformation digitale', 'Nouveau', 1, 'Qualifier la demande'], ['Delta Consulting', 'Conseil RH', 'En attente', 15, 'Revoir le dossier'], ['Alpha Logistics', 'Conseil qualité', 'Offre envoyée', 7, 'Examiner la relance'], ['Orion Education', 'Formation', 'Confirmé', 3, 'Planifier la mission']];
const rule = ([, , st, j]) => st === 'Offre envoyée' && j >= 7 ? ['f2', 'Relance à examiner'] : st === 'En attente' && j >= 10 ? ['f1', 'Dossier à revoir'] : st === 'Confirmé' ? ['f3', 'Planifier la suite'] : ['f0', 'Hors règle'];
const tb = document.createElement('table');
tb.innerHTML = '<thead><tr><th>Entreprise</th><th>Besoin</th><th>Statut</th><th>Jours</th><th>Règle appliquée</th></tr></thead><tbody></tbody>';
pros.forEach(r => { const tr = document.createElement('tr'); [r[0], r[1], r[2], r[3]].forEach((v, k) => { const td = document.createElement('td'); td.textContent = v; if (k === 0) td.className = 'act'; tr.appendChild(td); }); const td = document.createElement('td'); const [c, l] = rule(r); const f = document.createElement('span'); f.className = 'flag ' + c; f.textContent = l; td.appendChild(f); tr.appendChild(td); $('tbody', tb).appendChild(tr); });
$('#ptab').appendChild(tb);
$('#rulesGo').onclick = () => { const p = $('#ptab'); p.classList.toggle('ran'); say(p.classList.contains('ran') ? '6 lignes lues › 2 relances à examiner, 1 dossier à revoir, 1 suite à planifier, 2 hors règle' : 'tableau brut'); };

/* ---------- s15: three studios ---------- */
const studios = [
  {n: 'Fatimzahra MB', s: 'Product & Innovation Studio', r: 'Product Owner · AI Business Architect', p: 'pFM', f: 'product-concept.md', m: 'Créer un concept digital qui rend tangible la nouvelle offre de transformation IA.', d: 'Un concept produit et un parcours utilisateur annoté sur un écran.', a: ['Un utilisateur cible, un problème, une proposition de valeur', 'Un parcours sur un seul écran, avec entrées, sorties et un test', 'Wireframe annoté ou version texte, sans affirmation non prouvée'], b: 'Pas d’outil de design autorisé : wireframe en texte + brief développeur.', x: 'Affiner un vrai prototype ou comparer deux approches avec des sources vérifiées.'},
  {n: 'Mehdi', s: 'Marketing & Sales Studio', r: 'Campaign Owner · AI Business Operator', p: 'pM', f: 'campaign-concept.md', m: 'Préparer un premier visuel et un message commercial pour l’offre partagée.', d: 'Un visuel ou un brief de mise en page, une légende et un appel à l’action.', a: ['Une cible et une offre claires', 'Un visuel, ou un brief de mise en page éditable étiqueté comme tel', 'Aucun témoignage, chiffre ou prix inventé'], b: 'Pas d’outil de design accessible : brief précis (titre, composition, typo, texte) à reproduire dans votre logiciel habituel.', x: 'Un calendrier de trois posts ou l’analyse du fichier fictif de prospects.'},
  {n: 'Fatima Zahra Dakkouni', s: 'Learning & Knowledge Studio', r: 'Learning & Quality Owner', p: 'pFZ', f: 'learning-activity.md', m: 'Transformer une activité classique de conseil ou de formation en expérience digitale interactive réutilisable.', d: 'Une activité interactive : objectif, 3 à 5 questions, règles de retour et checklist qualité.', a: ['Un objectif pédagogique, 3 à 5 questions alignées', 'Des règles de score ou de retour transparentes et illustratives', 'Aucune norme ni donnée client inventée'], b: 'Pas d’outil de prototype : spécification d’écran complète pour un agent de développement.', x: 'Transformer la méthode en skill réutilisable et la tester sur un second cas fictif.'}
];
let stI = store.get('aim-studio', 0);
const drawStudio = () => {
  const s = studios[stI];
  $$('#stTabs button').forEach((b, i) => b.classList.toggle('on', i === stI));
  const box = $('#stInfo'); box.innerHTML = '';
  const add = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; e.textContent = txt; box.appendChild(e); return e; };
  add('p', 'sth', s.s).lang = 'en'; add('p', 'str', s.r).lang = 'en';
  const dl = document.createElement('dl');
  [['Mission', s.m], ['Livrable', s.d], ['Plan B', s.b], ['Extension', s.x + ' Seulement si le livrable principal est fini.']].forEach(([k, v]) => { const dt = document.createElement('dt'); dt.textContent = k; const dd = document.createElement('dd'); dd.textContent = v; dl.append(dt, dd); });
  const dt = document.createElement('dt'); dt.textContent = 'Contrôle qualité'; const dd = document.createElement('dd'); const ul = document.createElement('ul'); s.a.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.appendChild(li); }); dd.appendChild(ul); dl.append(dt, dd);
  box.appendChild(dl);
  $('#stPrompt').textContent = D.prompts[s.p].x; $('#stFile').textContent = s.f.replace('.md', '') + ' · prompt';
};
$('#stTabs').innerHTML = studios.map((s, i) => `<button data-i="${i}">${s.n}</button>`).join('');
$$('#stTabs button').forEach(b => b.onclick = () => { stI = +b.dataset.i; store.set('aim-studio', stI); drawStudio(); say('studio ouvert › ' + studios[stI].s.toLowerCase()); });
$('#stCopy').onclick = () => copy(D.prompts[studios[stI].p].x);
drawStudio();

/* ---------- s16: build choice + honest status ---------- */
const bOuts = ['Questionnaire fictif, score transparent', 'Landing page + aperçu du diagnostic'], sOuts = ['Construit en direct', 'Démo préparée à l’avance', 'Brief consolidé, pas encore construit'];
$$('#bTog button').forEach(b => b.onclick = () => { $$('#bTog button').forEach(x => x.classList.toggle('on', x === b)); $('#bOut').textContent = bOuts[b.dataset.b]; drawLay($('#s16')); say('écran choisi › ' + bOuts[b.dataset.b].toLowerCase()); });
$$('#sTog button').forEach(b => b.onclick = () => { $$('#sTog button').forEach(x => x.classList.toggle('on', x === b)); $('#sOut').textContent = sOuts[b.dataset.s]; drawLay($('#s16')); say('statut affiché › ' + sOuts[b.dataset.s].toLowerCase()); });

/* ---------- s17: show your work ---------- */
const shq = ['Ce que j’ai créé', 'Comment', 'Ce que j’ai vérifié'];
let shv = store.get('aim-show', {});
$('#show').innerHTML = studios.map((s, i) => `<div class="shc rv" style="--d:${i}"><p class="r">${s.n}</p><b lang="en">${s.s}</b>${shq.map((q, k) => `<label for="sh${i}${k}">${q}</label><textarea id="sh${i}${k}" rows="2"></textarea>`).join('')}</div>`).join('');
studios.forEach((_, i) => shq.forEach((_, k) => { const t = $('#sh' + i + k); t.value = shv[i + '-' + k] || ''; t.oninput = () => { shv[i + '-' + k] = t.value; store.set('aim-show', shv); }; }));

/* ---------- s18: next module decision rule ---------- */
const nxR = [['L’information est éparpillée', 'Connected workspace'], ['Les capacités créatives sont limitées', 'Creative studio'], ['La dépendance au développement externe est confirmée', 'Software studio'], ['La fiabilité des résultats est faible', 'Knowledge & skills'], ['Les formations manquent d’interactivité', 'Learning studio'], ['Le suivi commercial est le plus gros manque', 'Sales workflows'], ['Les données ou les droits ne sont pas prêts', 'Gouvernance & organisation des données']];
let nxs = store.get('aim-next', []);
const drawNx = () => {
  const box = $('#nx'); box.innerHTML = '';
  nxR.forEach(([f, m], i) => {
    const b = document.createElement('button'); b.className = 'nr' + (nxs.includes(i) ? ' on' : '');
    b.innerHTML = '<span class="f"><i></i><span></span></span><span class="m" lang="en"></span>'; $('.f span', b).textContent = f; $('.m', b).textContent = m;
    b.setAttribute('aria-pressed', nxs.includes(i));
    b.onclick = () => { nxs = nxs.includes(i) ? nxs.filter(x => x !== i) : [...nxs, i]; store.set('aim-next', nxs); drawNx(); if (nxs.includes(i)) say('module candidat › ' + m.toLowerCase()); };
    box.appendChild(b);
  });
  const c = document.createElement('p'); c.className = 'nc'; c.textContent = nxs.length ? nxs.length + (nxs.length > 1 ? ' modules candidats. À classer par valeur, faisabilité, risque et effort.' : ' module candidat.') : 'Aucun constat coché pour l’instant.'; box.appendChild(c);
};
drawNx();

/* ---------- session clock (formateur) ---------- */
let ck = store.get('aim-clock', {acc: 0, on: false, t0: 0});
const ckEl = $('#clk'), ckD = $('#clkD'), ckB = $('#bClock');
const ckNow = () => ck.acc + (ck.on ? Date.now() - ck.t0 : 0);
const ckDraw = () => {
  const s = Math.floor(ckNow() / 1000); ckEl.textContent = Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0');
  ckB.classList.toggle('on', ck.on);
  const planned = +(secs[cur] && secs[cur].dataset.t || 0), diff = Math.round(s / 60 - planned);
  ckD.textContent = s ? (diff > 0 ? '+' + diff : diff) + ' min' : '';
  ckB.classList.toggle('late', s > 0 && diff > 5);
};
ckB.onclick = () => { if (ck.on) { ck.acc = ckNow(); ck.on = false; } else { ck.t0 = Date.now(); ck.on = true; } store.set('aim-clock', ck); ckDraw(); toast(ck.on ? 'Chrono de séance lancé' : 'Chrono en pause'); };
ckB.ondblclick = () => { ck = {acc: 0, on: false, t0: 0}; store.set('aim-clock', ck); ckDraw(); toast('Chrono remis à zéro'); };
setInterval(ckDraw, 1000); ckDraw();

/* Hero: static 2D SVG, no WebGL dependency. */

/* ---------- modes ---------- */
let mode = store.get('aim-mode', 'pres');
const setMode = (m) => { mode = m; store.set('aim-mode', m); document.body.classList.toggle('pres', m === 'pres'); $$('.mode button').forEach(b => b.classList.toggle('on', b.dataset.m === m)); if (m === 'pres') closeAll(); };
$$('.mode button').forEach(b => b.onclick = () => { setMode(b.dataset.m); toast(b.dataset.m === 'pres' ? 'Mode présentation : script masqué' : 'Mode formateur : script disponible'); });
setMode(mode);

/* ---------- workshops ---------- */
const WS = window.AIM_WS || {};
const wsm = $('#wsm');
let wsLeft = 0, wsTot = 0, wsRun = false, wsLast = 0, wsJob;
const wsDraw = () => { const s = Math.ceil(wsLeft); $('#wsClock').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const wsStop = () => { wsRun = false; clearInterval(wsJob); $('#wsGo').textContent = 'Démarrer'; };
$('#wsGo').onclick = () => {
  if (wsRun) { wsStop(); $('#wsGo').textContent = 'Reprendre'; return; }
  if (!wsLeft) wsLeft = wsTot;
  wsRun = true; wsLast = Date.now(); $('#wsGo').textContent = 'Pause';
  wsJob = setInterval(() => { const n = Date.now(); wsLeft = Math.max(0, wsLeft - (n - wsLast) / 1000); wsLast = n; wsDraw(); if (!wsLeft) { wsStop(); toast('Temps de l’atelier écoulé'); } }, 250);
};
$('#wsRs').onclick = () => { wsStop(); wsLeft = wsTot; wsDraw(); };
const closeWs = () => { wsm.classList.remove('on'); wsm.setAttribute('aria-hidden', 'true'); };
$('#wsX').onclick = closeWs;
wsm.addEventListener('click', e => { if (e.target === wsm) closeWs(); });
const openWs = (id) => {
  const w = WS[id]; if (!w) return; closeAll();
  const sec = document.getElementById(id);
  $('#wsC').textContent = 'Atelier · ' + ((sec && sec.dataset.label) || '') + ' · ' + w.min + ' min';
  $('#wsT').textContent = w.t; $('#wsG').textContent = w.goal;
  const ol = $('#wsS'); ol.innerHTML = '';
  w.steps.forEach(t => { const li = document.createElement('li'); li.textContent = t; ol.appendChild(li); });
  wsStop(); wsTot = wsLeft = w.min * 60; wsDraw();
  const R = $('#wsR'); R.innerHTML = '';
  const saved = store.get('aim-ws-' + id, {});
  const save = () => store.set('aim-ws-' + id, saved);
  if (w.fields) {
    w.fields.forEach((f, i) => {
      const l = document.createElement('label'); l.textContent = f; l.htmlFor = 'wsf' + i;
      const t = document.createElement('textarea'); t.id = 'wsf' + i; t.value = saved['f' + i] || '';
      t.oninput = () => { saved['f' + i] = t.value; save(); };
      R.append(l, t);
    });
    const ft = document.createElement('div'); ft.className = 'wsf';
    const c = document.createElement('button'); c.className = 'bt p'; c.textContent = 'Copier les réponses';
    c.onclick = () => copy(w.t + '\n\n' + w.fields.map((f, i) => f + ' : ' + (saved['f' + i] || '')).join('\n'));
    const x = document.createElement('button'); x.className = 'bt'; x.textContent = 'Effacer';
    x.onclick = () => { w.fields.forEach((_, i) => { saved['f' + i] = ''; $('#wsf' + i).value = ''; }); save(); };
    ft.append(c, x); R.appendChild(ft);
  }
  if (w.quiz) {
    const q = document.createElement('div'); q.className = 'qz';
    const qq = document.createElement('p'); qq.className = 'q'; qq.textContent = w.quiz.q; q.appendChild(qq);
    const bs = w.quiz.o.map((o, i) => {
      const b = document.createElement('button'); const n = document.createElement('i'); n.textContent = 'ABCDE'[i];
      b.append(n, document.createTextNode(o));
      b.onclick = () => { q.classList.add('done'); bs.forEach((x, k) => { x.classList.toggle('ok', k === w.quiz.a); x.classList.toggle('no', k !== w.quiz.a && k === i); }); say(i === w.quiz.a ? 'bonne réponse ✓' : 'pas tout à fait › regardons pourquoi'); };
      q.appendChild(b); return b;
    });
    const why = document.createElement('p'); why.className = 'why'; why.textContent = w.quiz.w; q.appendChild(why);
    R.appendChild(q);
  }
  if (w.check) {
    const box = document.createElement('div'); box.className = 'cks';
    const sc = document.createElement('p'); sc.className = 'sc';
    const upd = () => { sc.textContent = w.check.filter((_, i) => saved['c' + i]).length + ' / ' + w.check.length + ' cochés'; };
    w.check.forEach((c, i) => {
      const l = document.createElement('label'); const cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = !!saved['c' + i];
      cb.onchange = () => { saved['c' + i] = cb.checked; save(); upd(); };
      l.append(cb, document.createTextNode(c)); box.appendChild(l);
    });
    box.appendChild(sc); upd(); R.appendChild(box);
  }
  wsm.classList.add('on'); wsm.setAttribute('aria-hidden', 'false');
  say('atelier lancé › ' + w.t.toLowerCase());
  setTimeout(() => $('#wsX').focus(), 50);
};
Object.keys(WS).forEach(id => {
  const sec = document.getElementById(id); if (!sec) return;
  let acts = $('.acts', sec);
  if (!acts) { acts = document.createElement('div'); acts.className = 'acts'; ($('.txt', sec) || $('.stmt', sec) || sec).appendChild(acts); }
  const b = document.createElement('button'); b.className = 'bt ws';
  b.innerHTML = '<span class="ic">✦</span> Atelier · ' + WS[id].min + ' min';
  b.onclick = () => openWs(id); acts.prepend(b);
});

setCur(0);
if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 50); }
}

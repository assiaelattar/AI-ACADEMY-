
{
const P = window.WB_PERSON, PR = window.WB_PROMPTS;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = 'aim-wb-' + P.id;
const store = {get(){try{return JSON.parse(localStorage.getItem(KEY)) || {}}catch(e){return {}}}, set(v){try{localStorage.setItem(KEY, JSON.stringify(v))}catch(e){}}};
let V = store.get();
const save = () => { store.set(V); progress(); };
const toastEl = $('#toast'); let tt;
const toast = m => { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('on'), 1700); };
const copy = async (t) => { try { await navigator.clipboard.writeText(t); toast('Copié. Collez-le dans votre outil d’IA'); } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} a.remove(); toast(ok ? 'Copié' : 'Sélectionnez le texte du prompt pour le copier'); } };
const v = (k, d = '') => (V[k] || '').trim() || d;
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

$('#who').textContent = P.name + ' · ' + P.studio;
$('#hName').textContent = P.name;
$('#hStudio').textContent = P.studio + ' · ' + P.role;

const CAPS = ['Graphic design', 'Software development', 'Community management', 'Video & audio production', 'Market research', 'Data analysis', 'Workflow automation', 'AI assistants & agents', 'Digital learning', 'Knowledge management', 'CRM & sales', 'Project management'];
const CST = ['inconnue', 'maîtrisée', 'limitée', 'externalisée', 'indisponible'];
const CST_EN = ['unknown', 'mastered', 'limited', 'outsourced', 'unavailable'];
const KCOL = ['KEEP', 'OPTIMIZE', 'CONNECT', 'UPGRADE', 'BUILD'];
const INVC = [['w', 'Workflow'], ['t', 'Outil'], ['l', 'Plan / licence'], ['d', 'Données (lieu général)'], ['f', 'Friction'], ['a', 'Accès / intégration'], ['x', 'Action']];
const INVS = {a: ['Inconnu', 'Vérifié', 'Non disponible'], x: ['—', ...KCOL]};
const invRows = () => V.inv || (V.inv = [{}, {}, {}]);
const invText = () => invRows().filter(r => r.t || r.w).map(r => `- ${r.t || '[tool]'} | workflow: ${r.w || '?'} | plan: ${r.l || 'unknown'} | data: ${r.d || '?'} | friction: ${r.f || '?'} | access/integration: ${r.a || 'Inconnu'} | proposed action: ${r.x && r.x !== '—' ? r.x : 'to decide'}`).join('\n');
const kbRows = () => V.kb || (V.kb = [{}, {}]);

/* each exercise: fields, optional widget, prompts built from answers */
const EX = [
 {id: 'idee', t: 'What could we do tomorrow?', s: 'Une capacité que l’entreprise n’a pas encore', when: 'Screen 02 · 00:03',
  intro: 'Si vous aviez à côté de vous un designer, un développeur, un community manager et un analyste, que pourriez-vous enfin réaliser ?',
  f: [['idea', 'Mon idée', 'Ce que l’on ne peut pas facilement réaliser aujourd’hui', 3, 1], ['cap', 'La capacité qui manque', 'design, développement, contenu, analyse…'], ['out', 'Le résultat business attendu', '']],
  pr: [() => ({t: 'Explorer mon idée', x: `Act as a pragmatic business and AI capability advisor. I work at AIM Performance as ${P.roleEn}. Here is something our small team cannot easily do today:

Idea: ${v('idea', '[my idea]')}
Missing capability: ${v('cap', '[missing capability]')}
Expected business outcome: ${v('out', '[expected outcome]')}

Ask me at most three questions. Then explain which parts AI could realistically support, which parts still need a professional, and one small experiment I could run in a week with fictional data. Do not assume our current staffing or tools. Communicate in French.`})]},
 {id: 'chaine', t: 'Technology Discovery', s: 'Ma chaîne de travail réelle', when: 'Screen 03 · 00:10',
  intro: 'Choisissez une tâche que vous faites chaque semaine et décrivez-la du début à la fin. Puis lancez l’audit rapide avec votre outil d’IA.',
  f: [['task', 'La tâche', ''], ['tools', 'Les outils utilisés', ''], ['data', 'Où sont les données', 'en général, sans détail confidentiel'], ['hand', 'À qui je passe le relais', ''], ['gap', 'Le maillon qui coince', '', 2, 1]],
  pr: [() => ({t: 'D1 · Audit rapide, avec ce que je sais déjà', x: PR.d1.x + `

What I can already tell you about one of my weekly workflows:
Task: ${v('task', '[task]')}
Tools: ${v('tools', '[tools]')}
Where the data lives (general): ${v('data', '[data location]')}
Handoff: ${v('hand', '[who receives it]')}
Where it breaks: ${v('gap', '[friction]')}`})]},
 {id: 'inv', t: 'Your actual ecosystem', s: 'Mon inventaire d’outils', when: 'Screen 04 · 00:12',
  intro: 'Une ligne par outil réellement utilisé. Si vous ne savez pas, laissez « Inconnu » : c’est une bonne réponse, elle dit quoi vérifier.',
  w: 'inv',
  pr: [() => ({t: 'Analyser mon inventaire', x: `Act as a pragmatic technology strategist. Below is my own first-pass inventory of the tools I use at AIM Performance (${P.roleEn}). Separate confirmed facts from unknowns. For each tool, suggest KEEP, OPTIMIZE, CONNECT, UPGRADE or BUILD with one sentence of reasoning, and list what I must verify (plan, permissions, official integration availability) before acting. Prioritize existing tools. Do not claim any integration exists unless I confirmed it. Communicate in French.

My inventory:
${invText() || '- [add rows in the table]'}`})]},
 {id: 'caps', t: 'Capability Gaps', s: 'Ce que l’entreprise maîtrise, ou pas encore', when: 'Screen 05 · 00:30',
  intro: 'Pour chaque capacité, choisissez un état. Sans preuve (qui le fait, comment), elle reste « inconnue ».',
  w: 'caps',
  pr: [() => ({t: 'Prioriser les manques', x: `Act as an organizational capability advisor. Here is my first-pass view of AIM Performance's capabilities (my personal view as ${P.roleEn}, not verified):

${CAPS.map((c, i) => `- ${c}: ${CST_EN[+(V['cap' + i] || 0)]}`).join('\n')}

Treat "unknown" as something to verify, never as "missing". Identify the three gaps that matter most for my role, what evidence I should collect to confirm each one, and where AI assistance could help versus where a professional is still needed. Communicate in French.`})]},
 {id: 'ctx', t: 'Context changes results', s: 'Le même modèle, deux résultats', when: 'Screen 08 · 00:52',
  intro: 'Faites le test vous-même : prompt A dans une conversation neuve, puis prompt B avec le brief dans une autre conversation. Comparez.',
  f: [['diff', 'Ce qui change entre les deux réponses', '', 3, 1]],
  pr: [() => PR.d2a, () => ({t: PR.d2.t, x: PR.d2.x + '\n\n---\nFictional client brief:\n' + PR.brief.x})]},
 {id: 'kb', t: 'Keep. Optimize. Connect. Upgrade. Build.', s: 'Mes décisions sur mes outils', when: 'Screen 09 · 01:00',
  intro: 'Placez un ou deux outils ou workflows réels. Notez de 1 à 3 : valeur, faisabilité, confidentialité (3 = peu sensible), effort (3 = facile).',
  w: 'kb', f: [['path', 'Mon chemin pratique principal', '', 2, 1], ['planb', 'Mon plan B si l’outil n’est pas disponible', '', 2, 1]],
  pr: [() => ({t: 'Préparer ma première expérience', x: `Act as a pragmatic AI adoption coach. These are my technology decisions from today's workshop at AIM Performance (${P.roleEn}):

${kbRows().filter(r => r.n).map(r => `- ${r.n} → ${KCOL[+(r.c || 0)]} (value ${r.v || 2}, feasibility ${r.f || 2}, confidentiality ${r.s || 2}, learning effort ${r.e || 2})`).join('\n') || '- [add items above]'}
Main practical path: ${v('path', '[my main path]')}
Fallback if a tool is unavailable: ${v('planb', '[fallback]')}

Design one small, safe experiment for my main path that I can run in the next two weeks with fictional or authorized data only. Give the steps, what success looks like, what could go wrong, and what needs approval. No new subscriptions unless clearly justified. Communicate in French.`})]},
 {id: 'super', t: 'Give AI Superpowers', s: 'Un super-pouvoir pour mon rôle', when: 'Screen 11 · 01:25',
  intro: 'Un collaborateur compétent a besoin de connaissances, de méthodes, d’outils et de limites claires.',
  f: [['know', 'Les connaissances à lui fournir', 'documents de référence, modèles…'], ['tool', 'L’outil ou le connecteur utile', ''], ['deny', 'La permission à refuser absolument', '', 2, 1]],
  pr: [() => ({t: 'Configurer mon assistant de rôle', x: `Act as an AI workspace designer. Help me design an assistant setup for my role at AIM Performance (${P.roleEn}).

Knowledge it should have: ${v('know', '[knowledge]')}
Tool or connector that would help: ${v('tool', '[tool]')}
Permission it must never have: ${v('deny', '[forbidden permission]')}

Propose the instructions, the knowledge to prepare (with fictional examples), the least-privilege permissions, and a simple test to check that answers cite their sources. Check whether the tool I named really offers the needed integration before assuming it; if unsure, say so. Communicate in French.`})]},
 {id: 'skill', t: 'Build reusable expertise', s: 'Mon premier skill', when: 'Screen 13 · 01:40',
  intro: 'Choisissez une méthode que vous expliquez souvent. Décrivez-la ici : le prompt la transforme en skill réutilisable.',
  f: [['sk', 'Ma méthode', 'ex. préparer une proposition, une campagne, une évaluation…', 1, 1], ['skw', 'Quand l’utiliser', ''], ['ski', 'Les entrées nécessaires', ''], ['sks', 'Les étapes, dans l’ordre', '', 4, 1], ['sko', 'Le format du résultat', ''], ['skh', 'Ce qui demande une validation humaine', '']],
  pr: [() => ({t: 'D4 · Transformer ma méthode en skill', x: `Act as a senior knowledge engineering and AI skill design specialist. Convert the following professional method into reusable instructions.

Method: ${v('sk', '[my method]')}
When to use it: ${v('skw', '[activation]')}
Inputs: ${v('ski', '[inputs]')}
Ordered steps: ${v('sks', '[steps]')}
Output format: ${v('sko', '[format]')}
Requires human approval: ${v('skh', '[approval points]')}

Define activation criteria, inputs, ordered steps, output format, constraints, two test cases and a final checklist. Produce a concise SKILL.md draft suitable for adaptation to my actual tool. Do not claim it is installed or activated unless the tool confirms it. Test it on a fictional case and explain what would still require professional judgment. Technical instructions in English; client-facing sample output in French.`})]},
 {id: 'studio', t: 'Build your first artifact', s: P.studio, when: 'Screens 14–15 · 01:50 · 35 min', w: 'studio',
  intro: P.mission,
  f: [['art', 'Mon livrable (collez ou résumez ici)', '', 5, 1], ['hyp', 'Hypothèses et points à faire valider', '', 3, 1]],
  pr: [() => PR[P.prompt], () => PR.brief, () => ({t: 'Préparer mon fichier de passage de relais · ' + P.file, x: `Act as my editor. Turn my workshop output into a clean handoff file named ${P.file}, for a trainer who will consolidate three studio outputs into one prototype screen. Keep it short and structured: purpose, target user, what I produced, inputs, expected output, one test, open assumptions, items requiring approval. Do not add facts, figures or claims that are not in my notes. Write the handoff in English, keep any client-facing copy in French.

My output:
${v('art', '[my artifact]')}

Assumptions and items to validate:
${v('hyp', '[assumptions]')}`})]},
 {id: 'show', t: 'Show your work', s: 'Ma restitution en 2 minutes', when: 'Screen 17 · 02:50',
  intro: 'Ce que j’ai créé, comment, et ce que j’ai vérifié.',
  f: [['sh1', 'Ce que j’ai créé', '', 2, 1], ['sh2', 'Comment', '', 2], ['sh3', 'Ce que j’ai vérifié', '', 2]]},
 {id: 'next', t: 'Your next AI capability', s: 'Mon exercice d’ici la prochaine séance', when: 'Screen 18 · 02:56',
  f: [['nx1', 'La priorité collective retenue', ''], ['nx2', 'Mon exercice individuel', ''], ['nx3', 'L’inconnue à vérifier', '', 2, 1]],
  pr: [() => ({t: 'Planifier mon exercice', x: `Act as an AI adoption coach. After today's workshop at AIM Performance, my role is ${P.roleEn}.

Team priority chosen: ${v('nx1', '[priority]')}
My individual practice exercise: ${v('nx2', '[exercise]')}
Unknown I must verify before next session: ${v('nx3', '[unknown]')}

Turn this into a short plan for the next two weeks: three practice sessions of 30 minutes, what to produce each time, how to check quality, and how to verify the unknown safely. Use only fictional or authorized data. Communicate in French.`})]}
];

const field = ([k, label, ph, rows, wide]) => {
  const d = el('div', 'f' + (wide ? ' w' : '')); const l = el('label'); l.htmlFor = 'f-' + k; l.textContent = label; if (ph) { const s = el('small', '', ' · ' + ph); l.appendChild(s); }
  const t = el('textarea'); t.id = 'f-' + k; t.rows = rows || 2; t.value = V[k] || '';
  t.oninput = () => { V[k] = t.value; save(); refresh(); };
  d.append(l, t); return d;
};
const prBoxes = [];
const promptBox = (fn) => {
  const b = el('div', 'pr'); const h = el('div', 'ph'); const tt = el('span'); const c = el('button', 'cp', 'Copier le prompt'); h.append(tt, c);
  const pre = el('pre'); pre.tabIndex = 0; b.append(h, pre);
  const draw = () => { const p = fn(); tt.textContent = p.t; pre.textContent = p.x; };
  c.onclick = () => copy(fn().x); prBoxes.push(draw); draw(); return b;
};
const refresh = () => prBoxes.forEach(f => f());

const widgets = {
  inv: (box) => {
    const tw = el('div', 'tw'); const tb = el('table'); tw.appendChild(tb); box.appendChild(tw);
    const draw = () => {
      tb.innerHTML = ''; const hr = el('tr'); INVC.forEach(([, l]) => hr.appendChild(el('th', '', l))); hr.appendChild(el('th')); const th = el('thead'); th.appendChild(hr); tb.appendChild(th);
      const bd = el('tbody');
      invRows().forEach((r, i) => {
        const tr = el('tr');
        INVC.forEach(([k, l]) => { const td = el('td'); let e; if (INVS[k]) { e = el('select'); INVS[k].forEach(o => e.appendChild(el('option', '', o))); e.value = r[k] || INVS[k][0]; e.onchange = () => { r[k] = e.value; save(); refresh(); }; } else { e = el('input'); e.value = r[k] || ''; if (k === 'l') e.placeholder = 'inconnu'; e.oninput = () => { r[k] = e.value; save(); refresh(); }; } e.setAttribute('aria-label', l + ', ligne ' + (i + 1)); td.appendChild(e); tr.appendChild(td); });
        const td = el('td'); const x = el('button', 'rm', '✕'); x.setAttribute('aria-label', 'Supprimer la ligne ' + (i + 1)); x.onclick = () => { invRows().splice(i, 1); if (!invRows().length) invRows().push({}); save(); draw(); refresh(); }; td.appendChild(x); tr.appendChild(td); bd.appendChild(tr);
      });
      tb.appendChild(bd);
    };
    draw();
    const a = el('div', 'acts'); const add = el('button', 'bt', '+ Ajouter une ligne'); add.onclick = () => { invRows().push({}); save(); draw(); }; a.appendChild(add); box.appendChild(a);
  },
  caps: (box) => {
    const g = el('div', 'caps'); box.appendChild(g);
    CAPS.forEach((c, i) => { const d = el('div', 'cap' + (+(V['cap' + i] || 0) ? ' set' : '')); d.appendChild(el('b', '', c)); const s = el('select'); s.setAttribute('aria-label', c); CST.forEach((o, j) => { const op = el('option', '', o); op.value = j; s.appendChild(op); }); s.value = V['cap' + i] || 0; s.onchange = () => { V['cap' + i] = s.value; d.classList.toggle('set', +s.value > 0); save(); refresh(); }; d.appendChild(s); g.appendChild(d); });
  },
  kb: (box) => {
    const tw = el('div', 'tw'); const tb = el('table'); tb.style.minWidth = '640px'; tw.appendChild(tb); box.appendChild(tw);
    const cols = [['n', 'Outil ou workflow'], ['c', 'Colonne'], ['v', 'Valeur'], ['f', 'Faisabilité'], ['s', 'Confidentialité'], ['e', 'Effort']];
    const draw = () => {
      tb.innerHTML = ''; const hr = el('tr'); cols.forEach(([, l]) => hr.appendChild(el('th', '', l))); hr.appendChild(el('th')); const th = el('thead'); th.appendChild(hr); tb.appendChild(th);
      const bd = el('tbody');
      kbRows().forEach((r, i) => { const tr = el('tr'); cols.forEach(([k, l]) => { const td = el('td'); let e; if (k === 'n') { e = el('input'); e.value = r.n || ''; e.oninput = () => { r.n = e.value; save(); refresh(); }; } else { e = el('select'); const opts = k === 'c' ? KCOL : ['1', '2', '3']; opts.forEach((o, j) => { const op = el('option', '', o); op.value = k === 'c' ? j : o; e.appendChild(op); }); e.value = r[k] || (k === 'c' ? 0 : '2'); e.onchange = () => { r[k] = e.value; save(); refresh(); }; } e.setAttribute('aria-label', l + ', ligne ' + (i + 1)); td.appendChild(e); tr.appendChild(td); }); const td = el('td'); const x = el('button', 'rm', '✕'); x.setAttribute('aria-label', 'Supprimer'); x.onclick = () => { kbRows().splice(i, 1); if (!kbRows().length) kbRows().push({}); save(); draw(); refresh(); }; td.appendChild(x); tr.appendChild(td); bd.appendChild(tr); });
      tb.appendChild(bd);
    };
    draw();
    const a = el('div', 'acts'); const add = el('button', 'bt', '+ Ajouter'); add.onclick = () => { kbRows().push({}); save(); draw(); }; a.appendChild(add); box.appendChild(a);
  },
  studio: (box) => {
    const two = el('div', 'two');
    [['Livrable attendu', P.deliverable], ['Plan B', P.fallback]].forEach(([h, t]) => { const b = el('div', 'box'); b.appendChild(el('b', '', h)); b.appendChild(document.createTextNode(t)); two.appendChild(b); });
    box.appendChild(two);
    const ck = el('div', 'ck'); const hh = el('div', 'box'); hh.appendChild(el('b', '', 'Contrôle qualité avant le passage de relais')); box.appendChild(hh);
    P.checks.forEach((c, i) => { const l = el('label'); const cb = el('input'); cb.type = 'checkbox'; cb.checked = !!V['ck' + i]; cb.onchange = () => { V['ck' + i] = cb.checked; save(); }; l.append(cb, document.createTextNode(c)); ck.appendChild(l); });
    box.appendChild(ck);
    const b = el('div', 'box'); b.appendChild(el('b', '', 'Extension, seulement si le livrable est fini')); b.appendChild(document.createTextNode(P.extension)); box.appendChild(b);
  }
};

const cards = $('#cards'), toc = $('#toc');
EX.forEach((x, i) => {
  const c = el('section', 'card'); c.id = x.id;
  const h = el('div', 'ch'); h.appendChild(el('span', 'n', String(i + 1).padStart(2, '0')));
  const hx = el('div'); const h2 = el('h2', '', x.t); h2.lang = 'en'; hx.append(h2, el('p', 's', x.s), el('p', 't', x.when)); h.appendChild(hx); c.appendChild(h);
  if (x.intro) c.appendChild(el('p', 'intro', x.intro));
  if (x.w) widgets[x.w](c);
  if (x.f) { const g = el('div', 'flds'); x.f.forEach(f => g.appendChild(field(f))); c.appendChild(g); }
  (x.pr || []).forEach(fn => c.appendChild(promptBox(fn)));
  cards.appendChild(c);
  const a = el('a', '', String(i + 1).padStart(2, '0') + ' · ' + x.s); a.href = '#' + x.id; a.dataset.id = x.id; toc.appendChild(a);
});

const filled = (x) => (x.f || []).some(([k]) => (V[k] || '').trim()) || (x.w === 'inv' && invRows().some(r => r.t || r.w)) || (x.w === 'kb' && kbRows().some(r => r.n)) || (x.w === 'caps' && CAPS.some((_, i) => +(V['cap' + i] || 0)));
function progress() {
  const n = EX.filter(filled).length;
  $('#pg').textContent = n + ' / ' + EX.length + ' exercices';
  $('#barI').style.width = (n / EX.length * 100) + '%';
  EX.forEach(x => { const a = $(`.toc a[data-id="${x.id}"]`); if (a) a.classList.toggle('done', filled(x)); });
}
progress();

$('#all').onclick = () => {
  const out = ['Cahier de travail · ' + P.name + ' · ' + P.studio, ''];
  EX.forEach((x, i) => {
    out.push(`## ${String(i + 1).padStart(2, '0')} · ${x.t} · ${x.s}`);
    (x.f || []).forEach(([k, l]) => out.push(`${l} : ${v(k, '—')}`));
    if (x.w === 'inv') out.push(invText() || '—');
    if (x.w === 'caps') CAPS.forEach((c, j) => out.push(`${c} : ${CST[+(V['cap' + j] || 0)]}`));
    if (x.w === 'kb') kbRows().filter(r => r.n).forEach(r => out.push(`${r.n} → ${KCOL[+(r.c || 0)]} (V${r.v || 2} F${r.f || 2} C${r.s || 2} E${r.e || 2})`));
    out.push('');
  });
  copy(out.join('\n'));
};
let wipeArm = 0;
$('#wipe').onclick = (e) => {
  if (Date.now() - wipeArm > 3000) { wipeArm = Date.now(); e.currentTarget.textContent = 'Cliquez encore pour confirmer'; setTimeout(() => { e.target.textContent = 'Effacer mon brouillon local'; }, 3000); return; }
  V = {}; store.set(V); location.reload();
};

// Runs inside the original workbook scope: uses its current fields, including drafts.
const sentKey=KEY+'-delivery';
let delivery;try{delivery=JSON.parse(localStorage.getItem(sentKey))||{};}catch{delivery={};}
const persistDelivery=()=>{try{localStorage.setItem(sentKey,JSON.stringify(delivery));}catch{}};
const snapshot=()=>EX.map(x=>{
 const fields=(x.f||[]).map(([k,label])=>({label,value:v(k)}));
 if(x.w==='inv')invRows().filter(r=>r.t||r.w).forEach((r,i)=>fields.push({label:'Outil '+(i+1),value:INVC.map(([k,l])=>l+' : '+(r[k]||'—')).join('\n')}));
 if(x.w==='caps')CAPS.forEach((c,i)=>{if(+(V['cap'+i]||0))fields.push({label:c,value:CST[+V['cap'+i]]});});
 if(x.w==='kb')kbRows().filter(r=>r.n).forEach((r,i)=>fields.push({label:'Décision '+(i+1),value:r.n+' → '+KCOL[+(r.c||0)]+' (Valeur '+(r.v||2)+', Faisabilité '+(r.f||2)+', Confidentialité '+(r.s||2)+', Effort '+(r.e||2)+')'}));
 if(x.w==='studio'&&P.checks.some((_,i)=>V['ck'+i]))P.checks.forEach((c,i)=>fields.push({label:c,value:V['ck'+i]?'Validé':'Non coché'}));
 return {id:x.id,title:x.s,fields};
});
const submitBar=el('section','send-panel');
submitBar.setAttribute('aria-label','Envoyer au formateur');
const sendButton=el('button','bt p','Envoyer au formateur');sendButton.id='send-workbook';sendButton.type='button';
const sendStatus=el('p','send-status');sendStatus.setAttribute('role','status');sendStatus.setAttribute('aria-live','polite');
submitBar.append(el('strong','','Partager mes réponses avec MakerLab Academy'),el('p','','Votre brouillon reste sur cet appareil. Cliquez pour envoyer la version actuelle à votre formateur. Vous pourrez envoyer une nouvelle version après modification.'),sendButton,sendStatus);
$('#toc').before(submitBar);
let sending=false;
const updateDeliveryStatus=()=>{
 if(sending)return;
 const current=JSON.stringify(snapshot());
 if(delivery.sentAt)sendStatus.textContent=current===delivery.sentBody?'Reçu par votre formateur le '+new Date(delivery.sentAt).toLocaleString('fr-FR')+'.':'Modifications non envoyées. Dernier envoi le '+new Date(delivery.sentAt).toLocaleString('fr-FR')+'.';
 else sendStatus.textContent='Pas encore envoyé au formateur.';
};
sendButton.onclick=async()=>{
 if(sending)return;
 const sections=snapshot(),body=JSON.stringify(sections);
 if(!sections.some(s=>s.fields.some(f=>f.value.trim()))){sendStatus.textContent='Complétez au moins une réponse avant l’envoi.';return;}
 if(body===delivery.sentBody){updateDeliveryStatus();return;}
 if(body.length>48000){sendStatus.textContent='Le cahier est trop volumineux. Réduisez les textes avant l’envoi.';return;}
 if(delivery.pendingBody!==body){delivery.pendingBody=body;delivery.pendingId=crypto.randomUUID();persistDelivery();}
 sending=true;sendButton.disabled=true;sendStatus.textContent='Envoi en cours…';
 try{
  const r=await fetch('https://xynvbugjswyorcbapxqo.supabase.co/functions/v1/training-api',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'workbook.submit',workbook:P.slug,submission_id:delivery.pendingId,sections}),signal:AbortSignal.timeout(25000)});
  const receipt=await r.json();if(!r.ok)throw Error(receipt.error||'Envoi impossible.');
  delivery.sentBody=body;delivery.sentAt=receipt.submitted_at;delivery.receipt=receipt.receipt;delete delivery.pendingBody;delete delivery.pendingId;persistDelivery();sending=false;updateDeliveryStatus();
 }catch(err){sendStatus.textContent=(err.name==='TimeoutError'?'Le délai est dépassé.':err.message)+' Votre brouillon est conservé. Réessayez pour confirmer l’envoi.';}
 finally{sending=false;sendButton.disabled=false;}
};
document.addEventListener('input',updateDeliveryStatus);document.addEventListener('change',updateDeliveryStatus);
updateDeliveryStatus();

}
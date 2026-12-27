'use strict';
// ---- saved progress ----
const KEY = 'csca.v1', LETTERS = 'ABCD';
const VER = 2; // goes up when question types change, because an old seed then builds a different question
const CHANGED = new Set('s.inter s.union f.dom3 e.pow ve.mid pr.same pr.label pr.alt k.ref n.third n.train2 wk.twice wk.atwood mo.push ep.e ep.cap ep.def gs.pt td.case op.between op.crit if.change ph.graph ph.ratio at.lines'.split(' '));
const blank = () => ({v: VER, subject: 'math', theme: '', skills: {}, miss: [], tests: [], run: null, prac: null, day: null});
const isObj = x => x && typeof x === 'object' && !Array.isArray(x);
const okQ = x => Array.isArray(x) && SKILLS[x[0]] && Number.isInteger(x[1]);
const okTest = t => isObj(t) && Array.isArray(t.qs) && t.qs.length && t.qs.every(okQ) && Array.isArray(t.ans) && t.ans.length === t.qs.length && (t.subject === 'math' || t.subject === 'physics');
function clean(x) { // drops anything that is damaged or belongs to a removed question type
  const d = blank(), old = q => x.v !== VER && CHANGED.has(q[0]);
  if (x.subject === 'physics') d.subject = 'physics';
  if (x.theme === 'dark') d.theme = 'dark';
  if (isObj(x.skills)) for (const k in x.skills) { const s = x.skills[k]; if (SKILLS[k] && isObj(s) && s.n >= s.c && s.c >= 0) d.skills[k] = {n: +s.n, c: +s.c, s: +s.s || 0, l: s.l >= 0 && s.l < 4 ? s.l : 0, k: +s.k || 0, t: +s.t || 0}; }
  if (Array.isArray(x.miss)) d.miss = x.miss.filter(m => isObj(m) && okQ([m.id, m.seed])).map(m => ({id: m.id, seed: m.seed, pick: m.pick >= 0 && m.pick < 4 && m.pick !== null && !old([m.id]) ? +m.pick : null, r: m.r ? 1 : 0, due: +m.due || 0}));
  if (Array.isArray(x.tests)) d.tests = x.tests.filter(okTest).map(t => t.qs.some(old) ? {...t, old: 1} : t);
  if (okTest(x.run) && x.run.left > 0) d.run = {...x.run, ans: x.run.ans.map((a, i) => old(x.run.qs[i]) ? null : a), flag: Array.isArray(x.run.flag) ? x.run.flag : [], at: Math.min(Math.max(x.run.at | 0, 0), x.run.qs.length - 1)};
  const p = x.prac; if (isObj(p) && x.v === VER && Array.isArray(p.items) && p.items.length && p.items.every(okQ) && p.at >= 0 && p.at < p.items.length && Array.isArray(p.log) && p.log.every(l => isObj(l) && SKILLS[l.id]) && /^#\/[\w/.-]*$/.test(p.back)) d.prac = p;
  if (isObj(x.day) && isObj(x.day.topic) && isObj(x.day.n) && Object.values(x.day.topic).every(id => TOPICS.some(t => t.id === id))) d.day = x.day;
  return d;
}
function load() {
  let raw = null, x; try { raw = localStorage.getItem(KEY); x = JSON.parse(raw); } catch { /* handled below */ }
  if (isObj(x)) return clean(x);
  if (raw) try { localStorage.setItem(KEY + '.bad', raw); } catch { /* storage is off */ } // keep unreadable progress, the next save writes over it
  return blank();
}
let S = load();
const save = () => {
  S.prac = P && P.at < P.items.length ? {items: P.items, at: P.at, pick: P.pick, right: P.right, log: P.log, back: P.back, redo: P.redo, kind: P.kind} : null;
  let ok = true; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { ok = false; }
  document.body.classList.toggle('unsaved', !ok);
};
// Running practice: {items: [[id, seed]], at, q, pick, right, log, back, redo, kind}. It is kept, so closing the app does not lose it.
let P = S.prac && {...S.prac, q: build(...S.prac.items[S.prac.at])};

const calm = matchMedia('(prefers-reduced-motion: reduce)');
const small = matchMedia('(max-width: 760px)'); // phone layout, the same width as in style.css
const APP = location.protocol === 'app:'; document.body.classList.toggle('app', APP); // false in a phone browser
const PLAYS = APP || location.hostname === 'appassets.androidplatform.net' || location.hostname.endsWith('.github.io'); // videos play on the page in the desktop, Android and iPhone apps

// ---- small helpers ----
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const drawn = new Map(); // a formula is slow to draw on a phone, so each is drawn once
const tex = (s, big) => { const k = (big ? '\\displaystyle ' : '') + s; let h = drawn.get(k); if (!h) { if (drawn.size > 4000) drawn.clear(); drawn.set(k, h = katex.renderToString(k, {throwOnError: false, displayMode: false})); } return h; };
// A full stop or comma after a formula goes inside its last part, so it never starts a line on its own.
const MARK = /^[.,;:!?)]+/, END = '</span></span></span>';
const tx = s => String(s).split('$').map((p, i, a) => {
  if (!(i % 2)) return i ? p.replace(MARK, '') : p;
  const h = tex(p), m = (a[i + 1] || '').match(MARK); if (!m) return h;
  return h.endsWith(END) ? h.slice(0, -END.length) + `<span class="mk">${m[0]}</span>` + END : h + m[0];
}).join('');
const txo = s => /^\$[^$]*\$( [^$]*)?$/.test(s) ? tex(s.split('$')[1], true) + s.split('$')[2] : tx(s); // options: full-size fractions
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const seed = () => Math.floor(Math.random() * 2 ** 31);
const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const T_ = id => TOPICS.find(t => t.id === id);
const mine = () => TOPICS.filter(t => t.subject === S.subject);
const subj = s => s === 'math' ? 'Maths' : 'Physics';
const st = id => S.skills[id] || {n: 0, c: 0, s: 0, l: 0};
const known = id => st(id).s >= 2;
const btn = (act, label, cls = '', extra = '') => `<button type="button" class="btn ${cls}" data-act="${act}" ${extra}>${label}</button>`;
const box = (l, on, cls = '') => `<i class="bx${on ? ' on' : ''} ${cls}">${l}</i>`;
const freqOf = id => { const f = FREQ[T_(id).subject], r = f.rows.filter(x => x[2] === id).map(x => [...x[1]].filter(c => c === '1').length); return [r.length ? Math.max(...r) : 0, f.cols.length]; };
const glyph = id => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[id]}"/></svg>`;
// The syllabus as a metro map: an area is a line, a topic is a station. Lines meet where one topic needs another.
const AREAS = {
  math: [['Algebra', 'sets ineq vec cplx'], ['Functions', 'func prop expo log deriv'], ['Trigonometry', 'trig trigid triggraph'], ['Sequences', 'arith geom'], ['Geometry', 'line circle ellipse hyper parab solid'], ['Probability and data', 'prob stat']],
  physics: [['Motion', 'units kin fall circ grav'], ['Forces and energy', 'force newton work mom'], ['Vibration and waves', 'shm wave'], ['Electricity', 'estat epot circuit'], ['Magnetism', 'mag induc'], ['Heat, light and atoms', 'gas thermo optics interf photo atom']]
};
// Track per area, then station: x, y, label side (a above, b below, r right, l below left), short label.
const MAP = {
  math: {track: ['M100 250H380L520 390H680', 'M380 250H930', 'M380 250L520 110H840', 'M380 250L240 110H100', 'M240 250V370L350 480H910', 'M100 250V480'],
    at: {sets: [100, 250, 'a', 'Sets'], ineq: [240, 250, 'a', 'Inequalities'], func: [380, 250, 'l', 'Functions'], prop: [520, 250, 'b', 'Parity, inverse'], expo: [660, 250, 'b', 'Exponentials'], log: [800, 250, 'b', 'Logarithms'], deriv: [930, 250, 'b', 'Derivatives'], trig: [520, 110, 'a', 'Trig values'], trigid: [680, 110, 'a', 'Angle formulas'], triggraph: [840, 110, 'a', 'Trig graphs'], arith: [240, 110, 'a', 'Arithmetic'], geom: [100, 110, 'a', 'Geometric'], vec: [520, 390, 'b', 'Vectors'], cplx: [680, 390, 'b', 'Complex numbers'], line: [240, 370, 'r', 'Lines'], circle: [350, 480, 'b', 'Circles'], ellipse: [490, 480, 'b', 'Ellipses'], hyper: [630, 480, 'b', 'Hyperbolas'], parab: [770, 480, 'b', 'Parabolas'], solid: [910, 480, 'b', 'Solids'], prob: [100, 370, 'r', 'Probability'], stat: [100, 480, 'r', 'Statistics']}},
  physics: {track: ['M100 110H660', 'M240 110V250H660', 'M520 250L590 180H820', 'M240 250V370H520', 'M520 370H800', 'M820 180L890 250V410L820 480H540'],
    at: {units: [100, 110, 'a', 'Units, vectors'], kin: [240, 110, 'a', 'Straight line'], fall: [380, 110, 'a', 'Free fall'], circ: [520, 110, 'a', 'Circular'], grav: [660, 110, 'a', 'Gravitation'], force: [240, 250, 'l', 'Forces'], newton: [380, 250, 'b', 'Newton’s laws'], work: [520, 250, 'b', 'Work, energy'], mom: [660, 250, 'b', 'Momentum'], shm: [680, 180, 'a', 'Oscillation'], wave: [820, 180, 'a', 'Waves'], estat: [240, 370, 'b', 'Electric field'], epot: [380, 370, 'b', 'Potential'], circuit: [520, 370, 'b', 'Circuits'], mag: [660, 370, 'b', 'Magnetic force'], induc: [800, 370, 'b', 'Induction'], optics: [890, 250, 'r', 'Refraction'], interf: [890, 330, 'r', 'Interference'], photo: [890, 410, 'r', 'Photoelectric'], atom: [820, 480, 'b', 'Atoms'], thermo: [680, 480, 'b', 'First law'], gas: [540, 480, 'b', 'Gases']}}
};
const SYM = {math: ['x', 'f', '\\theta', 'a_n', '\\triangle', '\\sigma'], physics: ['v', 'F', '\\lambda', 'I', 'B', 'T']}; // the letter each area is known by
const areaOf = id => AREAS[T_(id).subject].findIndex(a => a[1].split(' ').includes(id)) + 1;
const SIDE = {a: [0, -33, 'middle'], b: [0, 44, 'middle'], r: [33, 5, 'start'], l: [-22, 40, 'end'], p: [0, 38, 'middle']};
function phoneMap() {
  const ids = AREAS[S.subject].flatMap(a => a[1].split(' ')), X = [64, 172, 280], at = {}; let d = 'M64 30';
  ids.forEach((id, i) => {
    const row = i / 3 | 0, back = row % 2, y = 30 + row * 84, x = X[back ? 2 - i % 3 : i % 3]; at[id] = [x, y, 'p', MAP[S.subject].at[id][3]];
    d += `H${x}`; if (i % 3 === 2 && ids[i + 1]) d += `H${back ? 46 : 298}A42 42 0 0 ${back ? 0 : 1} ${back ? 46 : 298} ${y + 84}`;
  });
  return {track: [d], at, box: `0 0 344 ${Math.ceil(ids.length / 3) * 84 - 2}`};
}
function metro(next) {
  const phone = small.matches, m = phone ? phoneMap() : MAP[S.subject];
  return `<div class="mapbox"><div class="mapin"><svg class="map" viewBox="${m.box || '30 56 1010 482'}" role="group" aria-label="${subj(S.subject)} topics as a metro map">${m.track.map(d => `<path d="${d}" pathLength="1"/>`).join('')}${m.track.map((d, i) => train(d, 15 + i * 3, i * 1.3)).join('')}${mine().map(t => {
    const [x, y, side, label] = m.at[t.id], [dx, dy, anchor] = SIDE[side], k = topicKnown(t), n = t.skills.length;
    return `<a href="#/topic/${t.id}" style="--at: ${Math.round(phone ? y : x * .75)}" class="stop hue a${areaOf(t.id)}${t === next ? ' here' : ''}" aria-label="${esc(t.name)}, ${k} of ${n} question types mastered${t === next ? ', next lesson' : ''}"><title>${esc(t.name)}: ${k} of ${n} mastered</title><circle class="hit" cx="${x}" cy="${y}" r="${phone ? 30 : 24}"/>${t === next ? `<circle class="halo" cx="${x}" cy="${y}" r="25"/>` : ''}<g class="dot"><circle class="st" cx="${x}" cy="${y}" r="18"/><circle class="mid" cx="${x}" cy="${y}" r="4.500"/>${k ? `<circle class="pie" cx="${x}" cy="${y}" r="10.500" pathLength="100" stroke-dasharray="${k / n * 100} 100" transform="rotate(-90 ${x} ${y})"/>` : ''}</g><text x="${x + dx}" y="${y + dy}" text-anchor="${anchor}">${label}</text></a>`;
  }).join('')}</svg></div></div>`;
}
// A train runs to the end of its line, waits, and comes back. None on a phone (they redraw the map all the time) or when animations are off.
const train = (d, dur, at) => calm.matches || small.matches ? '' : `<rect class="train" x="-12" y="-3.5" width="24" height="7" rx="3.5"><animateMotion path="${d}" dur="${dur}s" begin="-${at}s" repeatCount="indefinite" rotate="auto" calcMode="spline" keyPoints="0;1;1;0;0" keyTimes="0;.46;.5;.96;1" keySplines=".45 0 .55 1;0 0 1 1;.45 0 .55 1;0 0 1 1"/></rect>`;
// Slides the menu's selection to a new place, starting from where it is now, also mid-way.
function flow(el, x, y) {
  const old = el.dataset.pos, to = `translate(${x}px, ${y}px)`; if (old === to) return;
  const from = getComputedStyle(el).transform; el.getAnimations().forEach(a => a.cancel()); el.dataset.pos = to; el.style.transform = to;
  if (old && !calm.matches) el.animate([{transform: from}, {transform: to}], {duration: small.matches ? 260 : 380, easing: 'cubic-bezier(.3, 1.15, .4, 1)'});
}
function lenses() { // place the two menu selections and size them to the current layout
  const phone = small.matches, box = $('#nav').getBoundingClientRect(), top = $('#nav').scrollTop;
  // on a phone the menu is fixed to the screen, so its selection is placed on the screen too
  for (const [l, e] of [['#lensSeg', '.seg [aria-pressed=true]'], ['#lensNav', phone ? 'nav .tab' : 'nav [aria-current]']]) {
    const b = $(e).getBoundingClientRect(), L = $(l), n = phone && l === '#lensNav' ? {left: 0, top: 0} : box; L.style.width = b.width + 'px'; L.style.height = b.height + 'px';
    flow(L, b.left - n.left, b.top - n.top + top);
  }
}
function paint() { // theme and subject colours, for the page and for the window buttons
  document.body.dataset.subject = S.subject; document.body.dataset.theme = S.theme || 'light';
  $('meta[name=theme-color]').content = getComputedStyle(document.body).getPropertyValue('--shell').trim();
}
const strip = (ids, cur) => `<ol class="strip">${ids.map(T_).map(t => `<li><a href="#/topic/${t.id}" ${t.id === cur ? 'aria-current="true"' : ''}>${MAP[t.subject].at[t.id][3]}</a></li>`).join('')}</ol>`;
const topicRows = ids => `<ul class="rows group">${ids.map(T_).map(t => `<li><a href="#/topic/${t.id}"><span class="sym" aria-hidden="true">${tex(SYM[t.subject][areaOf(t.id) - 1])}</span><span><b>${t.name}</b><small>${freqText(t.id)}, ${topicKnown(t)} of ${t.skills.length} mastered</small></span><span class="parts" aria-hidden="true">${t.skills.map((_, i) => `<i${i < topicKnown(t) ? ' class="on"' : ''}></i>`).join('')}</span><span class="pill" aria-hidden="true">Open</span></a></li>`).join('')}</ul>`;
const topicKnown = t => t.skills.filter(known).length;

const keyOf = q => { let h = 7; for (const c of q.q + q.o[q.a]) h = Math.imul(h, 31) + c.charCodeAt(0) | 0; return h; }; // the same for the same question
function record(q, pick) {
  const s = S.skills[q.id] ??= {n: 0, c: 0, s: 0, l: 0}, k = keyOf(q);
  s.n++; s.l = pick; if (pick === q.a) { s.c++; if (!s.s || s.k !== k) s.s++; } else s.s = 0; // the same question again does not count towards mastery
  s.k = k; s.t = Date.now(); const D = day(), t = SKILLS[q.id].topic; D.n[t] = (D.n[t] || 0) + 1;
}
function day() { const d = new Date().toLocaleDateString('en-CA'); if (S.day?.d !== d) S.day = {d, topic: {}, n: {}}; return S.day; }
function addMiss(id, sd, pick) {
  for (const m of S.miss) if (m.id === id) m.r = m.due = 0;
  if (!S.miss.some(m => m.id === id && m.seed === sd)) S.miss.unshift({id, seed: sd, pick, r: 0, due: 0}); S.miss.length = Math.min(S.miss.length, 300);
}
function passMiss(id) { // right once: it comes back in two days. Right again: it leaves the list.
  S.miss = S.miss.filter(m => m.id !== id || !m.r); for (const m of S.miss) if (m.id === id) { m.r = 1; m.due = new Date().setHours(0, 0, 0, 0) + 2 * 864e5; }
}

// A new question of this type, not one from the same session and not the last one seen.
function fresh(id, used) {
  let s, k, i = 0; do { s = seed(); k = keyOf(build(id, s)); } while ((used.has(k) || k === S.skills[id]?.k) && ++i < 25);
  used.add(k); return [id, s];
}
const draw = ids => { const used = new Set(); return ids.map(id => fresh(id, used)); };
const OFTEN = {}; for (const s of SITTINGS) for (const id of new Set(s.map)) OFTEN[id] = (OFTEN[id] || 0) + 1;
// Weighted draw: types you got wrong, never tried or have not seen for a week come up more often, and so do types from many past papers. No repeats until all are used.
function choose(ids, n) {
  const w = id => { const s = st(id); return (!s.n ? 3 : s.s === 0 ? 5 : s.s === 1 ? 2 : Date.now() - (s.t || 0) > 7 * 864e5 ? 3 : 1) * (1 + (OFTEN[id] || 0) / 7); };
  const out = [];
  while (out.length < n) {
    let pool = ids.slice();
    while (pool.length && out.length < n) {
      let r = Math.random() * pool.reduce((a, id) => a + w(id), 0), i = 0;
      while (i < pool.length - 1 && (r -= w(pool[i])) > 0) i++;
      out.push(pool.splice(i, 1)[0]);
    }
  }
  return out;
}
// Mixed paper: each slot copies the type a random past sitting had there. A few slots go to syllabus topics the reviews never name.
function paper(subject, n) {
  const maps = SITTINGS.filter(s => s.subject === subject).map(s => s.map), used = {}, ids = [];
  const seen = new Set(maps.flat().map(id => SKILLS[id].topic)), rare = TOPICS.filter(t => t.subject === subject && !seen.has(t.id)).flatMap(t => t.skills);
  for (let i = 0; i < 48; i++) {
    let id, k = 0;
    do id = maps[Math.floor(Math.random() * maps.length)][i]; while (used[id] >= 1 && ++k < 12);
    used[id] = (used[id] || 0) + 1; ids.push(id);
  }
  const R = rng(seed());
  R.sample(Array.from({length: 48}, (_, i) => i), 4).forEach((i, k) => { if (rare.length) ids[i] = R.shuffle(rare)[k % rare.length]; });
  return n === 48 ? ids : R.sample(ids.map((id, i) => [i, id]), n).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}

// ---- questions on the page ----
function options(q, {pick = null, show = false, act = 'pick'} = {}) {
  return `<div class="opts" role="group" aria-label="Answers">${q.o.map((o, i) => {
    const right = show && i === q.a, wrong = show && i === pick && i !== q.a, on = i === pick;
    return `<button type="button" class="opt${on ? ' on' : ''}${right ? ' right' : ''}${wrong ? ' wrong' : ''}" data-act="${act}" data-i="${i}" aria-pressed="${on}" ${show ? 'disabled' : ''}>${box(LETTERS[i], on || right)}<span class="ot">${txo(o)}</span>${right ? '<b class="tag">Right answer</b>' : wrong ? '<b class="tag">Your answer</b>' : ''}</button>`;
  }).join('')}</div>`;
}
const stem = q => `<div class="stem">${tx(q.q)}</div>${q.fig || ''}`;
const solution = q => `<div class="sol"><h3>Solution</h3><div>${tx(q.e)}</div></div>`;
const wrap = (cls, body) => `<div class="wrap ${cls || ''}">${body}</div>`;

// ---- Today ----
function nextExam(sub = S.subject) {
  const now = Date.now();
  for (const e of EXAMS) { const at = Date.parse(sub === 'physics' && e.physics || e.math); if (at + (e.physics ? 0 : 864e5) > now) return {e, at, days: Math.max(0, Math.round((new Date(at).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 864e5))}; }
  return null;
}
const local = (t, time) => new Date(t).toLocaleString('en-GB', {day: 'numeric', month: 'long', ...(time ? {hour: '2-digit', minute: '2-digit'} : {})});
function examFacts() {
  const x = nextExam(), what = subj(S.subject).toLowerCase();
  if (!x) return '<p>No later sitting is listed in this app. See <a href="https://www.csca.cn">csca.cn</a> for new dates.</p>';
  const {e, at, days} = x, [a, b] = e.reg.map(t => Date.parse(t)), now = Date.now();
  const reg = now < a ? `Registration opens ${local(a, true)}, closes ${local(b, true)}.` : now < b ? `<b>Registration is open</b> until ${local(b, true)}.` : 'Registration has closed.';
  return `<p class="count"><b>${days === 0 ? 'Today' : plural(days, 'day')}</b> ${days === 0 ? `is the ${what} exam` : e.physics ? `to the ${what} exam` : `to the ${e.name} sitting`}</p><p>${e.physics ? local(at, true) : e.days}. ${reg} Your local time, dates from csca.ai; confirm on <a href="https://www.csca.cn">csca.cn</a>.</p>`;
}
function nextTopic(sub = S.subject) { // most frequent topic with the least mastered
  const ts = TOPICS.filter(t => t.subject === sub).filter(t => topicKnown(t) < t.skills.length);
  return ts.sort((a, b) => freqOf(b.id)[0] / freqOf(b.id)[1] - freqOf(a.id)[0] / freqOf(a.id)[1] || topicKnown(a) / a.skills.length - topicKnown(b) / b.skills.length)[0];
}
const cardRow = (id, i) => {
  const s = st(id), k = known(id);
  return `<button type="button" class="chip${k ? ' known' : s.n ? ' begun' : ''}" data-act="one" data-id="${id}"><i>${i + 1}</i><span>${SKILLS[id].name}</span><span class="sr">${k ? 'mastered' : s.n ? 'started' : 'not tried'}</span></button>`;
};
const bubble = (id, i) => { const s = st(id), k = known(id), n = SKILLS[id].name; return `<button type="button" class="bub${k ? ' known' : s.n ? ' begun' : ''}" data-act="one" data-id="${id}" data-say="${i + 1}. ${esc(n)}" aria-label="Question ${i + 1}, ${esc(n)}, ${k ? 'mastered' : s.n ? 'started' : 'not tried'}">${i + 1}</button>`; };
// What to do today, from the days left and from what this student knows.
function plan(sub) {
  const D = day(), x = nextExam(sub), n = k => D.n[k] || 0, due = dueMiss(sub).length, rows = [], today = new Date().setHours(0, 0, 0, 0);
  if (x && x.days <= 1) rows.push({k: 'formulas', w: 'All of them', t: 'Read all formulas once', s: 'No new lessons now. Sleep well.', go: '#/formulas'});
  else {
    const id = D.topic[sub] ??= nextTopic(sub)?.id, all = TOPICS.filter(t => t.subject === sub).flatMap(t => t.skills);
    if (id) rows.push({k: 'topics', w: 'Lesson', t: `Lesson: ${T_(id).name}`, s: 'Read it, then practise 10 questions.', n: n(id), go: '#/topic/' + id});
    rows.push({k: 'practice', w: 'All topics', t: '10 mixed questions', s: 'From all topics, the ones you know least first.', n: n('mix ' + sub), act: 'mix'});
    const last = S.tests.find(t => t.subject === sub && t.qs.length > 5)?.t || 0, gap = x && x.days <= 9 ? 2 : 6;
    if (x && (last >= today || last < today - (gap - 1) * 864e5)) { const full = all.filter(known).length > all.length / 3; rows.push({t: full ? 'Full paper' : 'Short test', s: full ? '48 questions, 60 minutes.' : '16 questions, 20 minutes.', done: last >= today, act: 'test', k: 'tests', w: full ? '60 min' : '20 min', size: full ? 48 : 16}); }
  }
  if (due || n('redo ' + sub)) rows.push({k: 'mistakes', w: 'Review', t: due ? `Redo ${plural(due, 'mistake')}` : 'Redo mistakes', s: 'The same types with new numbers.', done: !due, act: 'redo'});
  for (const r of rows) r.done ??= r.n >= 10;
  return rows;
}
const TICK = 'M5 12.500l4.500 4.500L19 7.500';
const startOf = (r, cls, body) => r.go ? `<a class="${cls}" href="${r.go}" aria-label="Open: ${r.t}">${body}</a>` : `<button type="button" class="${cls}" data-act="${r.act}" ${r.size ? `data-k="${r.size}"` : ''} aria-label="Start: ${r.t}">${body}</button>`;
const hero = (k, when, title, text, action) => `<section class="hero hue k-${k}"><div><p class="when">${when}</p><h2>${title}</h2><p>${text}</p><p class="acts">${action}</p></div><span class="tile" aria-hidden="true">${glyph(k)}</span></section>`;
function today() { // the next task as one big card, then all steps of the day
  const rows = plan(S.subject), at = rows.findIndex(r => !r.done), r = rows[at], other = S.subject === 'math' ? 'physics' : 'math', o = plan(other);
  return `${r ? hero(r.k, `Step ${at + 1} of ${rows.length} today`, r.t, r.s + (r.n ? ` ${r.n} of 10 done.` : ''), startOf(r, 'btn', r.go ? 'Open' : r.n ? 'Continue' : 'Start')) : hero('home', 'Today’s plan is finished', `${subj(S.subject)} is done for today`, `Come back tomorrow, or do some ${subj(other).toLowerCase()} now.`, `<button type="button" class="btn" data-act="subject" data-s="${other}">Go to ${subj(other).toLowerCase()}</button>`)}
  <ol class="plan" aria-label="Plan for today">${rows.map((r, i) => `<li class="hue k-${r.k}${r.done ? ' done' : i === at ? ' now' : ''}" style="--n: ${i}">${startOf(r, 'step', `<span class="node">${r.done ? `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${TICK}"/></svg>` : glyph(r.k)}</span><b>${r.k === 'topics' ? MAP[S.subject].at[r.go.split('/')[2]][3] : r.t}</b><small>${r.done ? 'Done' : r.n ? `${r.n} of 10` : r.w}</small>`)}</li>`).join('')}</ol><p class="note">${subj(other)} today: ${o.filter(r => r.done).length} of ${o.length} done.</p>`;
}
function pHome() {
  const p = SITTINGS.find(s => s.subject === S.subject), t = nextTopic(), n = p.map.filter(known).length, date = new Date().toLocaleDateString('en-GB', {weekday: 'long', day: 'numeric', month: 'long'});
  return wrap('home', `<h1>Today <span>${date}</span></h1>
  ${S.run ? hero('tests', 'Test in progress', `${subj(S.run.subject)}: ${S.run.name}`, `${S.run.ans.filter(a => a !== null).length} of ${S.run.qs.length} answered, ${clock(S.run.left)} left.`, btn('resume', 'Continue the test')) : today()}
  <aside class="group facts">${examFacts()}</aside>
  <section class="sec"><div class="shead"><h2>All ${subj(S.subject).toLowerCase()} topics</h2><p>${t ? `Next: ${t.name}, ${freqOf(t.id)[0] ? `asked in ${freqOf(t.id)[0] === freqOf(t.id)[1] ? 'all' : freqOf(t.id)[0] + ' of'} ${freqOf(t.id)[1]} papers on record` : 'on the syllabus'}.` : 'Every question type is mastered. Keep your speed with full papers.'}</p></div>${metro(S.run ? null : t)}</section>
  <section class="sec"><div class="shead"><h2>${p.name} paper, question by question</h2><p>${n} of 48 mastered. Two different ones right in a row fill a circle.</p></div><div class="group"><div class="bubs">${p.map.map(bubble).join('')}</div><p class="say" id="say" aria-hidden="true">Choose a number to practise that question type.</p></div></section>
  ${self.CompressionStream ? `<section class="sec"><h2>Your progress</h2><div class="group"><p>It is saved on this device only. To move it to another phone or computer, copy it here and paste it there.</p><p class="acts small">${btn('copyout', 'Copy progress')}${btn('pastein', 'Paste progress')}</p></div></section>` : ''}`);
}

// ---- Topics ----
const freqText = id => { const [a, b] = freqOf(id); return a ? `${a} of ${b} papers` : SITTINGS.some(s => s.map.some(k => SKILLS[k].topic === id)) ? 'Some papers' : 'Syllabus only'; };
function pTopics() {
  return wrap('', `<header class="head"><h1>${subj(S.subject)} topics</h1></header>${AREAS[S.subject].map(([name, ids]) => `<section class="line hue a${areaOf(ids.split(' ')[0])}"><h2>${name}</h2>${topicRows(ids.split(' '))}</section>`).join('')}`);
}
const pieces = s => { let d = 0, out = ['']; for (const m of s.matchAll(/\\quad|,\\ |\\iff|\\?[^]/g)) { const c = m[0]; if (c === '{') d++; if (c === '}') d--; if (!d && (c === '\\quad' || c === ',\\ ')) out.push(''); else if (!d && c === '\\iff') out.push('\\iff '); else out[out.length - 1] += c; } return out.map(x => x.trim().replace(/,$/, '')).filter(Boolean); };
const fTex = s => pieces(s).map(p => `<span class="fp">${tex(p, true)}</span>`).join(' '); // a formula stays on one line, two formulas may go under each other
const fRows = (t, cover) => t.f.map((f, i) => `<div class="frow"><dt>${f[0]}</dt><dd>${cover ? `<button type="button" class="cover" data-act="reveal" aria-label="Show the formula for ${esc(f[0])}">Show</button><span hidden>${fTex(f[1])}</span>` : fTex(f[1])}${f[2] ? `<small>${tx(f[2])}</small>` : ''}</dd></div>`).join('');
const yt = v => 'https://www.youtube.com/watch?v=' + v[0];
const videoBox = vs => `<div class="vids"><div class="screen" id="screen">${poster(vs[0])}</div><ul class="vidlist">${vs.map((v, i) => `<li>${PLAYS ? `<button type="button" data-act="video" data-v="${v[0]}" aria-pressed="${i === 0}"><b>${v[1]}</b><span>${v[2]}, ${v[3]} min</span></button><a href="${yt(v)}">Open on YouTube</a>` : `<a href="${yt(v)}" target="_blank" rel="noopener"><b>${v[1]}</b></a><span>${v[2]}, ${v[3]} min</span>`}</li>`).join('')}</ul></div>`;
const poster = v => { // in the apps videos play on the page; in a browser they open in YouTube
  const inner = `<img src="https://i.ytimg.com/vi/${v[0]}/hqdefault.jpg" alt=""><span>${PLAYS ? 'Play' : 'Play on YouTube'}: ${v[1]}</span>`;
  return PLAYS ? `<button type="button" class="poster" data-act="video" data-v="${v[0]}">${inner}</button>` : `<a class="poster" href="${yt(v)}" target="_blank" rel="noopener">${inner}</a>`;
};
// One harder question per lesson, always the same one: [question type, seed].
const EXAM = {sets: ['s.count', 1], ineq: ['i.quad2', 2], func: ['f.dom3', 1], prop: ['p.oddval', 1], expo: ['e.cmp', 3], log: ['l.ineq', 1], trig: ['t.simp', 1], trigid: ['d.add', 1], triggraph: ['w.max', 1], arith: ['a.two', 1], geom: ['q.recip', 1], deriv: ['v.ext', 2], line: ['g.through', 1], circle: ['c.tan', 2], ellipse: ['el.par', 1], hyper: ['h.cond', 2], parab: ['b.pf', 4], vec: ['ve.min', 2], cplx: ['z.min', 1], solid: ['so.cone', 1], prob: ['pr.label', 1], stat: ['st.lin', 1], units: ['u.deriv', 1], kin: ['k.stop', 1], fall: ['fa.drag', 1], force: ['fo.slope', 1], newton: ['n.train', 2], circ: ['ci.vert', 4], grav: ['gr.g', 5], work: ['wk.twice', 1], mom: ['mo.bounce', 1], shm: ['sh.graph', 2], wave: ['wa.shift', 1], estat: ['es.hang', 1], epot: ['ep.def', 1], circuit: ['cu.net', 1], mag: ['mg.orbit', 1], induc: ['in.rod', 1], gas: ['gs.pt', 1], thermo: ['td.p', 1], optics: ['op.between', 1], interf: ['if.path', 1], photo: ['ph.graph', 1], atom: ['at.half', 4]};
function examBody(id) { const q = build(...EXAM[id]); return `<h2>Exam-style example</h2><div class="exam2">${stem(q)}<ul class="abcd">${q.o.map((o, i) => `<li><b>${LETTERS[i]}</b> ${tx(o)}</li>`).join('')}</ul><details><summary>Try it first, then open the solution</summary><p><b>Answer: ${LETTERS[q.a]}</b></p><div>${tx(q.e)}</div></details></div>`; }
let tryQ = null;
function pTopic(id) {
  const t = T_(id); if (!t) return pTopics();
  if (t.subject !== S.subject) { S.subject = t.subject; save(); }
  const ts = mine(), i = ts.indexOf(t), first = t.skills[0];
  tryQ = {...build(...fresh(first, new Set())), pick: null};
  return wrap('lesson', `<header class="head">${strip(AREAS[t.subject][areaOf(id) - 1][1].split(' '), id)}<h1>${t.name}</h1><p class="lead">${tx(t.intro)}</p>
    <p class="acts">${btn('topic', 'Practise this topic', 'main', `data-id="${id}"`)}${btn('videos', 'Videos')}</p></header>
  <div class="cols"><div class="read">${t.lesson.map(([h, b]) => `<h2>${h}</h2><p>${tx(b)}</p>`).join('')}${t.fig ? `<figure>${t.fig()}</figure>` : ''}
    <h2>Worked example</h2><p class="exq">${tx(t.ex.q)}</p><ol class="steps">${t.ex.s.map(s => `<li>${tx(s)}</li>`).join('')}</ol>${examBody(id)}</div>
  <aside class="notesby"><h2>Formulas</h2><dl class="fl">${fRows(t)}</dl><h2>Rules</h2><ul class="tick">${t.rules.map(x => `<li>${tx(x)}</li>`).join('')}</ul><h2>Common mistakes</h2><ul class="cross">${t.traps.map(x => `<li>${tx(x)}</li>`).join('')}</ul></aside></div>
  <section class="sec" id="videos"><h2>Videos</h2>${videoBox(t.v)}</section>
  <section class="sec" id="try"><h2>Try one</h2><div id="tryq" class="narrowq">${tryBody()}</div></section>
  <section class="sec"><h2>Question types</h2><div class="types">${t.skills.map(cardRow).join('')}</div></section>
  <p class="pager">${ts[i - 1] ? `<a href="#/topic/${ts[i - 1].id}">Previous: ${ts[i - 1].name}</a>` : '<span></span>'}${ts[i + 1] ? `<a href="#/topic/${ts[i + 1].id}">Next: ${ts[i + 1].name}</a>` : ''}</p>`);
}
const tryBody = () => stem(tryQ) + options(tryQ, {pick: tryQ.pick, show: tryQ.pick !== null, act: 'try'}) + (tryQ.pick !== null ? solution(tryQ) + `<p class="acts">${btn('tryNext', 'Another one', 'main')}</p>` : '');

// ---- Practice ----
function begin(items, back, redo, kind) { P = {items, at: 0, q: build(...items[0]), pick: null, right: 0, log: [], back, redo, kind}; save(); go('#/drill'); }
const practise = (ids, n, back) => begin(draw(choose(ids, n)), back);
function pPractice() {
  return wrap('', `<header class="head"><h1>Practice</h1><p class="lead">New questions on the types the exam uses. You see the solution after each answer.</p>${dueMiss().length ? `<p class="acts phone"><a class="btn" href="#/mistakes">Redo ${plural(dueMiss().length, 'mistake')}</a></p>` : ''}</header>
  ${P && P.at < P.items.length ? `<section class="next"><p>You stopped at question ${P.at + 1} of ${P.items.length}.</p><a class="btn main" href="#/drill">Continue</a></section>` : ''}
  <form class="pform" id="pform"><fieldset><legend>Topics</legend><p class="acts small">${btn('all', 'Select all')}${btn('none', 'Clear')}${btn('weak', 'Not mastered yet')}</p>${AREAS[S.subject].map(([name, ids]) => `<div class="pick"><h3>${name}</h3><div>${ids.split(' ').map(T_).map(t => `<label><input type="checkbox" name="t" value="${t.id}"><span>${t.name}</span></label>`).join('')}</div></div>`).join('')}</fieldset>
  <fieldset><legend>Number of questions</legend><div class="radios">${[5, 10, 20, 40].map(n => `<label><input type="radio" name="n" value="${n}" ${n === 10 ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>
  <p class="acts stay"><button class="btn main">Start practice</button><span id="perr" role="alert"></span></p></form>`);
}
function pDrill() {
  if (!P) return pPractice();
  if (P.at >= P.items.length) {
    const wrong = P.log.filter(x => !x.ok), topics = [...new Set(wrong.map(x => SKILLS[x.id].topic))];
    return wrap('narrow', `<header class="head"><h1>${P.right} of ${plural(P.items.length, 'question')} right</h1><p class="lead">${wrong.length ? 'The ones you missed are saved in Mistakes.' : 'No mistakes this time.'}</p></header>
    <div class="sec">${wrong.length ? `<h2>Look at again</h2><ul class="plain">${topics.map(id => `<li><a href="#/topic/${id}">${T_(id).name}</a>: ${[...new Set(wrong.filter(x => SKILLS[x.id].topic === id).map(x => SKILLS[x.id].name))].join(', ')}</li>`).join('')}</ul>` : '<p>Try more topics together, or a timed test.</p>'}
    <p class="acts">${P.redo ? '<a class="btn main" href="#/mistakes">Back to mistakes</a>' : btn('again', 'Practise again', 'main')}<a class="btn" href="${P.back}">Done</a></p></div>`);
  }
  const q = P.q, sk = SKILLS[q.id], done = P.pick !== null, ok = P.pick === q.a;
  return wrap('narrow', `<div class="bar"><span>Question ${P.at + 1} of ${P.items.length}</span><a href="#/topic/${sk.topic}">${T_(sk.topic).name}: ${sk.name}</a><a href="${P.back}">Stop</a></div>
  <ol class="run" aria-hidden="true">${P.items.map((_, i) => `<li class="${P.log[i] ? P.log[i].ok ? 'ok' : 'no' : ''}${i === P.at ? ' cur' : ''}"></li>`).join('')}</ol><div class="qsheet"><h1 class="sr">Question ${P.at + 1}</h1>${stem(q)}${options(q, {pick: P.pick, show: done})}
  ${done ? `<p class="verdict ${ok ? 'ok' : 'no'}" role="status">${ok ? 'Right.' : `Not quite. The answer is ${LETTERS[q.a]}.`}</p>${solution(q)}<p class="acts">${btn('next', P.at + 1 < P.items.length ? 'Next question' : 'See the result', 'main', 'id="nextb"')}</p>` : '<p class="hint keys">Keys: A to D to answer, Enter for the next question.</p>'}</div>`);
}

// ---- Tests ----
function startTest(kind) {
  const s = SITTINGS.find(x => x.id === kind), subject = s ? s.subject : S.subject, n = s ? 48 : +kind, ids = s ? s.map : n === 5 ? choose(mine().flatMap(t => t.skills), 5) : paper(subject, n);
  const mins = {5: 7, 16: 20, 48: 60}[n];
  const go1 = () => { S.run = {subject, name: s ? `${s.name} pattern` : n === 48 ? 'Full paper' : n === 16 ? 'Short test' : 'Quick check', t: Date.now(), limit: mins * 60, left: mins * 60, qs: draw(ids), ans: ids.map(() => null), flag: [], at: 0}; save(); cache = {}; go('#/test'); };
  if (S.run) ask('A test is already running', 'Starting a new one throws away the answers in the old one.', [['Start a new test', go1], ['Continue the old test', () => go('#/test')]]); else go1();
}
let cache = {};
const tq = (t, i) => cache[t.t + '/' + i] ??= build(...t.qs[i]);
const score = t => Math.round(t.qs.reduce((a, _, i) => a + (t.ans[i] === tq(t, i).a), 0) / t.qs.length * 100);
const avgDate = t => new Date(t).toLocaleDateString('en-GB', {day: 'numeric', month: 'short'});
function pTests() {
  const h = S.tests.map((t, i) => [t, i]).filter(x => x[0].subject === S.subject), best = h.filter(x => x[0].qs.length === 48).map(x => x[0].score);
  return wrap('', `<header class="head"><h1>${subj(S.subject)} tests</h1><p class="lead">The real paper: 48 questions, one right answer each, 60 minutes, 100 points, no calculator.</p><p class="acts phone"><a class="btn" href="#/past">What came up in past exams</a></p></header>
  ${S.run ? `<section class="next"><p>Unfinished: ${S.run.name}, ${subj(S.run.subject).toLowerCase()}, ${clock(S.run.left)} left. The clock stops while the test is closed.</p>${btn('resume', 'Continue', 'main')}</section>` : ''}
  <section class="sec first"><h2>Mixed papers</h2><table class="hist tests"><tbody>${[['48', 'Full paper', '48 questions', '60 min', 'Mixed from every past sitting'], ['16', 'Short test', '16 questions', '20 min', 'Exam pace'], ['5', 'Quick check', '5 questions', '7 min', 'What you know least']].map((k, i) => `<tr><td><b>${k[1]}</b></td><td>${k[2]}</td><td>${k[3]}</td><td>${k[4]}</td><td>${btn('test', 'Start', i ? '' : 'main', `data-k="${k[0]}" aria-label="Start: ${k[1]}"`)}</td></tr>`).join('')}</tbody></table></section>
  <section class="sec"><h2>By past sitting</h2><p class="note">New questions on the types that sitting had. 48 questions, 60 minutes.</p><table class="hist tests"><tbody>${SITTINGS.filter(s => s.subject === S.subject).map(s => `<tr><td><b>${s.name}</b></td><td>${s.level}</td><td>${btn('test', 'Start', '', `data-k="${s.id}" aria-label="Start the ${s.name} test"`)}</td></tr>`).join('')}</tbody></table></section>
  <section class="sec"><h2>Your results</h2>${h.length ? `${best.length ? `<p>Best full paper: <b>${Math.max(...best)}</b> of 100.</p>` : ''}<table class="hist"><thead><tr><th>Date</th><th>Test</th><th>Time</th><th>Score</th></tr></thead><tbody>${h.map(([t, i]) => `<tr${t.old ? '' : ` data-act="go" data-to="#/result/${i}"`}><td>${avgDate(t.t)}</td><td>${t.old ? esc(t.name) : `<a href="#/result/${i}">${esc(t.name)}</a>`}, ${t.qs.length} questions</td><td>${clock(+t.used || 0)}</td><td><span class="bartrack"><i style="width:${+t.score || 0}%"></i></span> ${+t.score || 0}</td></tr>`).join('')}</tbody></table>` : '<p>Nothing yet. Start with the short test: it takes 20 minutes and shows which topics to open first.</p>'}</section>`);
}
function pTest() {
  const t = S.run; if (!t) return pTests();
  const q = tq(t, t.at), n = t.qs.length, a = t.ans.filter(x => x !== null).length;
  return `<div class="exam"><section class="qsheet"><div class="bar"><span>Question ${t.at + 1} of ${n}</span><button type="button" class="flag" data-act="flag" aria-pressed="${t.flag.includes(t.at)}">${t.flag.includes(t.at) ? 'Marked for later' : 'Mark for later'}</button></div><h1 class="sr">Question ${t.at + 1}</h1>${stem(q)}${options(q, {pick: t.ans[t.at], act: 'answer'})}
    <p class="acts">${btn('prev', 'Previous', '', t.at ? '' : 'disabled')}${t.at < n - 1 ? btn('fwd', 'Next', 'main') : btn('finish', 'Hand in', 'main')}</p><p class="hint keys">Keys: A to D to answer, left and right arrows to move, M to mark.</p></section>
  <aside class="omr"><div class="ohead"><div><b id="time" class="${t.left < 300 ? 'late' : ''}" role="timer">${clock(t.left)}</b><span>${a} of ${n} answered</span></div>${btn('finish', 'Hand in')}</div>
    <div class="orows">${t.qs.map((_, i) => `<div class="orow${i === t.at ? ' cur' : ''}"><button type="button" class="no${t.flag.includes(i) ? ' fl' : ''}" data-act="jump" data-i="${i}" aria-label="Question ${i + 1}${t.ans[i] === null ? ', no answer' : ', answered ' + LETTERS[t.ans[i]]}${t.flag.includes(i) ? ', marked' : ''}">${i + 1}</button>${[0, 1, 2, 3].map(j => `<button type="button" tabindex="-1" class="bx${t.ans[i] === j ? ' on' : ''}" data-act="fill" data-q="${i}" data-i="${j}" aria-label="Question ${i + 1}, ${LETTERS[j]}">${LETTERS[j]}</button>`).join('')}</div>`).join('')}</div></aside></div>`;
}
function handIn(late) {
  const t = S.run; if (!t) return;
  const res = {subject: t.subject, name: t.name, t: t.t, qs: t.qs, ans: t.ans, used: Math.round(t.limit - t.left)};
  res.score = score(res);
  t.qs.forEach(([id, sd], i) => { const q = tq(t, i), p = t.ans[i]; if (p === null) { addMiss(id, sd, null); return; } record(q, p); if (p !== q.a) addMiss(id, sd, p); });
  S.tests.unshift(res); S.tests.length = Math.min(S.tests.length, 100); S.run = null; S.subject = t.subject; save();
  go('#/result/0'); if (late) ask('Time is up', 'Your answers were handed in as they were.', [['See the result', () => {}]]);
}
function pResult(i) {
  const t = S.tests[+i]; if (!t || t.old) return pTests();
  const right = t.qs.filter((_, k) => t.ans[k] === tq(t, k).a).length, empty = t.ans.filter(x => x === null).length, by = {};
  t.qs.forEach(([id], k) => { const b = by[SKILLS[id].topic] ??= [0, 0]; b[1]++; if (t.ans[k] === tq(t, k).a) b[0]++; });
  const rows = Object.entries(by).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1] || b[1][1] - a[1][1]), weak = rows.filter(x => x[1][0] < x[1][1]).slice(0, 4).map(x => x[0]);
  return wrap('', `<header class="head"><p class="crumb"><a href="#/tests">Tests</a></p><h1>${t.score} of 100</h1><p class="lead">${esc(t.name)}, ${subj(t.subject).toLowerCase()}. ${right} of ${t.qs.length} right${empty ? `, ${empty} left empty` : ''}, in ${clock(t.used)}.</p>
  <p class="acts">${weak.length ? btn('weakTopics', 'Practise the weakest topics', 'main', `data-t="${weak.join(' ')}"`) : ''}<a class="btn" href="#/tests">Back to tests</a></p></header>
  <div class="cols"><section class="sec"><h2>Your answers</h2><p>Green is right, crossed is wrong, empty means no answer. Choose a number to open the question.</p><div class="orows res">${t.qs.map((_, k) => { const q = tq(t, k), p = t.ans[k]; return `<button type="button" class="orow" data-act="open" data-i="${k}" aria-label="Question ${k + 1}: ${p === null ? 'no answer' : p === q.a ? 'right' : 'wrong'}"><span class="no">${k + 1}</span>${[0, 1, 2, 3].map(j => box(LETTERS[j], j === p || j === q.a, j === q.a ? 'g' : j === p ? 'x' : '')).join('')}</button>`; }).join('')}</div></section>
  <section class="sec"><h2>By topic</h2><table class="hist"><tbody>${rows.map(([id, b]) => `<tr><td><a href="#/topic/${id}">${T_(id).name}</a></td><td><span class="bartrack"><i style="width:${b[0] / b[1] * 100}%"></i></span> ${b[0]} of ${b[1]}</td></tr>`).join('')}</tbody></table></section></div>
  <section class="sec"><h2>Review</h2><p class="acts small">${btn('openWrong', 'Open all I missed')}${btn('closeAll', 'Close all')}</p>${t.qs.map(([id], k) => { const p = t.ans[k], ok = p === tq(t, k).a; return `<details class="rev" id="r${k}" data-ok="${ok}" data-ti="${i}" data-k="${k}"><summary><span class="no">${k + 1}</span><span>${SKILLS[id].name}</span><b class="${ok ? 'ok' : 'no'}">${ok ? 'Right' : p === null ? 'No answer' : 'Wrong'}</b></summary><div></div></details>`; }).join('')}</section>`);
}

// ---- Past exams ----
function pPast() {
  const f = FREQ[S.subject];
  return wrap('', `<header class="head"><h1>Past ${subj(S.subject).toLowerCase()} exams</h1><p class="lead">What came up in each sitting, and how often. The questions in this app are new ones on the same types. The organiser does not allow real questions to be shared, so copies you find online are from memory. Links to the reviews and videos are below.</p></header>
  <section class="sec"><h2>What keeps coming back</h2><div class="scroll"><table class="freq"><thead><tr><th>Topic</th>${f.cols.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${f.rows.map(x => `<tr><td><a href="#/topic/${x[2]}">${x[0]}</a></td>${[...x[1]].map((c, i) => `<td><i class="bx sm${c === '1' ? ' on' : ''}"></i><span class="sr">${c === '1' ? 'yes' : 'no'}</span></td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="note">Filled means the topic was reported in that paper. Source: the CrosslineEdu reviews linked below.${S.subject === 'physics' ? ' The June 2026 physics paper has no public review.' : ''}</p></section>
  ${SITTINGS.filter(s => s.subject === S.subject).map(s => `<section class="sec sit"><div class="shead"><h2>${s.name}</h2><p>${s.level}</p></div><dl class="notes">${s.notes.map(n => `<div><dt>${n[0]}</dt><dd>${n[1]}</dd></div>`).join('')}</dl><details><summary>The 48 question types in our version</summary><p class="note">The review does not describe every question. Open slots are filled with types that come back most.</p><div class="types">${s.map.map(cardRow).join('')}</div></details><p class="acts">${btn('test', 'Take this test', 'main', `data-k="${s.id}"`)}</p></section>`).join('')}
  <section class="sec"><h2>Past papers solved on video</h2>${videoBox(PAST_VIDEOS[S.subject])}</section>
  <section class="sec"><h2>Where to read more</h2><ul class="plain">${PAST_LINKS[S.subject].map(l => `<li><a href="${l[1]}">${l[0]}</a></li>`).join('')}</ul></section>`);
}

// ---- Formulas ----
let cover = false, find = '';
const fHits = () => { const q = find.trim().toLowerCase(); return mine().map(t => ({...t, f: !q || t.name.toLowerCase().includes(q) ? t.f : t.f.filter(f => (f[0] + ' ' + f[2]).toLowerCase().includes(q))})).filter(t => t.f.length); };
const fForm = t => `<section class="form"><h2><a href="#/topic/${t.id}">${t.name}</a></h2><dl class="fl">${fRows(t, cover)}</dl></section>`;
let fRun = 0;
function fList() { // the first topics at once, the rest one at a time so the phone never stops
  const all = fHits(), run = ++fRun; if (!all.length) return '<p>No formula matches. Try a topic name, such as “circle”.</p>';
  const rest = all.slice(3), add = () => { const l = $('#flist'); if (run !== fRun || !l || !rest.length) return; l.insertAdjacentHTML('beforeend', fForm(rest.shift())); setTimeout(add); };
  setTimeout(add); return all.slice(0, 3).map(fForm).join('');
}
function pFormulas() {
  return wrap('', `<header class="head"><h1>${subj(S.subject)} formulas</h1><p class="lead">There is no formula sheet in the exam. Cover them, say each one, then check.</p></header>
  <div class="tools"><input type="search" id="find" placeholder="Search formulas" aria-label="Search formulas" value="${esc(find)}">${btn('cover', cover ? 'Show all' : 'Cover all', '', `aria-pressed="${cover}"`)}</div><div class="fgrid" id="flist">${fList()}</div>`);
}

// ---- Mistakes ----
const myMiss = (sub = S.subject) => S.miss.filter(m => SKILLS[m.id].subject === sub);
const dueMiss = sub => [...new Set(myMiss(sub).filter(m => m.due <= Date.now()).map(m => m.id))]; // question types to redo now
function pMistakes() {
  const m = myMiss(), due = dueMiss();
  return wrap('', `<header class="head"><h1>${subj(S.subject)} mistakes</h1><p class="lead">${m.length ? 'You redo the same type with new numbers. Get it right, and once more two days later, and it leaves this list.' : 'Nothing here. Questions you miss in practice and tests are collected on this page, exactly as you saw them.'}</p>${m.length ? `<p class="acts">${due.length ? btn('redo', due.length > 20 ? 'Redo the first 20' : `Redo ${plural(due.length, 'question type')}`, 'main') : '<span>Nothing to redo today.</span>'}</p>` : '<p class="acts"><a class="btn main" href="#/practice">Start practice</a></p>'}</header>
  ${m.length ? `<div class="sec">${m.map(x => `<details class="rev" data-id="${x.id}" data-seed="${x.seed}" data-pick="${x.pick ?? ''}"><summary><span>${SKILLS[x.id].name}</span><span class="sub">${x.due > Date.now() ? `Right once, back on ${avgDate(x.due)}` : T_(SKILLS[x.id].topic).name}</span></summary><div></div></details>`).join('')}</div>` : ''}`);
}

// ---- navigation ----
const NAV = [['home', 'Today', pHome], ['topics', 'Topics', pTopics], ['practice', 'Practice', pPractice], ['tests', 'Tests', pTests], ['past', 'Past exams', pPast], ['formulas', 'Formulas', pFormulas], ['mistakes', 'Mistakes', pMistakes]];
const PAGES = {...Object.fromEntries(NAV.map(n => [n[0], n[2]])), topic: pTopic, drill: pDrill, test: pTest, result: pResult};
const ICON = { // 24 by 24 outlines
  home: 'M4 6h16v14H4zM4 10.5h16M8.5 3.5V8M15.5 3.5V8', topics: 'M6 8.5V13a4 4 0 0 0 4 4h5.500M6 3.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5M18 14.500a2.500 2.500 0 1 0 0 5a2.500 2.500 0 0 0 0-5',
  practice: 'M4.500 19.500l1-4.500L16 4.500l3.500 3.500L9 18.500zM13.500 7l3.500 3.500', tests: 'M12 5a8 8 0 1 0 0 16a8 8 0 0 0 0-16M12 9v4l2.500 2M9.500 2.500h5',
  past: 'M6 3.500h8.500L18.500 7.500v13H6zM9.500 11h5.500M9.500 15h5.500', formulas: 'M17.500 7V4.500H6.500L12.500 12l-6 7.500h11V17', mistakes: 'M12 3.500a8.500 8.500 0 1 0 0 17a8.500 8.500 0 0 0 0-17M9 9l6 6M15 9l-6 6'
};
const TAB = {past: 'tests', mistakes: 'practice'}; // on a phone these two open from another tab
const PARENT = {topic: 'topics', drill: 'practice', test: 'tests', result: 'tests'};
const go = h => { if (location.hash === h) render(true); else location.hash = h; };
const themeName = () => `<i class="ico"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${!S.theme ? 'M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z' : 'M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400'}"/></svg></i><span>${S.theme ? 'Light page' : 'Dark page'}</span>`;
let lastPage = '';
function render(top) {
  const [name, a, b] = location.hash.replace(/^#\//, '').split('/'), page = PAGES[name] ? name : 'home';
  const f = document.activeElement?.closest?.('[data-act]'), keep = !top && f && `[data-act="${f.dataset.act}"]` + ['i', 'q', 's'].map(k => f.dataset[k] === undefined ? '' : `[data-${k}="${f.dataset[k]}"]`).join('');
  $('#page').innerHTML = PAGES[page](a);
  paint(); $('#page').classList.toggle('enter', !!top); $('#page').classList.remove('shown');
  document.body.classList.toggle('testing', page === 'test' && !!S.run);
  const cur = PARENT[page] || page, n = dueMiss().length; document.body.className = document.body.className.replace(/\b(hue|k-\w+)\b/g, '').trim() + ' hue k-' + cur;
  $('#navc').innerHTML = `<div class="seg" role="group" aria-label="Subject">${['math', 'physics'].map(s => `<button type="button" data-act="subject" data-s="${s}" aria-pressed="${S.subject === s}">${subj(s)}</button>`).join('')}</div>
  <ul>${NAV.map(([id, l]) => `<li class="hue k-${id}${TAB[id] ? ' wide' : ''}"><a href="#/${id}"${(TAB[cur] || cur) === id ? ' class="tab"' : ''} ${cur === id ? 'aria-current="page"' : ''}><i class="ico">${glyph(id)}</i><span class="lbl">${l.replace(' exams', '<span> exams</span>')}</span>${id === 'mistakes' && n ? `<span class="cnt">${n}</span>` : ''}</a></li>`).join('')}</ul><button type="button" class="theme" data-act="theme">${themeName()}</button>`;
  lenses(); { const m = $('.mapbox'), a = $('.map .here .st'); if (a && m.scrollWidth > m.clientWidth) m.scrollLeft += a.getBoundingClientRect().left - m.getBoundingClientRect().left - m.clientWidth / 2; }
  { const s = $('.head .strip'), c = s?.querySelector('[aria-current]'); if (c && s.scrollWidth > s.clientWidth) s.scrollLeft = c.offsetLeft - s.offsetLeft - (s.clientWidth - c.offsetWidth) / 2; }
  const h = $('#page h1'); document.title = (h && page !== 'home' ? h.textContent.trim() + ', ' : '') + 'CSCA Prep';
  if (top) {
    window.scrollTo(0, 0); $('#page').focus({preventScroll: true});
    const at = p => NAV.findIndex(x => x[0] === (PARENT[p] || p)), way = Math.sign(at(page) - at(lastPage)); // the page arrives from the side of the line you came from
    if (!calm.matches) $('#page').firstElementChild.animate(small.matches ? [{opacity: .3}, {opacity: 1}] : [{opacity: 0, transform: `translateY(${way * 26}px)`}, {opacity: 1, transform: 'none'}], {duration: small.matches ? 160 : 340, easing: 'cubic-bezier(.2, .8, .2, 1)'});
  }
  if (b === 'videos') $('#videos')?.scrollIntoView();
  if (page === 'test' && S.run) { const o = $('.orows'), c = $('.orow.cur'); if (o.scrollHeight > o.clientHeight) o.scrollTop = c.offsetTop - o.clientHeight / 2; }
  if (keep) $(keep)?.focus({preventScroll: true});
  lastPage = page; trains();
}
function ask(title, text, buttons) { // a button with a third part stays open
  const d = $('#dlg'); if (d.open) d.close();
  d.innerHTML = `<h2 id="dlgt">${title}</h2><div>${text}</div><p class="acts">${buttons.map((b, i) => `<button type="button" class="btn${i ? '' : ' main'}" data-b="${i}">${b[0]}</button>`).join('')}</p>`;
  d.onclick = e => { const i = e.target.dataset?.b; if (i === undefined) return; if (!buttons[i][2]) d.close(); buttons[i][1](e.target); };
  d.showModal();
}
function play(id) {
  const v = [...TOPICS.flatMap(t => t.v), ...PAST_VIDEOS.math, ...PAST_VIDEOS.physics].find(v => v[0] === id);
  if (!navigator.onLine) { $('#screen').innerHTML = `<p>No internet connection. Connect, then choose the video again.</p>`; return; }
  $('#screen').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&hl=en" title="${esc(v[1])}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  document.querySelectorAll('.vidlist button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === id));
}
function answerDrill(i) {
  if (!P || P.pick !== null || !P.q) return;
  P.pick = i; const ok = i === P.q.a, {id, seed: sd} = P.q; record(P.q, i);
  P.right += ok; P.log.push({id, ok}); if (!ok) addMiss(id, sd, i); else if (P.redo) passMiss(id);
  const k = (P.redo ? 'redo ' : P.kind === 'mix' ? 'mix ' : '') + SKILLS[id].subject, D = day(); D.n[k] = (D.n[k] || 0) + 1;
  save(); render(); $('#page').classList.add('shown'); $('#nextb').focus({preventScroll: true});
  if (small.matches) $('.verdict').scrollIntoView({block: 'start'}); else { $('#nextb').scrollIntoView({block: 'nearest'}); $('.verdict').scrollIntoView({block: 'nearest'}); } // the solution, not the button, is what to look at
}
function answerTest(q, i) { const t = S.run; if (!t) return; t.ans[q] = t.ans[q] === i ? null : i; t.at = q; save(); render(); $(`.opt[data-i="${i}"]`)?.classList.add('just'); }
function move(d) { const t = S.run, k = t.at + d; if (k < 0 || k >= t.qs.length) return; t.at = k; save(); render(); window.scrollTo(0, 0); }
function finish() { const t = S.run, e = t.ans.filter(x => x === null).length; ask('Hand in the test?', e ? `${plural(e, 'question')} without an answer. Guess before you hand in: no official rule we found takes points away for a wrong answer.` : 'Every question has an answer.', [['Hand in', () => handIn()], ['Keep working', () => {}]]); }

const ACT = {
  subject: e => { S.subject = e.dataset.s; save(); const p = location.hash.split('/')[1]; if (['topic', 'result', 'drill', 'test'].includes(p)) go('#/' + PARENT[p]); else render(true); },
  theme: e => { S.theme = S.theme ? '' : 'dark'; save(); paint(); e.innerHTML = themeName(); },
  videos: () => $('#videos').scrollIntoView({behavior: calm.matches || small.matches ? 'auto' : 'smooth'}),
  go: (e, ev) => { if (!ev.target.closest('a')) go(e.dataset.to); },
  one: e => practise([e.dataset.id], 5, location.hash || '#/home'), topic: e => practise(T_(e.dataset.id).skills, Math.max(10, T_(e.dataset.id).skills.length), '#/topic/' + e.dataset.id),
  mix: () => begin(draw(choose(mine().flatMap(t => t.skills), 10)), '#/home', false, 'mix'),
  again: () => begin(draw(P.items.map(x => x[0])), P.back, false, P.kind), next: () => { P.at++; P.pick = null; if (P.at < P.items.length) P.q = build(...P.items[P.at]); save(); render(true); },
  pick: e => answerDrill(+e.dataset.i), try: e => { tryQ.pick = +e.dataset.i; record(tryQ, tryQ.pick); if (tryQ.pick !== tryQ.a) addMiss(tryQ.id, tryQ.seed, tryQ.pick); save(); $('#page').classList.add('shown'); $('#tryq').innerHTML = tryBody(); $('#tryq [data-act=tryNext]').focus({preventScroll: true}); },
  tryNext: () => { tryQ = {...build(...fresh(choose(T_(SKILLS[tryQ.id].topic).skills, 1)[0], new Set([keyOf(tryQ)]))), pick: null}; $('#tryq').innerHTML = tryBody(); },
  all: () => tick(() => true), none: () => tick(() => false), weak: () => tick(id => topicKnown(T_(id)) < T_(id).skills.length),
  test: e => startTest(e.dataset.k), resume: () => go('#/test'), answer: e => answerTest(S.run.at, +e.dataset.i), fill: e => small.matches ? jump(+e.dataset.q) : answerTest(+e.dataset.q, +e.dataset.i), // the circles are too small for a thumb, so on a phone they only open the question
  jump: e => jump(+e.dataset.i), prev: () => move(-1), fwd: () => move(1), finish,
  flag: () => { const t = S.run; t.flag = t.flag.includes(t.at) ? t.flag.filter(x => x !== t.at) : [...t.flag, t.at]; save(); render(); },
  open: e => { const d = $('#r' + e.dataset.i); d.open = true; d.scrollIntoView({block: 'start'}); d.querySelector('summary').focus({preventScroll: true}); },
  openWrong: () => document.querySelectorAll('.rev[data-ok=false]').forEach(d => { d.open = true; }), closeAll: () => document.querySelectorAll('.rev').forEach(d => { d.open = false; }),
  weakTopics: e => practise(e.dataset.t.split(' ').flatMap(id => T_(id).skills), 15, location.hash),
  video: e => play(e.dataset.v), cover: () => { cover = !cover; render(); }, reveal: e => { e.nextElementSibling.hidden = false; e.remove(); },
  redo: () => { const d = dueMiss().slice(0, 20); if (d.length) begin(draw(d), '#/mistakes', true); else go('#/mistakes'); },
  copyout: async () => ask('Copy your progress', `<p>Copy this text, send it to your other device, and choose “Paste progress” there. It holds what you know, your mistakes and your last 3 tests.</p><textarea id="ptext" readonly aria-label="Your progress as text">${await pack()}</textarea>`, [['Copy', async b => { const t = $('#ptext'); t.select(); b.textContent = document.execCommand('copy') || await navigator.clipboard?.writeText(t.value).then(() => 1, () => 0) ? 'Copied' : 'Hold the text to copy it'; }, 1], ['Close', () => {}]]),
  pastein: () => ask('Paste your progress', '<p>Paste the whole text from your other device.</p><textarea id="ptext" aria-label="Progress text"></textarea>', [['Continue', () => takeIn($('#ptext').value)], ['Cancel', () => {}]])
};
function jump(i) { S.run.at = i; save(); render(); if (small.matches) scrollTo(0, 0); }
// Progress as one short piece of text, for another device.
const flowTo = (bytes, s) => new Response(new Blob([bytes]).stream().pipeThrough(s)).arrayBuffer();
async function pack() {
  const small = {v: S.v, subject: S.subject, theme: S.theme, skills: Object.fromEntries(Object.entries(S.skills).map(([k, s]) => [k, [s.n, s.c, s.s, s.l, Math.floor((s.t || 0) / 864e5)]])), miss: S.miss.slice(0, 100).map(m => [m.id, m.seed, m.pick, m.r, m.due]), tests: S.tests.slice(0, 3)};
  return btoa(String.fromCharCode(...new Uint8Array(await flowTo(new TextEncoder().encode(JSON.stringify(small)), new CompressionStream('deflate')))));
}
async function takeIn(text) {
  let d; try {
    const x = JSON.parse(new TextDecoder().decode(await flowTo(Uint8Array.from(atob(text.replace(/\s/g, '')), c => c.charCodeAt(0)), new DecompressionStream('deflate'))));
    for (const k in x.skills) { const [n, c, s, l, t] = x.skills[k]; x.skills[k] = {n, c, s, l, t: t * 864e5}; } x.miss = x.miss.map(([id, seed, pick, r, due]) => ({id, seed, pick, r, due})); d = clean(x);
  } catch { ask('This text does not work', 'It must be the whole text from “Copy progress”, without anything before or after it. Nothing was changed.', [['Try again', () => ACT.pastein()], ['Close', () => {}]]); return; }
  ask('Replace the progress on this device?', `The new progress has ${plural(Object.keys(d.skills).length, 'question type')} practised and ${plural(d.miss.length, 'mistake')}. What is on this device now has ${Object.keys(S.skills).length} and ${S.miss.length}, and will be gone.`, [['Replace', () => { P = null; cache = {}; S = d; save(); render(true); }], ['Keep what is here', () => {}]]);
}
const tick = f => document.querySelectorAll('#pform input[name=t]').forEach(c => { c.checked = f(c.value); });
document.addEventListener('click', ev => { const e = ev.target.closest('[data-act]'); if (e && !e.disabled) ACT[e.dataset.act](e, ev); });
document.addEventListener('submit', ev => { ev.preventDefault(); const f = new FormData(ev.target), t = f.getAll('t'); if (!t.length) { $('#perr').textContent = 'Choose at least one topic.'; return; } practise(t.flatMap(id => T_(id).skills), +f.get('n'), '#/practice'); });
for (const e of ['pointerover', 'focusin']) document.addEventListener(e, ev => { const b = ev.target.closest?.('.bub'); if (b) $('#say').textContent = b.dataset.say; });
document.addEventListener('click', ev => { const a = ev.target.closest('nav a'); if (a?.hash === (location.hash || '#/home')) scrollTo({top: 0, behavior: calm.matches ? 'auto' : 'smooth'}); }); // already here: go to the top
new ResizeObserver(() => lenses()).observe(document.body); addEventListener('resize', () => lenses());
document.addEventListener('input', ev => { if (ev.target.id === 'find') { find = ev.target.value; $('#flist').innerHTML = fList(); } });
document.addEventListener('error', ev => { if (ev.target.tagName === 'IMG') ev.target.remove(); }, true); // no internet: the poster keeps its title
document.addEventListener('toggle', ev => { // build review questions only when opened
  const d = ev.target; if (!d.open || !d.matches('.rev') || d.lastElementChild.innerHTML) return;
  const t = S.tests[d.dataset.ti], q = t ? tq(t, d.dataset.k) : build(d.dataset.id, +d.dataset.seed), p = t ? t.ans[d.dataset.k] : d.dataset.pick === '' ? null : +d.dataset.pick;
  d.lastElementChild.innerHTML = stem(q) + options(q, {pick: p, show: true}) + solution(q);
}, true);
document.addEventListener('keydown', ev => {
  if (ev.ctrlKey || ev.altKey || ev.metaKey || $('#dlg').open || ev.target.matches('input')) return;
  const k = ev.key.toLowerCase(), i = 'abcd'.includes(k) ? 'abcd'.indexOf(k) : '1234'.indexOf(k), test = lastPage === 'test' && S.run;
  if (k.length === 1 && i >= 0) { if (lastPage === 'drill') answerDrill(i); else if (test) answerTest(S.run.at, i); }
  else if (test && k === 'arrowright') { ev.preventDefault(); move(1); } else if (test && k === 'arrowleft') { ev.preventDefault(); move(-1); } else if (test && k === 'm') ACT.flag();
  else if (k === 'enter' && lastPage === 'drill' && P?.pick !== null && P?.at < P?.items.length && !ev.target.closest('button,a')) ACT.next();
});
let tickAt = Date.now();
setInterval(() => { // the clock runs only while the test is on screen
  const now = Date.now(), d = Math.min((now - tickAt) / 1000, 5); tickAt = now;
  if (lastPage !== 'test' || !S.run) return;
  const t = S.run, before = t.left; t.left = Math.max(0, t.left - d);
  const e = $('#time'); if (e) { e.textContent = clock(t.left); e.classList.toggle('late', t.left < 300); }
  if (t.left <= 0) handIn(true); else if (Math.floor(before / 5) !== Math.floor(t.left / 5)) save();
}, 500);
addEventListener('hashchange', () => { if (lastPage === 'test') save(); render(true); });
addEventListener('beforeunload', save);
// trains stop while another window is in front
function trains() { const m = $('.map'); if (m) !APP || document.hasFocus() ? m.unpauseAnimations() : m.pauseAnimations(); }
for (const e of ['focus', 'visibilitychange']) addEventListener(e, () => { if (!document.hidden && lastPage === 'home' && S.day && S.day !== day()) render(); }, true); // left open past midnight: today's plan is a new one
addEventListener('focus', trains); addEventListener('blur', trains);
render();
small.addEventListener('change', () => { if (lastPage === 'home') render(); }); // turning the phone changes the map; other pages keep their video and question
// Draw lesson formulas ahead of time, a few at a time while nothing else happens, so lessons open at once.
const idle = window.requestIdleCallback ? f => requestIdleCallback(f, {timeout: 300}) : (f => setTimeout(() => f({timeRemaining: () => 8}), 60));
(function ahead() {
  const todo = [...TOPICS].sort((a, b) => (b.subject === S.subject) - (a.subject === S.subject)).flatMap(t => [...t.f.flatMap(f => [() => fTex(f[1]), () => f[2] && tx(f[2])]), ...[t.intro, ...t.lesson.map(l => l[1]), t.ex.q, ...t.ex.s, ...t.rules, ...t.traps].map(s => () => tx(s))]);
  // lay out a few lines out of sight: the first use of each maths font is the slow one
  const warm = nextTopic() || mine()[0], box = document.createElement('div'); box.className = 'warm'; box.setAttribute('aria-hidden', 'true');
  todo.unshift(...[...warm.lesson.map(l => tx(l[1])), ...warm.f.map(f => fTex(f[1])), '$\\displaystyle\\sum_{k=1}^{n}\\left(\\dfrac{a}{\\sqrt b}\\right)\\in\\mathbb R$'].map(h => () => { box.innerHTML = h[0] === '$' ? tx(h) : h; document.body.append(box); box.offsetHeight; box.remove(); }));
  // the maths fonts too: the first formula on a page used to stop everything while they loaded
  const fonts = ['400 16px KaTeX_Main', 'italic 400 16px KaTeX_Math', '400 16px KaTeX_AMS', '400 16px KaTeX_Size1', '400 16px KaTeX_Size2', '400 16px KaTeX_Size3', '400 16px KaTeX_Size4', '700 16px KaTeX_Main'].map(f => document.fonts.load(f));
  const step = d => { do todo.shift()?.(); while (todo.length && d.timeRemaining() > 4); if (todo.length) idle(step); };
  Promise.allSettled(fonts).then(() => setTimeout(() => idle(step), 500));
})();

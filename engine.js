'use strict';
// Question engine. A "skill" is one exam question type; make(R) builds a fresh question from a seeded generator,
// so [skill id, seed] is enough to rebuild any question later (mistakes, test review).
const r = String.raw;
const TOPICS = [], SKILLS = {};
function topic(id, subject, name, t) { TOPICS.push({id, subject, name, skills: [], ...t}); }
// opt = {hard:1} marks a question type that tends to sit near the end of the paper
function skill(id, topicId, name, make, opt) {
  const t = TOPICS.find(t => t.id === topicId);
  if (SKILLS[id] || !t) throw new Error('bad skill ' + id);
  SKILLS[id] = {id, topic: topicId, subject: t.subject, name, make, ...opt};
  t.skills.push(id);
}

function rng(seed) { // mulberry32
  let a = seed >>> 0;
  const f = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const R = {
    f, i: (a, b) => a + Math.floor(f() * (b - a + 1)),
    nz: (a, b) => { let x; do x = R.i(a, b); while (!x); return x; },
    pick: a => a[Math.floor(f() * a.length)],
    shuffle: a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
    sample: (a, n) => R.shuffle(a).slice(0, n)
  };
  return R;
}

// ---- number and TeX helpers ----
const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
const nf = x => { // plain number for display: trims float noise, proper minus
  const y = Math.abs(x) < 1e-12 ? 0 : +x.toPrecision(6);
  return String(y).replace('-', '−');
};
const tn = x => nf(x).replace('−', '-'); // same number inside TeX
const fr = (n, d) => { // reduced fraction in TeX
  if (d < 0) { n = -n; d = -d; }
  const g = gcd(n, d) || 1; n /= g; d /= g;
  return d === 1 ? String(n) : (n < 0 ? '-' : '') + r`\frac{${Math.abs(n)}}{${d}}`;
};
const surd = n => { let k = 1; for (let i = 2; i * i <= n; i++) while (n % (i * i) === 0) { n /= i * i; k *= i; } return [k, n]; };
const sq = n => { const [k, m] = surd(n); return m === 1 ? String(k) : (k === 1 ? '' : k) + r`\sqrt{${m}}`; };
const fsq = (a, n, d) => { // (a√n)/d reduced, TeX
  const [k, m] = surd(n); a *= k;
  if (m === 1) return fr(a, d);
  if (d < 0) { a = -a; d = -d; }
  const g = gcd(a, d); a /= g; d /= g;
  const top = (Math.abs(a) === 1 ? '' : Math.abs(a)) + r`\sqrt{${m}}`;
  return (a < 0 ? '-' : '') + (d === 1 ? top : r`\frac{${top}}{${d}}`);
};
const sg = b => b < 0 ? '- ' + tn(-b) : '+ ' + tn(b); // signed constant
const co = (a, v) => a === 1 ? v : a === -1 ? '-' + v : tn(a) + v; // coefficient times letter
const sc = (a, v) => a === 0 ? '' : (a < 0 ? ' - ' : ' + ') + (Math.abs(a) === 1 ? '' : tn(Math.abs(a))) + v; // signed term
const poly = (cs, v = 'x') => { // [a,b,c] -> ax^2+bx+c
  let s = '';
  cs.forEach((c, i) => {
    const p = cs.length - 1 - i, m = p === 0 ? '' : p === 1 ? v : `${v}^${p}`;
    if (!c) return;
    const body = p === 0 ? tn(Math.abs(c)) : (Math.abs(c) === 1 ? '' : tn(Math.abs(c))) + m;
    s += s ? (c < 0 ? ' - ' : ' + ') + body : (c < 0 ? '-' : '') + body;
  });
  return s || '0';
};
const xm = (h, v = 'x') => h === 0 ? v : `(${v} ${sg(-h)})`; // (x - h)
const lineEq = (a, b, c) => { // ax+by+c=0, reduced, leading coefficient positive
  const g = gcd(gcd(a, b), c) || 1; if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
  a /= g; b /= g; c /= g;
  return (a ? co(a, 'x') + sc(b, 'y') : co(b, 'y')) + (c ? ' ' + sg(c) : '') + ' = 0';
};
const T = s => '$' + s + '$';
const sci = x => { // 3.2 × 10⁻⁵ in TeX
  const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = +(x / 10 ** e).toPrecision(3);
  return m === 1 ? `10^{${e}}` : m === -1 ? `-10^{${e}}` : r`${m} \times 10^{${e}}`;
};
// Numeric options: right value, then common wrong values; tops the list up if some coincide. fmt turns a number into text.
function nums(R, c, wrong, fmt) {
  const f = typeof fmt === 'function' ? fmt : x => nf(Number.isInteger(x) ? x : +x.toPrecision(4)) + (fmt ? ' ' + fmt : '');
  const out = [f(c)];
  const step = Number.isInteger(c) ? Math.max(1, Math.round(Math.abs(c) / 5)) : Math.abs(c) / 4;
  const extra = R.shuffle([c * 2, c / 2, c + step, c - step, c + 2 * step, c * 4, c * 3]).filter(x => Math.sign(x) === Math.sign(c) || c === 0);
  for (const w of [...R.shuffle(wrong), ...extra]) {
    if (out.length === 4) break;
    if (Number.isFinite(w) && !out.includes(f(w))) out.push(f(w));
  }
  return out;
}
// Statement questions: one true + three false, or the reverse. Items are [text, reason].
function pickStatement(R, about, trues, falses, askFalse) {
  const inv = askFalse === undefined ? R.f() < 0.4 : askFalse;
  const key = R.pick(inv ? falses : trues), rest = R.sample(inv ? trues : falses, 3);
  return {
    q: `${about.endsWith(':') ? about.slice(0, -1) + ', which' : about + ' Which'} of the following statements is <b>${inv ? 'incorrect' : 'correct'}</b>?`,
    o: [key[0], ...rest.map(x => x[0])],
    e: (inv ? 'The incorrect one: ' : 'The correct one: ') + key[0] + ' ' + key[1] + '<ul>' + rest.map(x => `<li><b>${inv ? 'True' : 'False'}:</b> ${x[0]} ${x[1]}</li>`).join('') + '</ul>'
  };
}

const an = s => s.replace(/\b([Aa]) (?=(?:8\d*|11|18)\b)/g, '$1n '); // "an 8 kg block"
function build(id, seed) { // same seed, same question; numbers that make two options coincide are redrawn
  for (let k = 0; k < 60; k++) {
    const R = rng(seed + k * 1000003), q = SKILLS[id].make(R), all = q.o.map(x => an(String(x))), bare = all.map(x => x.replace(/\{(\w)\}/g, '$1').replace(/\s/g, '')), opts = all.filter((_, i) => bare.indexOf(bare[i]) === i); // \frac1{2} and \frac12 are the same answer
    if (opts.length < 4) continue;
    const right = opts[0], shown = R.shuffle([right, ...opts.slice(1, 4)]);
    return {id, seed, tries: k, q: an(q.q), fig: q.fig || '', o: shown, a: shown.indexOf(right), e: an(q.e)};
  }
  throw new Error(id + ': could not make four different options');
}

// ---- figures ----
// plot({x:[min,max], y:[min,max], curves:[{f|pts, c, dash}], marks:[[x,y,label,dx,dy]], xl, yl, ticks}) -> svg string
function plot(o) {
  const W = o.w || 320, H = o.h || 220, p = 28, [x0, x1] = o.x, [y0, y1] = o.y;
  const X = x => +(p + (x - x0) / (x1 - x0) * (W - 2 * p)).toFixed(1), Y = y => +(H - p - (y - y0) / (y1 - y0) * (H - 2 * p)).toFixed(1);
  const ax = Math.min(Math.max(0, x0), x1), ay = Math.min(Math.max(0, y0), y1);
  const low = o.tx && ay === y0; // with numbers on the axis, its name goes under them, or past the end when the axis runs mid-graph
  let s = `<svg class="fig" viewBox="0 0 ${o.tx && !low ? W + 20 : W} ${low ? H + 12 : H}" role="img" aria-label="${o.alt || 'Graph'}">`;
  if (o.grid !== false) {
    const gx = o.gx || 1, gy = o.gy || 1;
    for (let x = Math.ceil(x0 / gx) * gx; x <= x1 + 1e-9; x += gx) s += `<path class="g" d="M${X(x)} ${p}V${H - p}"/>`;
    for (let y = Math.ceil(y0 / gy) * gy; y <= y1 + 1e-9; y += gy) s += `<path class="g" d="M${p} ${Y(y)}H${W - p}"/>`;
  }
  s += `<path class="ax" d="M${p - 6} ${Y(ay)}H${W - p + 10}m-6 -4l6 4l-6 4M${X(ax)} ${H - p + 6}V${p - 10}m-4 6l4 -6l4 6"/>`;
  s += `<text x="${W - p + (o.tx && !low ? 15 : 12)}" y="${Y(ay) + (low ? 32 : o.tx ? 4 : 16)}" text-anchor="${o.tx && !low ? 'start' : 'end'}">${o.xl || 'x'}</text><text x="${X(ax) + 8}" y="${p - 6}">${o.yl || 'y'}</text>`;
  for (const c of o.curves || []) {
    let d = '', pen = false;
    if (c.pts) d = 'M' + c.pts.map(q => X(q[0]) + ' ' + Y(q[1])).join('L');
    else for (let i = 0; i <= 160; i++) {
      const [a, b] = c.x || [x0, x1], x = a + (b - a) * i / 160, y = c.f(x);
      if (!Number.isFinite(y) || y < y0 - 1e-9 || y > y1 + 1e-9) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + X(x) + ' ' + Y(y); pen = true;
    }
    s += `<path class="c${c.k || 1}${c.dash ? ' dash' : ''}${c.fill ? ' fill' : ''}" d="${d}"/>`;
  }
  for (const t of o.tx || []) s += `<text class="t" x="${X(t)}" y="${Y(ay) + 15}" text-anchor="middle">${nf(t)}</text>`;
  for (const t of o.ty || []) s += `<text class="t" x="${X(ax) - 6}" y="${Y(t) + 4}" text-anchor="end">${nf(t)}</text>`;
  for (const m of o.marks || []) s += (m[5] === 'nodot' ? '' : `<circle class="dot" cx="${X(m[0])}" cy="${Y(m[1])}" r="3.5"/>`) + (m[2] ? `<text x="${X(m[0]) + (m[3] ?? 7)}" y="${Y(m[1]) + (m[4] ?? -7)}">${m[2]}</text>` : '');
  return s + (o.raw ? o.raw(X, Y) : '') + '</svg>';
}
const svg = (w, h, body, alt) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt || 'Diagram'}"><defs><marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" class="ahp"/></marker></defs>${body}</svg>`;
const arrow = (x1, y1, x2, y2, label, dx = 6, dy = -4) => `<path class="arw" d="M${x1} ${y1}L${x2} ${y2}" marker-end="url(#ah)"/>` + (label ? `<text x="${x2 + dx}" y="${y2 + dy}">${label}</text>` : '');

if (typeof module !== 'undefined') Object.assign(globalThis, {r, TOPICS, SKILLS, topic, skill, rng, gcd, nf, tn, fr, surd, sq, fsq, sg, co, sc, poly, xm, lineEq, T, sci, nums, pickStatement, build, plot, svg, arrow});

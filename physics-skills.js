'use strict';
// Physics question types. In every o:[...] the first entry is the right answer. g = 10 m/s² throughout.
const sciU = u => x => T(sci(x)) + ' ' + u; // options in scientific notation

// ---- units ----
const VEC = ['displacement', 'velocity', 'acceleration', 'force', 'momentum', 'impulse', 'electric field strength', 'magnetic flux density'];
const SCA = ['distance', 'speed', 'time', 'mass', 'work', 'kinetic energy', 'power', 'electric potential', 'electric current', 'voltage', 'magnetic flux', 'temperature'];
const cap1 = s => s[0].toUpperCase() + s.slice(1);
skill('u.vec', 'units', 'Vector or scalar', R => {
  const v = R.f() < 0.5, a = R.pick(v ? VEC : SCA), w = R.sample(v ? SCA : VEC, 3);
  return {q: `Which of these physical quantities is a <b>${v ? 'vector' : 'scalar'}</b>?`, o: [a, ...w].map(cap1), e: v ? `${cap1(a)} has a direction and adds like an arrow. ${cap1(w[0])}, ${w[1]} and ${w[2]} have size only.` : `${cap1(a)} has size only${a === 'electric current' ? ', and currents at a junction add like plain numbers' : ''}. ${cap1(w[0])}, ${w[1]} and ${w[2]} are vectors.`};
});
skill('u.count', 'units', 'How many are vectors', R => {
  const n = R.i(1, 4), vs = R.sample(VEC, n), ls = R.shuffle([...vs, ...R.sample(SCA, 5 - n)]);
  return {q: `How many of these five quantities are vectors? ${cap1(ls.join(', '))}.`, o: [n, ...R.sample([1, 2, 3, 4, 5].filter(x => x !== n), 3)], e: `Vector${n > 1 ? 's' : ''}: ${vs.join(', ')}. That is ${n}. The rest have size only.`};
});
skill('u.base', 'units', 'SI base units', R => {
  const B = ['metre', 'kilogram', 'second', 'ampere', 'kelvin', 'mole'], D = ['newton', 'joule', 'watt', 'volt', 'ohm', 'tesla', 'pascal', 'coulomb'];
  const b = R.f() < 0.5, a = R.pick(b ? B : D), w = R.sample(b ? D : B, 3);
  return {q: `Which of these is ${b ? 'an SI <b>base</b> unit' : '<b>not</b> an SI base unit'}?`, o: [a, ...w].map(cap1), e: `The seven base units are the metre, kilogram, second, ampere, kelvin, mole and candela. The ${b ? w[0] : a} is built from them, so it is a derived unit.`};
});
skill('u.deriv', 'units', 'Units in base form', R => {
  const L = [['newton', r`\text{kg·m/s}^2`, r`From $F=ma$: $\text{kg}\times\text{m/s}^2$.`], ['joule', r`\text{kg·m}^2/\text{s}^2`, r`From $W=Fs$: $\text{N·m}=\text{kg·m}^2/\text{s}^2$.`], ['watt', r`\text{kg·m}^2/\text{s}^3`, r`From $P=W/t$: $\text{J/s}=\text{kg·m}^2/\text{s}^3$.`], ['pascal', r`\text{kg/(m·s}^2)`, r`From $p=F/S$: $\text{N/m}^2=\text{kg/(m·s}^2)$.`], ['unit of momentum', r`\text{kg·m/s}`, r`From $p=mv$: $\text{kg}\times\text{m/s}$.`]];
  const a = R.pick(L);
  return {q: `Written in SI base units, the ${a[0]} is`, o: [T(a[1]), ...R.sample(L.filter(x => x !== a), 3).map(x => T(x[1]))], e: a[2]};
});
skill('u.flux', 'units', 'Units of B and flux', R => {
  const L = [['magnetic flux density $B$', 'Tesla (T)', 1], [r`magnetic flux $\Phi$`, 'Weber (Wb)', 1], ['electric field strength $E$', 'Newton per coulomb (N/C)', r`It comes from $E=\dfrac Fq$: force divided by charge.`], ['capacitance $C$', 'Farad (F)', r`It comes from $C=\dfrac QU$: $1\text{ F}=1\text{ C/V}$.`], ['electric charge $q$', 'Coulomb (C)', r`It comes from $q=It$: $1\text{ C}=1\text{ A}\cdot\text{s}$.`], ['electromotive force', 'Volt (V)', 'In spite of its name it is a voltage: energy per charge, not a force.']];
  const a = R.pick(L.slice(0, 2).concat(L)), w = R.sample(L.filter(x => x !== a), 3);
  return {q: `The SI unit of ${a[0]} is the`, o: [a[1], ...w.map(x => x[1])], e: `The unit is the ${a[1][0].toLowerCase() + a[1].slice(1)}. ` + (a[2] === 1 ? r`Two units get swapped most: flux density is in tesla, flux is in weber, and $1\text{ T}=1\text{ Wb/m}^2$.` : a[2])};
});

// ---- straight-line motion ----
skill('k.disp', 'kin', 'Displacement on a curved path', R => {
  const R0 = R.i(2, 9), t = R.pick([2, 4, 5]), k = R.i(0, 2);
  if (k === 0) return {q: `A runner covers exactly half of a circular track of radius ${R0} m. The distance run and the size of the displacement are`, o: [[r`${R0}\pi`, 2 * R0], [2 * R0, r`${R0}\pi`], [r`${2 * R0}\pi`, 0], [r`${R0}\pi`, R0]].map(x => `${T(x[0])} m and ${T(x[1])} m`), e: r`Distance is half the circumference: $\pi R=${R0}\pi$ m. Displacement is the straight line across: $2R=${2 * R0}$ m.`};
  if (k === 1) return {q: `A cabin on a big wheel of radius ${R0 * 10} m makes exactly one full turn. The distance travelled and the displacement are`, o: [[r`${20 * R0}\pi`, 0], [0, r`${20 * R0}\pi`], [r`${20 * R0}\pi`, 20 * R0], [r`${10 * R0}\pi`, 0]].map(x => `${T(x[0])} m and ${T(x[1])} m`), e: r`The path is one circumference, $2\pi R=${20 * R0}\pi$ m. The cabin is back where it started, so the displacement is 0.`};
  const D = 2 * R0;
  return {q: `An object moves along a semicircle of radius ${R0} m from A to C in ${t} s. The size of its average velocity is`, o: nums(R, D / t, [R0 / t, 2 * D / t, +(Math.PI * R0 / t).toFixed(2), D], 'm/s'), e: r`Average velocity uses the displacement, which is the diameter: $2R=${D}$ m. So $\bar v=${D}/${t}=${tn(D / t)}$ m/s. Using the arc would give the average speed instead.`};
});
skill('k.bounce', 'kin', 'Distance and displacement', R => {
  const h = R.i(2, 6), b = R.i(1, h - 1);
  return {q: `A ball is dropped from ${h} m, hits the ground, and is caught when it has bounced up to ${b} m. The distance it travelled and the size of its displacement are`, o: [[h + b, h - b], [h - b, h + b], [h + b, h], [h, b]].map(x => `${x[0]} m and ${x[1]} m`), e: `Path: ${h} m down plus ${b} m up = ${h + b} m. Start to finish: ${h} − ${b} = ${h - b} m, downward.`};
});
skill('k.uni', 'kin', 'Uniform motion', R => {
  const v = R.i(3, 12), t = R.i(2, 5), t2 = t + R.i(2, 5);
  return {q: `A toy car moves at constant speed and covers ${v * t} cm in ${t} s. How far does it go in ${t2} s?`, o: nums(R, v * t2, [v * (t + t2), v * t * t2, v * t + t2, v * (t2 - t)], 'cm'), e: r`Speed: $${v * t}/${t}=${v}$ cm/s. Distance: $${v}\times${t2}=${v * t2}$ cm.`};
});
skill('k.vat', 'kin', 'Constant acceleration', R => {
  const a = R.i(1, 5), t = R.i(2, 8), u = R.pick([0, 0, 2, 4, 6]), m = R.i(0, 1), s = u * t + a * t * t / 2, st = u ? `is moving at ${u} m/s when it starts to accelerate` : 'starts from rest and accelerates';
  return m ? {q: `A car ${st} at ${a} m/s². Its displacement in the next ${t} s is`, o: nums(R, s, [u * t + a * t * t, a * t * t / 2 + u, (u + a * t) * t, u * t + a * t], 'm'), e: r`$s=v_0t+\tfrac12at^2=${u}\times${t}+\tfrac12\times${a}\times${t}^2=${tn(s)}$ m.`}
    : {q: `A car ${st} at ${a} m/s². Its speed ${t} s later is`, o: nums(R, u + a * t, [a * t + u + a, a * t * t, u + a * t / 2, a + t + u], 'm/s'), e: r`$v=v_0+at=${u}+${a}\times${t}=${u + a * t}$ m/s.`};
});
skill('k.vsq', 'kin', 'Acceleration without time', R => {
  const a = R.pick([1, 2, 4, 5]), v = R.pick([20, 30, 40, 60, 80]), s = v * v / (2 * a);
  return R.f() < 0.5 ? {q: `An aircraft starts from rest and reaches ${v} m/s after ${nf(s)} m of runway. Taking the acceleration as constant, it is`, o: nums(R, a, [a * 2, a / 2, v / 10, a + 1.5], 'm/s²'), e: r`No time is given, so use $v^2=2as$: $a=\dfrac{${v}^2}{2\times${tn(s)}}=${a}$ m/s².`}
    : {q: `A vehicle travelling at ${v} m/s brakes at a constant ${a} m/s². How far does it go before it stops?`, o: nums(R, s, [s * 2, v / a, s / 2, v * v / a / 4], 'm'), e: r`$0-v^2=-2as$, so $s=\dfrac{v^2}{2a}=\dfrac{${v * v}}{${2 * a}}=${tn(s)}$ m.`};
});
skill('k.nth', 'kin', 'Distance in the nth second', R => {
  const a = R.pick([2, 4, 6]), n = R.i(2, 5), s = a * (2 * n - 1) / 2;
  return {q: `A body starts from rest with constant acceleration and moves ${a / 2} m in the first second. How far does it move <b>during</b> second number ${n}?`, o: nums(R, s, [a / 2 * n, a / 2 * n * n, a / 2 * (2 * n + 1), a / 2 * (n + 1)], 'm'), e: r`Distances in successive seconds go $1:3:5:\dots$, so second ${n} gives $(2\times${n}-1)\times${a / 2}=${s}$ m. (The total after ${n} s would be ${a / 2 * n * n} m.)`};
});
skill('k.xt', 'kin', 'Reading an x–t graph', R => {
  const a = R.i(1, 2), b = R.i(3, 5), c = R.i(6, 8), h = R.pick([4, 6, 8]), k = R.i(0, 2);
  const fig = plot({x: [0, 8], y: [0, 8], gy: 2, xl: 't / s', yl: 'x / m', tx: [2, 4, 6, 8], ty: [2, 4, 6, 8], curves: [{pts: [[0, 0], [a, h], [b, h], [c, 0]]}], alt: `Position–time graph through (0,0), (${a},${h}), (${b},${h}) and (${c},0)`});
  if (k === 0) return {q: `The graph shows position against time. What is the velocity during the first ${a} s?`, fig, o: nums(R, h / a, [h * a, h / b, h / 2 * a + 1, a / h], 'm/s'), e: r`Velocity is the slope of an $x$–$t$ graph: $${h}/${a}=${tn(h / a)}$ m/s.`};
  if (k === 1) return {q: `The graph shows position against time. Between t = ${a} s and t = ${b} s the body is`, fig, o: ['at rest', 'moving at constant velocity', 'speeding up', 'slowing down'], e: `The position does not change, so the slope is zero and the body is at rest. On a v–t graph the same shape would mean constant velocity.`};
  return {q: `The graph shows position against time. The displacement over the whole ${c} s is`, fig, o: [`0 m`, `${h} m`, `${2 * h} m`, `${nf(h * (c + b - a) / 2)} m`], e: `It ends at x = 0, where it began, so the displacement is 0. The distance is ${2 * h} m. The area under an x–t graph means nothing.`};
});
skill('k.vt', 'kin', 'Reading a v–t graph', R => {
  const a = R.i(1, 3), b = a + R.i(1, 3), c = b + R.i(1, 2), v = R.pick([4, 6, 8]), k = R.i(0, 2);
  const fig = plot({x: [0, 8], y: [0, 8], gy: 2, xl: 't / s', yl: 'v / (m/s)', tx: [2, 4, 6, 8], ty: [2, 4, 6, 8], curves: [{pts: [[0, 0], [a, v], [b, v], [c, 0]]}], alt: `Velocity–time graph through (0,0), (${a},${v}), (${b},${v}) and (${c},0)`});
  if (k === 0) return {q: `The graph shows velocity against time. The acceleration during the first ${a} s is`, fig, o: nums(R, v / a, [v * a, v / c, v * a / 2, -v / a], 'm/s²'), e: r`Acceleration is the slope: $${v}/${a}=${tn(v / a)}$ m/s².`};
  const s = v * (c + b - a) / 2;
  if (k === 1) return {q: `The graph shows velocity against time. The displacement in the whole ${c} s is`, fig, o: nums(R, s, [v * c, v * c / 2, v * (b - a), s + v], 'm'), e: r`Displacement is the area under the line, a trapezium: $\tfrac12\times(${b - a}+${c})\times${v}=${tn(s)}$ m.`};
  return {q: `The graph shows velocity against time. What happens between t = ${b} s and t = ${c} s?`, fig, o: ['It slows down but keeps moving forward', 'It moves back toward the start', 'It is at rest', 'It moves forward faster and faster'], e: 'The velocity is still positive, so it moves forward. It is getting smaller, so the body slows down. It would only turn back if the line went below the axis.'};
});
skill('k.stop', 'kin', 'Safe driving distance', R => {
  const v = R.pick([20, 30]), t = R.pick([0.5, 1]), a = R.pick(v === 20 ? [4, 5, 8] : [5, 6, 7.5]), d1 = v * t, d2 = v * v / (2 * a);
  return {q: `A car travels at ${v * 3.6} km/h. The driver reacts after ${t} s and then brakes at ${a} m/s². The total distance needed to stop is`, o: nums(R, d1 + d2, [d2, d1 + 2 * d2, d1, +((3.6 * v) * t + d2).toFixed(1)], 'm'), e: r`$${tn(v * 3.6)}\text{ km/h}=${v}$ m/s. Reaction: $${v}\times${t}=${tn(d1)}$ m. Braking: $\dfrac{${v}^2}{2\times${a}}=${tn(d2)}$ m. Total: ${tn(d1 + d2)} m.`};
}, {hard: 1});
skill('k.ref', 'kin', 'Reference frames', R => {
  const L = [['trees beside the track seem to move backward', 'the train'], ['the station platform is at rest', 'the ground'], ['a bag on the luggage rack is at rest', 'the train'], ['the train is moving at 200 km/h', 'the ground'], ['the person in the next seat is not moving', 'the train'], ['the station slides backward as we leave', 'the train'], ['the bridge stays in place while we cross it', 'the ground']], x = R.pick(L);
  return {q: `A passenger sits in a moving train. The statement “${x[0]}” uses which reference frame?`, o: [cap1(x[1]), x[1] === 'the train' ? 'The ground' : 'The train', 'The Sun', 'A car overtaking the train'], e: x[1] === 'the train' ? 'The passenger treats the train as if it stood still. Then things in the train are at rest, and things outside move backward.' : 'The ground is treated as standing still. Then stations and bridges are at rest, and the train moves.'};
});

// ---- free fall and projectiles ----
skill('fa.left', 'fall', 'Height above the ground', R => {
  const t = R.i(1, 4), H = 5 * t * t + R.pick([5, 15, 20, 40, 55]), h = H - 5 * t * t;
  return {q: `A stone is dropped from rest at a height of ${H} m. How high above the ground is it after ${t} s? (g = 10 m/s²)`, o: nums(R, h, [5 * t * t, H - 10 * t, H - 10 * t * t > 0 ? H - 10 * t * t : h + 10, H], 'm'), e: r`It falls $\tfrac12gt^2=${5 * t * t}$ m. What is left: $${H}-${5 * t * t}=${h}$ m.`};
});
skill('fa.v', 'fall', 'Free fall: speed, time, height', R => {
  const t = R.i(1, 5), h = 5 * t * t, k = R.i(0, 2);
  if (k === 0) return {q: `A water drop falls from rest from a height of ${h} m. Ignoring air resistance (g = 10 m/s²), its speed at the ground is`, o: nums(R, 10 * t, [h, 5 * t, 20 * t, 10 * t * t], 'm/s'), e: r`$v=\sqrt{2gh}=\sqrt{2\times10\times${h}}=${10 * t}$ m/s.`};
  if (k === 1) return {q: `An object in free fall from rest reaches the ground at ${10 * t} m/s (g = 10 m/s²). It fell for how long, and from what height?`, o: [[t, h], [t, 2 * h], [2 * t, h], [t, 10 * t]].map(x => `${x[0]} s, ${x[1]} m`).concat(`${t + 1} s, ${h + 5} m`), e: r`$t=v/g=${t}$ s and $h=v^2/2g=${100 * t * t}/20=${h}$ m.`};
  return {q: `How long does a body take to fall ${h} m from rest? (g = 10 m/s², no air resistance)`, o: nums(R, t, [t * 2, h / 10, t + 1, t / 2], 's'), e: r`$t=\sqrt{\dfrac{2h}g}=\sqrt{\dfrac{${2 * h}}{10}}=${t}$ s.`};
});
skill('fa.up', 'fall', 'Thrown straight up', R => {
  const t = R.i(1, 4), v = 10 * t, k = R.f() < 0.5;
  return k ? {q: `A ball is thrown straight up at ${v} m/s (g = 10 m/s², no air resistance). The greatest height it reaches is`, o: nums(R, 5 * t * t, [10 * t * t, v, 5 * t, 20 * t * t], 'm'), e: r`$H=\dfrac{v_0^2}{2g}=\dfrac{${v * v}}{20}=${5 * t * t}$ m.`}
    : {q: `A ball is thrown straight up at ${v} m/s and caught at the same height (g = 10 m/s²). It is in the air for`, o: nums(R, 2 * t, [t, 4 * t, v / 5 + 1, t / 2], 's'), e: r`Up: $${v}/10=${t}$ s. The way down takes the same time, so ${2 * t} s in all.`};
});
skill('fa.land', 'fall', 'Horizontal throw: landing speed', R => {
  const [a, b] = R.pick([[1, 1], [2, 2], [3, 3], [3, 4], [4, 3], [1, 2], [2, 1]]), v = 10 * a, h = 5 * b * b, n = a * a + b * b, u = ' m/s';
  return {q: `A ball is thrown horizontally at ${v} m/s from a height of ${h} m (g = 10 m/s², no air resistance). Its speed when it hits the ground is`, o: [T(r`${tn(+sq(n) ? 10 * +sq(n) : 0) !== '0' ? 10 * +sq(n) : (surd(n)[0] * 10) + r`\sqrt{${surd(n)[1]}}`}`) + u, T(10 * (a + b)) + u, T(10 * b) + u, T(v) + u, T(r`${10 * a}\sqrt{${n + 1}}`) + u],
    e: r`Fall time: $t=\sqrt{2h/g}=${b}$ s, so $v_y=${10 * b}$ m/s. Sideways it is still ${v} m/s. Combine as a right triangle: $v=\sqrt{${v}^2+${10 * b}^2}$.`};
});
skill('fa.range', 'fall', 'Horizontal throw: range', R => {
  const t = R.i(1, 4), v = R.i(3, 15), h = 5 * t * t;
  return {q: `A stone leaves a cliff ${h} m high horizontally at ${v} m/s (g = 10 m/s²). How far from the foot of the cliff does it land?`, o: nums(R, v * t, [v * h, v * t * 2, v * t / 2, v + h], 'm'), e: r`Time comes from the height only: $t=\sqrt{2\times${h}/10}=${t}$ s. Range: $${v}\times${t}=${v * t}$ m.`};
});
skill('fa.state', 'fall', 'Horizontal throw: what is true', R => pickStatement(R, 'A ball is thrown horizontally and moves without air resistance.', [
  ['Its acceleration is constant and points down.', 'Gravity is the only force.'], ['The time in the air depends only on the starting height.', r`$t=\sqrt{2h/g}$.`], ['Its horizontal velocity does not change.', 'There is no horizontal force.'], ['Its velocity is along the tangent to the path.', 'That is true for every curved path.']], [
  ['A faster throw from the same height stays in the air longer.', 'Time depends only on height.'], ['Its acceleration is along the tangent to the path.', 'The acceleration is g, straight down.'], ['Its vertical velocity stays the same.', r`It grows as $v_y=gt$.`], ['It lands later than a ball dropped from the same height at the same moment.', 'They land together.']]));
skill('fa.drag', 'fall', 'Vertical throw with air resistance', R => {
  const k = R.i(1, 6), up = 10 + k, dn = 10 - k, m = R.pick([1, 2]);
  return {q: `A ${m} kg ball is thrown straight up. A constant air resistance of ${k * m} N acts against the motion the whole time (g = 10 m/s²). The size of its acceleration on the way up and on the way down is`, o: [[up, dn], [dn, up], [10, 10], [up, up]].map(x => `${x[0]} m/s² up, ${x[1]} m/s² down`), e: r`Going up, weight and resistance both point down: $a=\dfrac{${10 * m}+${k * m}}{${m}}=${up}$ m/s². Coming down, resistance points up: $a=\dfrac{${10 * m}-${k * m}}{${m}}=${dn}$ m/s². So the way down takes longer.`};
}, {hard: 1});

// ---- forces ----
skill('fo.range', 'force', 'Range of a resultant', R => {
  const a = R.i(3, 9), b = R.i(1, a), lo = a - b, hi = a + b, k = R.i(0, 2);
  if (k === 0) { const bad = R.f() < 0.5 && lo > 0 ? lo - 0.5 : hi + R.i(1, 3); return {q: `Two forces of ${a} N and ${b} N act on one point. Their resultant <b>cannot</b> be`, o: [`${nf(bad)} N`, `${nf(lo)} N`, `${nf(hi)} N`, `${nf((lo + hi) / 2)} N`], e: `The resultant lies between ${a} − ${b} = ${lo} N and ${a} + ${b} = ${hi} N, ends included.`}; }
  return {q: `Two forces of ${a} N and ${b} N act on one point at an angle that can be changed. The ${k === 1 ? 'smallest' : 'largest'} possible resultant is`, o: nums(R, k === 1 ? lo : hi, [k === 1 ? hi : lo, a, b, a * b], 'N'), e: k === 1 ? `Opposite directions: ${a} − ${b} = ${lo} N.` : `Same direction: ${a} + ${b} = ${hi} N.`};
});
skill('fo.three', 'force', 'Three forces in balance', R => {
  const a = R.i(4, 9), b = R.i(2, a - 1), ok = R.i(a - b, a + b);
  return {q: `Three forces acting on one point balance. Two of them are ${a} N and ${b} N. The third could be`, o: [`${ok} N`, `${a + b + 1} N`, `${a + b + 3} N`, `${a - b > 1 ? a - b - 1 : a + b + 5} N`], e: `The third force must equal the resultant of the first two in size, so it lies between ${a - b} N and ${a + b} N. Only ${ok} N fits.`};
});
skill('fo.perp', 'force', 'Perpendicular forces', R => {
  const [a, b, c] = R.pick(TRIP), k = R.pick([1, 2]);
  return {q: `Two forces of ${a * k} N and ${b * k} N act at right angles to each other. Their resultant is`, o: nums(R, c * k, [(a + b) * k, Math.abs(a - b) * k, c * k + 2, c * k * 2], 'N'), e: r`$F=\sqrt{${a * k}^2+${b * k}^2}=${c * k}$ N.`};
});
skill('fo.hooke', 'force', 'Hooke’s law', R => {
  const k = R.pick([50, 100, 200, 400]), l0 = R.pick([10, 12, 15, 20]), x = R.i(2, 8), F = k * x / 100, m = R.i(0, 2);
  if (m === 0) return {q: `A spring with k = ${k} N/m is ${l0} cm long when relaxed. It is stretched to ${l0 + x} cm. The pull is`, o: nums(R, F, [k * (l0 + x) / 100, k * l0 / 100, k * x, F * 2], 'N'), e: r`Use the change in length: $\Delta x=${x}$ cm $=${x / 100}$ m. $F=k\Delta x=${k}\times${x / 100}=${tn(F)}$ N.`};
  if (m === 1) return {q: `A ${nf(F)} N pull stretches a spring by ${x} cm. Its spring constant is`, o: nums(R, k, [F / x, F * x, k / 10, k * 2], 'N/m'), e: r`$k=\dfrac F{\Delta x}=\dfrac{${tn(F)}}{${x / 100}}=${k}$ N/m. Remember to change cm to m.`};
  return {q: `A spring with k = ${k} N/m is pulled with ${nf(F)} N. It gets longer by`, o: nums(R, x, [x * 10, x / 10, x * 2, x + 3], 'cm'), e: r`$\Delta x=\dfrac Fk=\dfrac{${tn(F)}}{${k}}=${x / 100}$ m $=${x}$ cm.`};
});
skill('fo.load', 'force', 'Spring: adding a load', R => {
  const x = R.i(1, 3), F = R.pick([4, 6, 8]) * x, n = R.i(1, 3), dF = F / x * n;
  return {q: `A light spring stretches ${x} cm when a ${F} N weight hangs from it. Another ${dF} N is added and the spring stays elastic. The total stretch is now`, o: nums(R, x + n, [n, x * (n + 1), x + n + 2, 2 * (x + n)], 'cm'), e: r`Stretch is proportional to force: ${F / x} N for each cm. The load is now $${F}+${dF}=${F + dF}$ N, so the stretch is $${F + dF}/${F / x}=${x + n}$ cm.`};
});
skill('fo.scale', 'force', 'Spring scale pulled at both ends', R => {
  const F = R.i(3, 20);
  return {q: `A light spring scale is pulled with ${F} N to the left at one end and ${F} N to the right at the other. The resultant force on it and its reading are`, o: [[0, F], [0, 2 * F], [2 * F, F], [0, 0]].map(x => `${x[0]} N and ${x[1]} N`), e: `The two pulls cancel, so the resultant is 0. The reading shows the tension in the spring, ${F} N, exactly as if one end were tied to a wall.`};
});
skill('fo.fric', 'force', 'Static or kinetic friction', R => {
  const m = R.i(2, 8), mu = R.pick([0.2, 0.3, 0.4, 0.5]), fm = mu * m * 10, st = R.f() < 0.55, F = st ? Math.max(1, Math.round(fm * R.pick([0.4, 0.5, 0.7]))) : Math.round(fm) + R.i(2, 9);
  return {q: `A ${m} kg block on a level floor has friction coefficient ${mu} (take maximum static friction equal to kinetic friction, g = 10 m/s²). It starts at rest and is pushed horizontally with ${F} N. The friction on it is`, o: nums(R, st ? F : fm, [st ? fm : F, Math.abs(F - fm), mu * m, m * 10], 'N'), e: r`Largest friction: $\mu mg=${mu}\times${m}\times10=${tn(fm)}$ N. ` + (st ? `The push of ${F} N is smaller, so the block stays put and friction matches the push: ${F} N.` : `The push of ${F} N is larger, so the block slides and friction is ${nf(fm)} N.`)};
});
skill('fo.two', 'force', 'Friction with two pushes', R => {
  const b = R.i(1, 5), a = b + R.i(3, 9);
  return {q: `A block on a rough floor stays at rest while ${a} N pushes it to the right and ${b} N pushes it to the left. The friction from the floor is`, o: [`${a - b} N to the left`, `${a - b} N to the right`, `${a + b} N to the left`, `${a} N to the left`], e: `At rest the forces add to zero. The pushes give ${a} − ${b} = ${a - b} N to the right, so friction is ${a - b} N to the left.`};
});
skill('fo.grip', 'force', 'Static friction: holding still', R => {
  const W = R.pick([5, 6, 8, 10]), k = R.f() < 0.5;
  return k ? {q: `A bottle weighing ${W} N is held upright and still in a hand. The hand now grips it twice as hard. The friction on the bottle`, o: [`stays ${W} N`, `becomes ${2 * W} N`, `becomes ${W / 2} N`, 'becomes zero'], e: `The bottle does not move, so friction still balances the weight, ${W} N. Gripping harder only raises the <b>maximum</b> friction available.`}
    : {q: `A ${W} N block is pressed against a vertical wall by a horizontal force of ${3 * W} N and stays at rest. The friction on the block is`, o: [`${W} N, upward`, `${3 * W} N, upward`, `${W} N, downward`, `${2 * W} N, upward`], e: `Vertically only the weight (${W} N, down) and friction act. For balance, friction is ${W} N upward. The ${3 * W} N push is balanced by the wall’s normal force.`};
});
skill('fo.slope', 'force', 'Forces on a slope', R => {
  const a = R.pick([30, 45, 60]), G = R.pick([10, 20, 40, 60]), k = R.i(0, 1), s = {30: ['1', 1, 2], 45: ['', 2, 2], 60: ['', 3, 2]}[a], c = {30: [3, 2], 45: [2, 2], 60: [1, 2]}[a], sn = {30: [1, 2], 45: [2, 2], 60: [3, 2]}[a];
  const N = T(fsq(G, c[0], c[1])) + ' N', S = T(fsq(G, sn[0], sn[1])) + ' N';
  return {q: `A block of weight ${G} N rests on a slope of ${a}°. The ${k ? 'friction on the block' : 'normal force from the slope'} is`, o: [k ? S : N, k ? N : S, `${T(G)} N`, `${T(G / 2)} N`, `${T(2 * G)} N`, `${T(r`${G}\sqrt3`)} N`], e: r`Split the weight. Along the slope: $G\sin${a}^\circ$, balanced by friction. Into the slope: $G\cos${a}^\circ$, balanced by the normal force. So $N=$ ${N} and $f=$ ${S}.`};
});

// ---- Newton's laws ----
skill('n.fma', 'newton', 'F = ma with friction', R => {
  const m = R.i(2, 6), a = R.i(1, 5), mu = R.pick([0, 0.1, 0.2, 0.3]), f = mu * m * 10, F = m * a + f;
  return {q: mu ? `A ${m} kg block is pulled along a level floor by a horizontal ${nf(F)} N force. The kinetic friction coefficient is ${mu} (g = 10 m/s²). Its acceleration is` : `A ${m} kg block on a smooth level surface is pushed with a horizontal ${nf(F)} N force. Its acceleration is`, o: nums(R, a, [F / m, (F + f) / m, a * 2, a + 1.5].filter(x => x !== a), 'm/s²'), e: (mu ? r`Friction: $${mu}\times${m}\times10=${tn(f)}$ N. Net force: $${tn(F)}-${tn(f)}=${m * a}$ N. ` : '') + r`$a=\dfrac{${m * a}}{${m}}=${a}$ m/s².`};
});
skill('n.lift', 'newton', 'Weight in a lift', R => {
  const m = R.pick([40, 50, 60, 70]), a = R.i(1, 4), up = R.f() < 0.5, N = m * (10 + (up ? a : -a));
  const t = R.pick(up ? ['is speeding up while going up', 'is slowing down while going down'] : ['is slowing down while going up', 'is speeding up while going down']);
  return {q: `A ${m} kg person stands in a lift that ${t} at ${a} m/s² (g = 10 m/s²). The force of the floor on the person is`, o: nums(R, N, [m * (10 + (up ? -a : a)), m * 10, m * a], 'N'), e: r`The acceleration points ${up ? 'up' : 'down'}. ${up ? r`$N-mg=ma$` : r`$mg-N=ma$`}, so $N=${m}\times(10${up ? '+' : '-'}${a})=${N}$ N. Only the direction of the acceleration matters.`};
});
skill('n.max', 'newton', 'Largest acceleration from two forces', R => {
  const m = R.i(2, 5), p = R.i(3, 6), s = R.i(1, p - 1), hi = p + s, F1 = m * p, F2 = m * s, k = R.f() < 0.5;
  return {q: `Forces of ${F1} N and ${F2} N act on a ${m} kg body on a smooth surface. Their directions can be changed. The ${k ? 'largest' : 'smallest'} possible acceleration is`, o: nums(R, k ? hi : p - s, [k ? p - s : hi, p, s, F1 + F2], 'm/s²'), e: k ? r`Same direction: $\dfrac{${F1}+${F2}}{${m}}=${hi}$ m/s².` : r`Opposite directions: $\dfrac{${F1}-${F2}}{${m}}=${p - s}$ m/s².`};
});
skill('n.slope', 'newton', 'Sliding down a smooth slope', R => {
  const t = R.i(1, 5), k = R.f() < 0.5;
  return k ? {q: `A block slides from rest down a smooth 30° slope (g = 10 m/s²). How far does it slide in ${t} s?`, o: nums(R, 2.5 * t * t, [5 * t * t, 5 * t, 10 * t * t, 2.5 * t], 'm'), e: r`$a=g\sin30^\circ=5$ m/s². $s=\tfrac12at^2=\tfrac12\times5\times${t * t}=${2.5 * t * t}$ m.`}
    : {q: 'A block slides down a smooth slope of angle θ. Its acceleration', o: [T(r`g\sin\theta`) + ', whatever its mass', T(r`g\cos\theta`) + ', whatever its mass', T(r`g\sin\theta`) + ' only for light blocks', T('g') + ', as in free fall'], e: r`$mg\sin\theta=ma$, and the mass cancels.`};
});
skill('n.law', 'newton', 'Inertia and Newton’s laws', R => pickStatement(R, 'About Newton’s laws of motion:', [
  ['A seat belt protects passengers but does not change their inertia.', 'Inertia depends only on mass.'], ['A body can move without any net force.', 'It then keeps a constant velocity.'], ['The larger the mass, the harder it is to change the velocity.', 'That is what inertia means.'], ['Action and reaction are equal in size and act on two different bodies.', 'So they never cancel each other.']], [
  ['A fast car has more inertia than the same car at rest.', 'Inertia depends on mass, not on speed.'], ['A force is needed to keep a body moving at constant velocity.', 'A net force changes velocity. It does not maintain it.'], ['Action and reaction cancel because they are equal and opposite.', 'They act on different bodies.'], ['An astronaut in orbit has no inertia.', 'The mass is unchanged, so the inertia is unchanged.']]));
skill('n.third', 'newton', 'Action–reaction pairs', R => {
  const L = [['A block hangs at rest from a string. The reaction to the pull of the string on the block is', ['the pull of the block on the string', 'the weight of the block', 'the pull of the block on the Earth', 'the pull of the ceiling on the string'], 'Swap the two names: string on block becomes block on string. The weight balances the pull, but both act on the block, so they are not a pair.'], ['A book lies on a table. The reaction to the weight of the book is', ['the pull of the book on the Earth', 'the push of the table on the book', 'the push of the book on the table', 'the push of the table on the ground'], 'Weight is the pull of the Earth on the book. Swap the names: the book pulls the Earth.'], ['A boy pushes a wall. The reaction to his push is', ['the push of the wall on the boy', 'the friction between his feet and the ground', 'the weight of the wall', 'the push of the ground on the wall'], 'Swap the names: boy on wall becomes wall on boy, equal in size.'],
    ['A swimmer pushes the water backward. The reaction to this push is', ['the push of the water forward on the swimmer', 'the drag of the water on the swimmer', 'the weight of the swimmer', 'the upward push of the water on the swimmer'], 'Swap the names: swimmer on water becomes water on swimmer, in the opposite direction. This force moves the swimmer forward.'], ['A horse pulls a cart forward. The reaction to this pull is', ['the pull of the cart backward on the horse', 'the friction of the road on the cart', 'the push of the road on the horse', 'the weight of the cart'], 'Swap the names: horse on cart becomes cart on horse. The two are equal, but they act on different bodies, so they do not cancel.'], ['The Earth pulls the Moon. The reaction to this pull is', ['the pull of the Moon on the Earth', 'the pull of the Sun on the Moon', 'the force that keeps the Moon in its orbit', 'the pull of the Moon on a satellite'], 'Swap the names: the Moon pulls the Earth with a force of the same size.'], ['A lamp stands on a desk. The reaction to the push of the desk on the lamp is', ['the push of the lamp on the desk', 'the weight of the lamp', 'the pull of the lamp on the Earth', 'the push of the floor on the desk'], 'Swap the names: desk on lamp becomes lamp on desk. The weight also acts on the lamp, so it balances the push but is not its pair.']], x = R.pick(L);
  return {q: x[0], o: x[1], e: x[2]};
});
skill('n.train', 'newton', 'Force between train cars', R => {
  const n = R.pick([6, 8]), F = 'F'; // n equal cars; k powered at the front half
  const p = R.i(1, n - 1), m = n - p;
  return {q: `A train has ${n} equal cars on a level track. Only car 1 is powered, with driving force F. Ignore resistance. The pull of car ${p} on car ${p + 1} is`, o: [T(fr(m, n) + 'F'), T(fr(p, n) + 'F'), T(fr(1, m === 1 ? 2 : m) + 'F'), T(fr(m, n + 1) + 'F'), T('F')], e: r`Whole train: $a=\dfrac F{${n}m}$. Behind the coupling there ${m === 1 ? 'is 1 car' : `are ${m} cars`}, and the coupling must accelerate all of ${m === 1 ? 'it' : 'them'}: $T=${m === 1 ? '' : m}m\cdot\dfrac F{${n}m}=${fr(m, n)}F$.`};
}, {hard: 1});
skill('n.train2', 'newton', 'Train with several powered cars', R => {
  // powered cars at positions P (each force F); pull across coupling k|k+1 = (forward share needed) - (own drive)
  const n = 8, P = R.pick([[1, 3, 6, 8], [2, 4, 5, 7], [1, 2, 5, 6], [1, 4, 6, 7]]), k = R.pick([2, 3, 4, 5]), tail = n - k, own = P.filter(x => x > k).length, num = tail * 4 - own * n; // over n
  if (!num && R.f() < 0.6) return SKILLS['n.train2'].make(rng(R.i(1, 1e9))); // half of the cases give 0
  const cF = (a, b) => { const s = fr(a, b); return (s === '1' ? '' : s) + 'F'; }, ans = num === 0 ? '0' : T(cF(Math.abs(num), n));
  return {q: r`A high-speed train has 8 cars of equal mass. Cars ${P.join(', ')} are powered, each with driving force $F$. Ignore resistance. What is the size of the force between car ${k} and car ${k + 1}?`, o: [ans, ...R.shuffle([T('F'), T(r`\frac{1}{2}F`), T('2F'), T(r`\frac{3}{2}F`), '0', T('4F')]).filter(x => x !== ans).slice(0, 3)],
    e: r`Whole train: $4F=8ma$, so $ma=\tfrac12F$ for each car. Cars ${k + 1} to 8 are ${tail} cars and need $${cF(tail, 2)}$. Their own ${own} powered car${own === 1 ? '' : 's'} give${own === 1 ? 's' : ''} $${cF(own, 1)}$. The coupling supplies the difference: ${ans}.`};
}, {hard: 1});
skill('n.crane', 'newton', 'Tension while accelerating', R => {
  const m = R.pick([500, 1000, 2000]), a = R.pick([0.2, 0.5, 1, 2]), t = R.pick([2, 4, 10]), h = a * t * t / 2;
  return {q: `A crane lifts a ${m} kg load straight up from rest with constant acceleration. It rises ${nf(h)} m in ${t} s (g = 10 m/s²). The tension in the cable is`, o: nums(R, m * (10 + a), [m * 10, m * (10 - a), m * a, m * (10 + 2 * a)], 'N'), e: r`$a=\dfrac{2h}{t^2}=${a}$ m/s². $T=m(g+a)=${m}\times${tn(10 + a)}=${tn(m * (10 + a))}$ N.`};
});
skill('n.atwood', 'newton', 'Two masses over a pulley', R => {
  const [m, M, a] = R.pick([[2, 3, 2], [1, 3, 5], [4, 6, 2], [3, 5, 2.5], [1, 4, 6], [2, 6, 5], [3, 7, 4]]), k = R.f() < 0.5, Tn = m * (10 + a);
  return {q: `Masses of ${m} kg and ${M} kg hang from the ends of a light string over a light smooth pulley (g = 10 m/s²). After release, the ${k ? 'acceleration of each mass' : 'tension in the string'} is`, o: k ? nums(R, a, [10, (M - m) * 10 / m, (M - m) * 10 / M, a / 2], 'm/s²') : nums(R, Tn, [m * 10, M * 10, (M - m) * 10, (M + m) * 10], 'N'), e: r`Both together: $a=\dfrac{(${M}-${m})\times10}{${M}+${m}}=${a}$ m/s². For the lighter mass, $T-${m * 10}=${m}\times${a}$, so $T=${tn(Tn)}$ N. It lies between the two weights.`};
}, {hard: 1});

// ---- circular motion ----
skill('ci.w', 'circ', 'v, ω and R', R => {
  const w = R.i(2, 6), r0 = R.i(2, 6), v = w * r0, k = R.i(0, 2);
  if (k === 0) return {q: `An object moves in a circle of radius ${r0} m at a constant ${v} m/s. Its angular speed is`, o: nums(R, w, [v * r0, r0 / v, w * 2, w + 1], 'rad/s'), e: r`$\omega=\dfrac vR=\dfrac{${v}}{${r0}}=${w}$ rad/s.`};
  if (k === 1) return {q: `An object moves in a circle of radius ${r0} m at a constant ${v} m/s. Its centripetal acceleration is`, o: nums(R, v * w, [w, v * v, v / r0 + r0, v * r0], 'm/s²'), e: r`$a=\dfrac{v^2}R=\dfrac{${v * v}}{${r0}}=${v * w}$ m/s².`};
  return {q: `An object moves in a circle of radius ${r0} m with angular speed ${w} rad/s. Its speed and period are`, o: [T(v) + ' m/s and ' + T(r`${fr(2, w) === '1' ? '' : fr(2, w)}\pi`) + ' s', T(v) + ' m/s and ' + T(r`${2 * w}\pi`) + ' s', T(fr(w, r0)) + ' m/s and ' + T(r`${fr(2, w) === '1' ? '' : fr(2, w)}\pi`) + ' s', T(w * v) + ' m/s and ' + T(r`${2 * w}\pi`) + ' s'], e: r`$v=\omega R=${v}$ m/s and $T=\dfrac{2\pi}\omega=${fr(2, w) === '1' ? '' : fr(2, w)}\pi$ s.`};
});
skill('ci.disc', 'circ', 'Two points on one disc', R => {
  const n = R.i(2, 4), q = R.f() < 0.5;
  return {q: `Points A and B turn with the same rigid disc. A is ${n} times as far from the axis as B. Which is correct?`, o: [q ? T(r`v_A:v_B=${n}:1`) + ' and ' + T(r`\omega_A:\omega_B=1:1`) : T(r`a_A:a_B=${n}:1`) + ' and ' + T(r`T_A:T_B=1:1`), T(r`v_A:v_B=1:1`) + ' and ' + T(r`\omega_A:\omega_B=1:${n}`), T(r`v_A:v_B=1:${n}`) + ' and ' + T(r`\omega_A:\omega_B=1:1`), T(r`v_A:v_B=${n}:1`) + ' and ' + T(r`\omega_A:\omega_B=${n}:1`)], e: r`Both go round in the same time, so $T$ and $\omega$ are equal. Then $v=\omega r$ and $a=\omega^2r$ are both ${n} times larger for A.`};
});
skill('ci.belt', 'circ', 'Wheels joined by a belt', R => {
  const a = R.i(1, 3), b = a + R.i(1, 3), g = gcd(a, b);
  return {q: `Two wheels are joined by a belt that does not slip. Their radii are in the ratio ${a / g}:${b / g}. The ratio of their angular speeds, in the same order, is`, o: [`${b / g}:${a / g}`, `${a / g}:${b / g}`, '1:1', `${(b / g) ** 2}:${(a / g) ** 2}`], e: r`The rims share the belt’s speed, so $\omega_1r_1=\omega_2r_2$ and $\omega_1:\omega_2=r_2:r_1=${b / g}:${a / g}$.`};
});
skill('ci.acc', 'circ', 'Acceleration from turns per second', R => {
  const n = R.pick([1, 5, 10, 50]), r0 = R.pick([0.1, 0.2, 0.5]), a = 4 * n * n * r0;
  return {q: `A point ${r0} m from the axis makes ${n} turn${n > 1 ? 's' : ''} per second. Its centripetal acceleration is`, o: [a, 2 * n * r0, a / 2, a * 2, a / 4].map((x, i) => T(tn(x) + (i === 1 ? r`\pi` : r`\pi^2`)) + ' m/s²'), e: r`$\omega=2\pi n=${2 * n}\pi$ rad/s. $a=\omega^2r=${4 * n * n}\pi^2\times${r0}=${tn(a)}\pi^2$ m/s².`};
});
skill('ci.state', 'circ', 'Curved motion: what is true', R => pickStatement(R, 'A body moves in a circle at constant speed.', [
  ['Its velocity is always changing.', 'The direction keeps changing.'], ['The net force on it points to the centre.', 'That force does nothing but turn the velocity.'], ['The net force does no work on it.', 'It is at right angles to the velocity.'], ['Its kinetic energy is constant.', 'The speed does not change.']], [
  ['Its acceleration is zero because its speed is constant.', 'The direction of the velocity changes, so there is acceleration.'], ['Its acceleration is constant.', 'The size is constant but the direction is not.'], ['The net force is along its velocity.', 'It points to the centre.'], ['Its momentum is constant.', 'Momentum is a vector and its direction changes.']]));
skill('ci.vert', 'circ', 'Top and bottom of a vertical circle', R => {
  const m = R.pick([1, 2, 0.5]), L = R.pick([1, 2, 0.5]), v = R.i(2, 5), Tn = m * (10 + v * v / L), hill = R.f() < 0.4;
  if (hill) { const M = R.pick([1000, 2000]), rr = R.pick([40, 50, 80]), vv = R.pick([10, 20]), N = M * (10 - vv * vv / rr); return {q: `A ${M} kg car crosses the top of a curved bridge of radius ${rr} m at ${vv} m/s (g = 10 m/s²). The bridge pushes on it with`, o: nums(R, N, [M * 10, M * (10 + vv * vv / rr), M * vv * vv / rr], 'N'), e: r`The centre is below, so $mg-N=\dfrac{mv^2}R$. $N=${M}\times\left(10-\dfrac{${vv * vv}}{${rr}}\right)=${tn(N)}$ N, less than the weight.`}; }
  return {q: `A ${m} kg ball on a ${L} m string swings through its lowest point at ${v} m/s (g = 10 m/s²). The tension there is`, o: nums(R, Tn, [m * 10, m * v * v / L, Math.abs(m * (v * v / L - 10))].filter(x => x > 0), 'N'), e: r`The centre is above, so $T-mg=\dfrac{mv^2}L$. $T=${tn(m * 10)}+${tn(m * v * v / L)}=${tn(Tn)}$ N.`};
});

// ---- gravitation ----
skill('gr.weight', 'grav', 'Weight on another planet', R => {
  const n = R.pick([3, 6]), W = n * R.i(3, 15), m = W / 10, k = R.f() < 0.6;
  return k ? {q: `Gravity on ${n === 6 ? 'the Moon' : 'a planet'} is ${n === 6 ? 'one sixth' : 'one third'} of that on Earth (10 m/s²). A ${nf(m)} kg object weighs there`, o: nums(R, W / n, [W, W * n, m / n, W / n + 4], 'N'), e: r`$mg'=${tn(m)}\times\dfrac{10}{${n}}=${W / n}$ N. Its mass is still ${nf(m)} kg.`}
    : {q: `A rock weighs ${W} N on Earth (g = 10 m/s²). Taken to a place where gravity is ${n === 6 ? 'one sixth' : 'one third'} as strong, its mass and weight are`, o: [[m, W / n], [m / n, W / n], [m, W], [m / n, W]].map(x => `${nf(x[0])} kg and ${nf(x[1])} N`), e: `Mass does not change: ${W}/10 = ${nf(m)} kg. Weight falls to ${W}/${n} = ${W / n} N.`};
});
skill('gr.g', 'grav', 'g on a planet from M and R', R => {
  const M = R.i(2, 8), rr = R.i(1, 4), v = fr(M, rr * rr);
  return {q: `A planet has ${M} times the mass of the Earth and ${rr === 1 ? 'the same radius' : rr + ' times its radius'}. Its surface gravity is how many times that of the Earth?`, o: [T(v), T(fr(M, rr + 1)), T(fr(rr * rr + 1, M)), T(M * (rr + 1)), T(fr(M * 2, rr * rr))], e: r`$g=\dfrac{GM}{R^2}$, so the ratio is $\dfrac{${M}}{${rr}^2}=${v}$.`};
});
skill('gr.orbit', 'grav', 'Comparing two satellites', R => {
  const n = R.pick([2, 3]), k = R.i(0, 2), N = n * n;
  const A = [[T(r`\frac{1}{${n}}`), 'orbital speed', r`$v=\sqrt{GM/r}$, so the ratio is $\dfrac1{\sqrt{${N}}}=\dfrac1{${n}}$.`], [T(n ** 3), 'period', r`$T\propto r^{3/2}$, so the ratio is $${N}^{3/2}=${n ** 3}$.`], [T(r`\frac{1}{${N * N}}`), 'centripetal acceleration', r`$a=GM/r^2$, so the ratio is $\dfrac1{${N}^2}=\dfrac1{${N * N}}$.`]][k];
  return {q: `Satellites A and B circle the same planet. B’s orbit has ${N} times the radius of A’s. How many times A’s ${A[1]} is B’s?`, o: [A[0], ...[T(r`\frac{1}{${n}}`), T(n), T(n ** 3), T(r`\frac{1}{${N}}`), T(N)].filter(x => x !== A[0]).slice(0, 3)], e: A[2]};
});
skill('gr.state', 'grav', 'Satellites: what is true', R => pickStatement(R, 'Satellites move in circular orbits around the Earth.', [
  ['A higher satellite moves more slowly.', r`$v=\sqrt{GM/r}$.`], ['A higher satellite has a longer period.', r`$T$ grows with $r^{3/2}$.`], ['Two satellites of different mass in the same orbit have the same speed.', 'The satellite’s mass cancels.'], ['Gravity supplies the centripetal force.', 'No engine is needed to stay in orbit.']], [
  ['A heavier satellite needs a higher speed in the same orbit.', 'The mass cancels.'], ['Astronauts float because gravity is zero there.', 'Gravity is still acting. They fall together with the ship.'], ['A higher satellite has a larger acceleration.', r`$a=GM/r^2$ gets smaller.`], ['A satellite in a circular orbit has constant velocity.', 'Its direction changes all the time.']]));

// ---- work, energy, power ----
skill('wk.w', 'work', 'Work done by a force', R => {
  const F = R.pick([10, 20, 30, 40, 50]), d = R.pick([2, 4, 5, 6, 10]), k = R.i(0, 2);
  if (k === 0) return {q: `A ${F} N force pulls a box ${d} m along level ground, at 60° above the horizontal. The work done by this force is`, o: nums(R, F * d / 2, [F * d, F * d / 4, F / 2, F + d], 'J'), e: r`$W=Fs\cos60^\circ=${F}\times${d}\times\tfrac12=${F * d / 2}$ J.`};
  if (k === 1) return {q: `A box is pushed ${d} m along the floor against ${F / 5} N of friction. The work done <b>by friction</b> is`, o: nums(R, -F * d / 5, [F * d / 5, 0, -F / 5, -F * d], 'J'), e: r`Friction points against the motion ($\cos180^\circ=-1$): $W=-${F / 5}\times${d}=${-F * d / 5}$ J.`};
  return {q: `A force of size F acts at angle α to the horizontal while a box moves a distance d along the floor. The work done by F is`, o: [T(r`Fd\cos\alpha`), T(r`Fd\sin\alpha`), T('Fd'), T(r`Fd\tan\alpha`)], e: r`Only the part of the force along the motion does work, and that part is $F\cos\alpha$.`};
});
skill('wk.net', 'work', 'Net work and kinetic energy', R => {
  const f = R.pick([3, 4, 5]), F = f + R.pick([5, 10, 15]), d = R.pick([4, 5, 10]), W = (F - f) * d, k = R.f() < 0.5;
  return {q: `A box is pulled ${d} m along a level floor by a horizontal ${F} N force. Friction is ${f} N. The ${k ? 'net work done on the box' : 'increase in its kinetic energy'} is`, o: nums(R, W, [F * d, f * d, (F + f) * d, F - f], 'J'), e: r`Net work equals the change in kinetic energy: $(${F}-${f})\times${d}=${W}$ J. The pull alone does ${F * d} J.`};
});
skill('wk.ke', 'work', 'Change in kinetic energy', R => {
  const m = R.pick([1, 2, 3, 4]), a = R.i(1, 5), b = a + R.i(1, 5), W = m * (b * b - a * a) / 2;
  return {q: `A ${m} kg body speeds up from ${a} m/s to ${b} m/s. Its kinetic energy increases by`, o: nums(R, W, [m * (b - a) ** 2 / 2, m * (b * b - a * a), m * b * b / 2, m * (b - a)], 'J'), e: r`$\Delta E_k=\tfrac12\times${m}\times(${b}^2-${a}^2)=${tn(W)}$ J. Square each speed first, then subtract.`};
});
skill('wk.pe', 'work', 'Potential energy and height', R => {
  const m = R.pick([0.2, 0.5, 1, 2]), h = R.i(2, 8), W = m * 10 * h, k = R.f() < 0.35;
  if (k) return {q: `A ball is thrown up and returns to the hand that threw it. Over the whole trip, the work done by gravity and the change in potential energy are`, o: ['0 and 0', 'positive and negative', 'negative and positive', 'positive and positive'], e: 'The height at the end is the same as at the start. Gravity takes on the way up exactly what it gives back on the way down.'};
  return {q: `A ${m} kg ball falls ${h} m (g = 10 m/s²). Its gravitational potential energy`, o: [`decreases by ${nf(W)} J`, `increases by ${nf(W)} J`, `decreases by ${nf(W / 10)} J`, `decreases by ${nf(W / 2)} J`], e: r`$mgh=${m}\times10\times${h}=${tn(W)}$ J. Going down, potential energy falls and gravity does positive work.`};
});
skill('wk.bullet', 'work', 'Bullet through planks', R => {
  const [a, b, c] = R.pick([[500, 400, 'x'], [600, 400, 0], [700, 500, 100], [500, 300, 0], [650, 550, 'y'], [700, 600, 'z'], [500, 350, 0]]);
  const s = 2 * b * b - a * a;
  if (s <= 0) return {q: `A bullet hits a fixed plank at ${a} m/s and leaves it at ${b} m/s. It then meets a second, identical plank. What happens? (The bullet meets the same resistance in both.)`, o: ['It stops inside the second plank', `It leaves the second plank at ${2 * b - a} m/s`, `It leaves the second plank at ${Math.round(b * b / a)} m/s`, 'It leaves the second plank at ' + b + ' m/s'], e: r`Each plank takes the same <b>energy</b>, not the same speed. One plank takes $\tfrac12m(${a}^2-${b}^2)$, but only $\tfrac12m\cdot${b}^2$ is left, which is less. So it stops inside.`};
  const z = r`100\sqrt{${s / 1e4}}`, V = Number.isInteger(Math.sqrt(s)) ? Math.sqrt(s) : (() => { const [k, m] = surd(s / 100); return r`${k * 10}\sqrt{${m}}`; })();
  return {q: `A bullet hits a fixed plank at ${a} m/s and leaves it at ${b} m/s. It then passes through a second, identical plank with the same resistance. It leaves the second plank at`, o: [T(V) + ' m/s', T(2 * b - a) + ' m/s', T(b / 2) + ' m/s', T(b - 50) + ' m/s', T(a - b) + ' m/s'], e: r`Each plank takes the same energy: $v^2=${b}^2-(${a}^2-${b}^2)=${tn(s)}$, so $v=${V}$ m/s. Subtracting speeds (${2 * b - a}) is the trap.`};
}, {hard: 1});
skill('wk.power', 'work', 'Power of gravity in free fall', R => {
  const m = R.pick([1, 2, 0.5]), t = R.i(1, 4), k = R.i(0, 2);
  if (k === 0) return {q: 'A body falls freely from rest. The power of gravity at time t', o: ['grows in proportion to ' + T('t'), 'grows in proportion to ' + T('t^2'), 'is constant', 'falls as the body gets lower'], e: r`$P=mg\cdot v=mg\cdot gt=mg^2t$, a straight line through the origin.`};
  return k === 1 ? {q: `A ${m} kg body falls freely from rest (g = 10 m/s²). The power of gravity at the end of ${t} s is`, o: nums(R, 100 * m * t, [50 * m * t, 10 * m * t, 100 * m * t * t, 10 * m], 'W'), e: r`Speed then: ${10 * t} m/s. $P=mgv=${10 * m}\times${10 * t}=${100 * m * t}$ W. The average over the ${t} s would be half of that.`}
    : {q: `A ${m} kg body falls freely from rest (g = 10 m/s²). The <b>average</b> power of gravity during the first ${t} s is`, o: nums(R, 50 * m * t, [100 * m * t, 10 * m * t, 50 * m * t * t, 10 * m], 'W'), e: r`Work: $mgh=${10 * m}\times${5 * t * t}=${50 * m * t * t}$ J. Divide by ${t} s: ${50 * m * t} W.`};
});
skill('wk.vmax', 'work', 'Top speed of a car', R => {
  const f = R.pick([1000, 1500, 2000]), v = R.pick([20, 30, 40]), P = f * v / 1000;
  return {q: `A car has an engine power of ${P} kW, and the resistance on a level road is a constant ${f} N. Its top speed is`, o: nums(R, v, [v / 2, P * f / 1e4, v * 2, v + 5], 'm/s'), e: r`At top speed the driving force equals the resistance: $v=\dfrac Pf=\dfrac{${P * 1000}}{${f}}=${v}$ m/s.`};
});
skill('wk.twice', 'work', 'Same time, higher final speed', R => {
  const n = R.i(2, 4), k = R.f() < 0.4, s = n * n;
  if (!k) { const W = R.i(2, 9) * 5, E = R.pick([10, 20, 30, 40]), v = s * E + n * W; return {q: `A box on a rough level floor is pulled from rest for a time t. It gains ${E} J of kinetic energy, and the work against friction is ${W} J. In a second trial, from rest, a stronger pull gives it ${n} times the final speed in the same time. The work of the second pull is`, o: nums(R, v, [s * (E + W), n * (E + W), n * E + s * W, s * E + W], 'J'), e: r`${n} times the speed means $${s}$ times the kinetic energy: $${s}\times${E}=${s * E}$ J. The average speed is ${n} times larger, so the distance and the friction work are ${n} times larger: $${n}\times${W}=${n * W}$ J. Together $${s * E}+${n * W}=${v}$ J.`}; }
  return {q: r`A box on a rough level floor is pulled from rest by force $F_1$ and reaches speed $v$ in time $t$. In a second trial, from rest, force $F_2$ brings it to $${n}v$ in the same time. $W_F$ is the work of the pull and $W_f$ the size of the work against friction. Then`, o: [r`$W_{F2}<${s}W_{F1}$ and $W_{f2}=${n}W_{f1}$`, r`$W_{F2}>${s}W_{F1}$ and $W_{f2}=${n}W_{f1}$`, r`$W_{F2}=${s}W_{F1}$ and $W_{f2}=${s}W_{f1}$`, r`$W_{F2}<${s}W_{F1}$ and $W_{f2}=${s}W_{f1}$`], e: r`The average speed is ${n} times larger, so the distance is ${n} times larger and $W_{f2}=${n}W_{f1}$. Kinetic energy is ${s} times larger. $W_{F2}=${s}E_k+${n}W_{f1}$, which is less than $${s}(E_k+W_{f1})=${s}W_{F1}$.`};
}, {hard: 1});
skill('wk.vt', 'work', 'Kinetic energy from a v–t graph', R => {
  const m = R.pick([2, 4, 5]), a = R.i(1, 3), b = a + R.i(1, 4), t1 = 2, t2 = 6, W = m * (b * b - a * a) / 2;
  const fig = plot({x: [0, 7], y: [0, 8], gy: 1, xl: 't / s', yl: 'v / (m/s)', tx: [2, 4, 6], ty: [2, 4, 6, 8], curves: [{pts: [[t1, a], [t2, b]]}, {pts: [[t1, 0], [t1, a], [0, a]], k: 3, dash: 1}, {pts: [[t2, 0], [t2, b], [0, b]], k: 3, dash: 1}], marks: [[t1, a, ''], [t2, b, '']], alt: `Velocity rises from ${a} m/s at 2 s to ${b} m/s at 6 s`});
  return {q: `The graph shows the velocity of a ${m} kg block. Between t = 2 s and t = 6 s its kinetic energy changes by`, fig, o: nums(R, W, [m * (b - a) ** 2 / 2, m * (b * b - a * a), m * (a + b) / 2 * 4, m * b * b / 2], 'J'), e: r`Read ${a} m/s and ${b} m/s. $\Delta E_k=\tfrac12\times${m}\times(${b * b}-${a * a})=${tn(W)}$ J.`};
});
skill('wk.atwood', 'work', 'Energy of two linked masses', R => {
  if (R.f() < 0.5) { const [m, M, h, v] = R.pick([[1, 3, 0.4, 2], [1, 3, 0.9, 3], [1, 3, 1.6, 4], [2, 6, 0.4, 2], [2, 6, 0.9, 3], [1, 9, 0.25, 2], [1, 9, 1, 4]]); return {q: `Balls of ${m} kg and ${M} kg hang from a light string over a smooth pulley and are released from rest (g = 10 m/s²). When each has moved ${h} m, their speed is`, o: nums(R, v, [2 * v, v / 2, Math.sqrt(20 * h), v + 1], 'm/s'), e: r`The heavy ball loses more potential energy than the light one gains: $(${M}-${m})\times10\times${h}=${tn((M - m) * 10 * h)}$ J. Both balls get it as kinetic energy: $\tfrac12\times(${M}+${m})v^2=${tn((M - m) * 10 * h)}$, so $v^2=${v * v}$ and $v=${v}$ m/s.`}; }
  const n = R.i(2, 5), num = 2 * (n - 1), den = n + 1;
  const v = r`\sqrt{${fr(num, den) === '1' ? '' : fr(num, den)}gh}`, W = (a, b) => T(r`\sqrt{${fr(a, b) === '1' ? '' : fr(a, b)}gh}`);
  return {q: r`Balls of mass $m$ and $${n}m$ hang from a light string over a smooth pulley and are released from rest. When each has moved a distance $h$, their speed is`, o: [T(v), W(2, 1), W(2 * (n - 1), n), W(n - 1, n + 1), W(2 * n, n + 1)], e: r`The tension does no net work on the pair. Energy: $(${n}m-m)gh=\tfrac12(${n}m+m)v^2$, so $v=${v}$.`};
}, {hard: 1});

// ---- momentum ----
skill('mo.p', 'mom', 'Momentum', R => {
  const m = R.pick([0.1, 0.2, 0.5, 2, 3, 5]), v = R.i(2, 10) * 2;
  return {q: `The momentum of a ${m} kg ball moving at ${v} m/s has size`, o: nums(R, m * v, [m * v * v / 2, v / m, m * v * v, m + v], 'kg·m/s'), e: r`$p=mv=${m}\times${v}=${tn(m * v)}$ kg·m/s, in the direction of the velocity.`};
});
skill('mo.stick', 'mom', 'Collision, moving together', R => {
  const [m, M, v, V] = R.pick([[1, 2, 6, 2], [2, 3, 5, 2], [20, 40, 6, 2], [3, 1, 4, 3], [4, 4, 6, 3], [2, 6, 8, 2], [1, 4, 10, 2], [6, 2, 4, 3]]), k = R.f() < 0.5, E = m * v * v / 2 - (m + M) * V * V / 2;
  return k ? {q: `A ${m} kg cart moving at ${v} m/s hits a ${M} kg cart at rest and they move on together. Their speed is`, o: nums(R, V, [v / 2, v * m / M, v, V + 1], 'm/s'), e: r`$${m}\times${v}=(${m}+${M})v'$, so $v'=${V}$ m/s.`}
    : {q: `A ${m} kg cart moving at ${v} m/s hits a ${M} kg cart at rest and they stick together. How much kinetic energy is lost?`, o: nums(R, E, [0, (m + M) * V * V / 2, m * v * v / 2, E / 2], 'J'), e: r`Speed after: $\dfrac{${m}\times${v}}{${m + M}}=${V}$ m/s. Before: ${m * v * v / 2} J. After: ${(m + M) * V * V / 2} J. Lost: ${E} J.`};
});
skill('mo.push', 'mom', 'Pushing apart from rest', R => {
  let V, M, m, v; do { V = R.pick([1, 1.5, 2, 3]); M = R.pick([30, 40, 50, 60]); m = R.pick([60, 80, 100, 120, 150, 200]); v = M * V / m; } while (M === m || v > 2 || Math.abs(v * 100 - Math.round(v * 100)) > 1e-9);
  return {q: `A ${M} kg child stands in a ${m} kg boat at rest on still water, then jumps off forward at ${V} m/s relative to the ground. Ignore the drag of the water. The boat moves`, o: [`backward at ${nf(v)} m/s`, `forward at ${nf(v)} m/s`, `backward at ${V} m/s`, `backward at ${nf(m * V / M)} m/s`], e: r`Total momentum was 0 and stays 0: $${M}\times${V}=${m}\times v$, so $v=${tn(v)}$ m/s, the opposite way.`};
});
skill('mo.bounce', 'mom', 'Ball bouncing back', R => {
  const m = R.pick([0.1, 0.2, 0.5]), a = R.i(6, 12), b = R.i(3, a - 1), t = R.pick([0.1, 0.2]), k = R.f() < 0.5, dp = m * (a + b);
  return k ? {q: `A ${m} kg ball hits a wall at ${a} m/s and comes straight back at ${b} m/s. The size of its change in momentum is`, o: nums(R, dp, [m * (a - b), m * a, m * b, dp * 2], 'kg·m/s'), e: r`The velocity reverses, so the change is $${b}-(-${a})=${a + b}$ m/s. $\Delta p=${m}\times${a + b}=${tn(dp)}$ kg·m/s.`}
    : {q: `A ${m} kg ball hits a wall at ${a} m/s and comes straight back at ${b} m/s. The contact lasts ${t} s. The average force on the ball is`, o: nums(R, dp / t, [m * (a - b) / t, dp * t, m * a / t, dp], 'N'), e: r`$F=\dfrac{\Delta p}t=\dfrac{${m}\times(${a}+${b})}{${t}}=${tn(dp / t)}$ N.`};
});
skill('mo.imp', 'mom', 'Impulse on a body at rest', R => {
  const G = R.pick([4, 10, 20]), t = R.pick([2, 3, 5]), k = R.i(0, 2);
  const A = [['friction', G * t / 2, r`At rest, friction equals $G\sin30^\circ=${G / 2}$ N. Impulse: $${G / 2}\times${t}=${G * t / 2}$ N·s, up the slope.`], ['gravity', G * t, r`Impulse is force times time, moving or not: $${G}\times${t}=${G * t}$ N·s, downward.`], ['the net force', 0, 'The body stays at rest, so its momentum does not change and the net impulse is 0.']][k];
  return {q: `A block of weight ${G} N rests on a rough 30° slope for ${t} s. The impulse of ${A[0]} on it in this time is`, o: nums(R, A[1], [G * t, G * t / 2, 0, G * t * 2].filter(x => x !== A[1]), 'N·s'), e: A[2]};
});
skill('mo.total', 'mom', 'Total momentum with signs', R => {
  const a = R.i(2, 5), va = R.i(2, 6), b = R.i(1, 5), vb = R.i(1, 6), p = a * va - b * vb;
  return {q: `On a smooth table a ${a} kg ball moves right at ${va} m/s and a ${b} kg ball moves left at ${vb} m/s. Taking right as positive, their total momentum after they collide is`, o: nums(R, p, [a * va + b * vb, -p, a * va, (a + b) * (va - vb)], 'kg·m/s'), e: r`No outside force acts, so the total is the same before and after: $${a}\times${va}-${b}\times${vb}=${p}$ kg·m/s.`};
});

// ---- oscillations ----
skill('sh.f', 'shm', 'Period and frequency', R => {
  const Tt = R.pick([0.1, 0.2, 0.25, 0.4, 0.5, 2, 2.5, 4, 5]), k = R.f() < 0.4, n = R.pick([10, 20, 50]);
  return k ? {q: `A pendulum makes ${n} full swings in ${nf(n * Tt)} s. Its period and frequency are`, o: [[Tt, 1 / Tt], [1 / Tt, Tt], [Tt / 2, 2 / Tt], [n * Tt, 1 / Tt], [2 * Tt, 1 / Tt / 2]].map(x => `${nf(x[0])} s and ${nf(x[1])} Hz`), e: r`$T=\dfrac{${tn(n * Tt)}}{${n}}=${Tt}$ s and $f=\dfrac1T=${tn(1 / Tt)}$ Hz.`}
    : {q: `An oscillator has a period of ${Tt} s. Its frequency is`, o: nums(R, 1 / Tt, [Tt, 2 / Tt, 1 / Tt / 2, 10 * Tt + 1], 'Hz'), e: r`$f=\dfrac1T=\dfrac1{${Tt}}=${tn(1 / Tt)}$ Hz.`};
});
skill('sh.dist', 'shm', 'Distance covered', R => {
  const A = R.i(2, 8), Tt = R.pick([1, 2, 4]), n = R.pick([1.5, 2, 2.5, 3.5]), d = 4 * A * n;
  return {q: `An oscillator has amplitude ${A} cm and period ${Tt} s. The distance it travels in ${nf(n * Tt)} s is`, o: nums(R, d, [2 * A * n, A * n, 4 * A, d + 2 * A], 'cm'), e: r`${nf(n * Tt)} s is ${n} periods. Each period covers $4A=${4 * A}$ cm, so the distance is ${nf(d)} cm.`};
});
skill('sh.graph', 'shm', 'Reading an x–t oscillation graph', R => {
  const A = R.i(2, 5), Tt = R.pick([0.4, 0.8, 1.2, 2, 4]), k = R.i(0, 3);
  const fig = plot({x: [0, 2 * Tt], y: [-6, 6], gx: Tt / 4, gy: 2, xl: 't / s', yl: 'x / cm', tx: [Tt / 2, Tt, 1.5 * Tt, 2 * Tt], ty: [-A, A], curves: [{f: x => A * Math.sin(2 * Math.PI * x / Tt)}], alt: `Sine-shaped graph with amplitude ${A} cm and period ${Tt} s`});
  const Q = 'The graph shows the displacement of a mass on a spring. ';
  if (k === 0) return {q: Q + 'Its amplitude and period are', fig, o: [[A, Tt], [2 * A, Tt], [A, 2 * Tt], [A, Tt / 2]].map(x => `${nf(x[0])} cm and ${nf(x[1])} s`), e: `The largest displacement is ${A} cm. One full wave on the time axis takes ${Tt} s.`};
  if (k === 1) return {q: Q + `At t = ${nf(Tt / 4)} s the mass has`, fig, o: ['zero velocity and the largest acceleration', 'the largest velocity and zero acceleration', 'zero velocity and zero acceleration', 'the largest velocity and the largest acceleration'], e: 'It is at the far end of its swing. The slope of the graph is zero there, so the velocity is zero. The restoring force is greatest, so the acceleration is greatest.'};
  if (k === 2) return {q: Q + `At t = ${nf(Tt / 2)} s the mass has`, fig, o: ['the largest speed, moving in the negative direction', 'the largest speed, moving in the positive direction', 'zero speed', 'the largest acceleration'], e: 'It passes through the middle, where the speed is greatest. The graph is going down there, so it moves in the negative direction.'};
  return {q: Q + `From t = 0 to t = ${nf(2 * Tt)} s the distance it travels is`, fig, o: nums(R, 8 * A, [4 * A, 0, 2 * A, 16 * A], 'cm'), e: `That is two periods. Each covers 4 × ${A} cm, so ${8 * A} cm. The displacement is 0.`};
});
skill('sh.same', 'shm', 'Passing the same place again', R => pickStatement(R, 'A mass in simple harmonic motion passes the same point (not an end) twice in a row.', [
  ['Its displacement is the same both times.', 'Same place, same displacement.'], ['Its acceleration is the same both times.', r`$a=-kx/m$ depends only on position.`], ['Its kinetic energy is the same both times.', 'The speed is the same.'], ['Its velocity has the same size but opposite direction.', 'It goes out, then comes back.']], [
  ['Its velocity is the same both times.', 'The direction is reversed.'], ['Its momentum is the same both times.', 'Momentum follows the velocity, so it is reversed.'], ['Its speed is larger the second time.', 'Energy is conserved, so the speed is equal.'], ['Its acceleration has reversed direction.', 'It always points to the middle, and the position is the same.']], false));
skill('sh.pend', 'shm', 'What the period depends on', R => {
  const k = R.i(0, 2), n = R.pick([4, 9]), s = Math.sqrt(n);
  if (k === 0) return {q: `The length of a simple pendulum is made ${n} times longer. Its period becomes`, o: [`${s} times as long`, `${n} times as long`, `1/${s} as long`, 'the same as before'], e: r`$T=2\pi\sqrt{l/g}$, so the period grows by $\sqrt{${n}}=${s}$.`};
  if (k === 1) return {q: `The bob of a simple pendulum is replaced by one ${n} times heavier, with the same length and small swings. Its period`, o: ['does not change', `becomes ${s} times as long`, `becomes ${n} times as long`, `becomes 1/${s} as long`], e: r`$T=2\pi\sqrt{l/g}$ has no mass in it.`};
  return {q: `The mass on a spring oscillator is made ${n} times larger. Its period becomes`, o: [`${s} times as long`, `${n} times as long`, 'the same as before', `1/${s} as long`], e: r`$T=2\pi\sqrt{m/k}$, so the period grows by $\sqrt{${n}}=${s}$.`};
});

// ---- waves ----
skill('wa.v', 'wave', 'v = λf', R => {
  const f = R.pick([20, 40, 50, 100, 200]), L = R.pick([0.5, 1.7, 2, 3.4, 5, 7]), v = f * L, k = R.i(0, 2);
  if (k === 0) return {q: `A wave has frequency ${f} Hz and travels at ${nf(v)} m/s. Its wavelength is`, o: nums(R, L, [f / v, v * f, L * 2, L / 2], 'm'), e: r`$\lambda=\dfrac vf=\dfrac{${tn(v)}}{${f}}=${L}$ m.`};
  if (k === 1) return {q: `A wave of wavelength ${L} m has frequency ${f} Hz. Its speed is`, o: nums(R, v, [f / L, L / f, v / 2, v * 2], 'm/s'), e: r`$v=\lambda f=${L}\times${f}=${tn(v)}$ m/s.`};
  const a = R.pick([4, 6, 8]), b = R.pick([5, 10, 20]);
  return {q: `A transverse wave has wavelength ${a} m and speed ${b} m/s. Its period is`, o: nums(R, a / b, [b / a, a * b, a / b * 2, a / b / 2], 's'), e: r`$T=\dfrac\lambda v=\dfrac{${a}}{${b}}=${tn(a / b)}$ s.`};
});
skill('wa.snap', 'wave', 'Reading a wave picture', R => {
  const L = R.pick([4, 8]), A = R.i(1, 3), v = R.pick([2, 4, 5, 10, 20]), k = R.i(0, 2), s = R.pick([1, -1]);
  const fig = plot({x: [0, 8], y: [-4, 4], xl: 'x / m', yl: 'y / cm', tx: [2, 4, 6, 8], ty: [-A, A], curves: [{f: x => s * A * Math.sin(2 * Math.PI * x / L)}], marks: k === 2 ? [[L, 0, 'P', 6, -8]] : [], alt: `Wave picture with wavelength ${L} m and amplitude ${A} cm`});
  if (k === 0) return {q: `The picture shows a wave at one moment. It travels at ${v} m/s. Its period is`, fig, o: nums(R, L / v, [L * v, v / L, L / v / 2, L / v * 2], 's'), e: r`One full wave is ${L} m long. $T=\dfrac\lambda v=\dfrac{${L}}{${v}}=${tn(L / v)}$ s.`};
  if (k === 1) return {q: 'The picture shows a wave at one moment. Its wavelength and amplitude are', fig, o: [[L, A], [L / 2, A], [L, 2 * A], [2 * L, A]].map(x => `${x[0]} m and ${x[1]} cm`), e: `One full repeat along x is ${L} m. The greatest height from the middle line is ${A} cm.`};
  // travelling right: y(x,t)=f(x-vt); dy/dt = -v f'(x). At x=L slope sign = s
  return {q: 'The picture shows a transverse wave travelling in the <b>+x</b> direction. At this moment particle P is moving', fig, o: s > 0 ? ['in the −y direction', 'in the +y direction', 'in the +x direction', 'in the −x direction'] : ['in the +y direction', 'in the −y direction', 'in the +x direction', 'in the −x direction'], e: `Slide the curve a little to the right. At P the new curve is ${s > 0 ? 'below' : 'above'} the axis, so P moves ${s > 0 ? 'down' : 'up'}. Particles never travel along with the wave.`};
});
skill('wa.shift', 'wave', 'Two pictures of one wave', R => {
  const L = 8, d = R.pick([1, 2, 3]), t = R.pick([0.1, 0.2, 0.5]), v = d / t, k = R.f() < 0.5, A = 2;
  const fig = plot({x: [0, 10], y: [-3, 3], xl: 'x / m', yl: 'y / cm', tx: [2, 4, 6, 8, 10], ty: [-2, 2], curves: [{f: x => A * Math.sin(Math.PI * x / 4)}, {f: x => A * Math.sin(Math.PI * (x - d) / 4), k: 2, dash: 1}], alt: `Two wave pictures, the dashed one ${d} m further right`});
  return {q: `A wave travels in the +x direction. The solid line is the wave at t = 0. The dashed line is the wave ${t} s later, and less than one period has passed. Its ${k ? 'speed' : 'period'} is`, fig, o: k ? nums(R, v, [(L - d) / t, L / t, d * t, v / 2], 'm/s') : nums(R, L / v, [t, L * t, L / ((L - d) / t), t * 4], 's'), e: r`The crest moved ${d} m in ${t} s, so $v=${tn(v)}$ m/s. The wavelength is ${L} m, so $T=\dfrac\lambda v${Number.isInteger(1e4 * L / v) ? '=' : '\\approx'}${tn(+(L / v).toPrecision(3))}$ s.`};
}, {hard: 1});
skill('wa.state', 'wave', 'Waves: what is true', R => pickStatement(R, 'About mechanical waves:', [
  ['A wave carries energy, but the particles do not travel with it.', 'They only swing about their own positions.'], ['Sound cannot travel through a vacuum.', 'A mechanical wave needs a medium.'], ['When a wave enters another medium its frequency does not change.', 'The source sets the frequency.'], ['In a transverse wave the particles move at right angles to the direction of travel.', 'That is the definition.']], [
  ['The particles of the medium travel along with the wave.', 'Only the shape and energy travel.'], ['A louder sound travels faster in the same air.', 'The medium sets the speed.'], ['When sound goes from air into water its wavelength stays the same.', r`$f$ is fixed and $v$ changes, so $\lambda$ changes.`], ['Doubling the frequency doubles the speed in the same medium.', 'The speed stays the same and the wavelength is halved.']]));
skill('wa.med', 'wave', 'Entering a new medium', R => {
  const f = R.pick([100, 200, 500]), a = 340, n = R.pick([3, 4, 5]);
  return {q: `A sound of frequency ${f} Hz passes from air into a liquid where it travels ${n} times as fast. In the liquid its frequency and wavelength are`, o: [`${f} Hz, and ${n} times as long`, `${n * f} Hz, and the same length`, `${f} Hz, and 1/${n} as long`, `${n * f} Hz, and ${n} times as long`], e: r`The source sets the frequency, so it stays ${f} Hz. $\lambda=v/f$ grows with the speed, ${n} times.`};
});

// ---- electrostatics ----
skill('es.r', 'estat', 'Coulomb force and distance', R => {
  const n = R.pick([2, 3, 4]), k = R.i(0, 2);
  if (k === 0) return {q: `The distance between two point charges becomes ${n} times larger. The force F between them becomes`, o: [T(r`\frac{F}{${n * n}}`), T(r`\frac{F}{${n}}`), T(n + 'F'), T(n * n + 'F')], e: r`$F=k\dfrac{q_1q_2}{r^2}$. Distance is squared: $\dfrac1{${n}^2}=\dfrac1{${n * n}}$.`};
  if (k === 1) return {q: `The distance between two point charges is reduced to 1/${n} of its value. The force F becomes`, o: [T(n * n + 'F'), T(n + 'F'), T(r`\frac{F}{${n * n}}`), T(2 * n * n + 'F')], e: r`Distance is squared and in the denominator: $${n}^2=${n * n}$ times larger.`};
  const a = R.pick([2, 3]), p = [a * a, n * n], v = p[0] === p[1] ? 'F' : fr(p[0], p[1]) + 'F';
  return {q: `Each of two point charges is made ${a} times larger, and the distance between them ${n} times larger. The force F becomes`, o: [T(v), T(p[0] + 'F'), T(r`\frac{F}{${n * n}}`), T((fr(a, n) === '1' ? '' : fr(a, n)) + 'F'), T((fr(a, n * n)) + 'F')], e: r`Charges: $\times${a * a}$. Distance: $\div${n * n}$. Together: $${v}$.`};
});
skill('es.touch', 'estat', 'Spheres that touch', R => {
  const a = R.pick([4, 5, 6, 7, 8]), b = -R.pick([1, 2, 3, 4]), s = a + b, m = s / 2, half = R.f() < 0.4, P = Math.abs(a * b);
  const f = x => T(fr(x[0], x[1]) === '1' ? 'F' : fr(x[0], x[1]) + 'F'), num = half ? s * s * 4 : s * s, den = 4 * P;
  return {q: r`Two identical small metal spheres carry $+${a}q$ and $${co(b, 'q')}$. At distance $r$ the force between them is $F$. They touch and are then placed ${half ? r`at distance $\tfrac r2$` : r`back at distance $r$`}. The force is now`, o: [f([num, den]), f([(a - b) ** 2 * (half ? 4 : 1), den]), f([num, den * 2]), T('F'), f([s * s, P]), f([s * s * 2, den])], e: r`Before: $F=k\dfrac{${P}q^2}{r^2}$. After touching, each has $\dfrac{${a}${b}}2q=${fr(s, 2) === '1' ? '' : fr(s, 2)}q$. ${half ? r`Half the distance makes the force 4 times larger. ` : ''}New force: $${half ? r`4\times` : ''}\dfrac{(${fr(s, 2)})^2}{${P}}F=${fr(num, den) === '1' ? '' : fr(num, den)}F$, and they now repel.`};
}, {hard: 1});
skill('es.field', 'estat', 'Field strength', R => {
  const k = R.i(0, 2), F = R.pick([2, 4, 6, 8]), q = R.pick([1, 2, 4]);
  if (k === 0) return {q: r`A test charge of $${q}\times10^{-6}$ C feels a force of $${F}\times10^{-3}$ N. The field strength at that point is`, o: nums(R, F / q * 1e3, [F * q * 1e3, q / F * 1e3, F / q * 1e6], sciU('N/C')), e: r`$E=\dfrac Fq=\dfrac{${F}\times10^{-3}}{${q}\times10^{-6}}=${sci(F / q * 1e3)}$ N/C.`};
  if (k === 1) return {q: r`At a point in an electric field, a test charge $q$ feels a force $F$. The test charge is replaced by one of $2q$. The field strength there`, o: ['does not change', 'doubles', 'is halved', 'becomes four times as large'], e: r`The field belongs to the place. The force doubles with the charge, so $E=F/q$ stays the same.`};
  const d = R.pick([10, 20, 30]), Q = R.pick([1, 2, 4]), E = 9e9 * Q * 1e-9 / (d / 100) ** 2;
  return {q: r`The field strength ${d} cm from a point charge of $${Q}\times10^{-9}$ C in a vacuum is ($k=9.0\times10^9$ N·m²/C²)`, o: nums(R, E, [E * d / 100, E / 100, E * 2, E / 1e4 * 100 * 5], sciU('N/C')), e: r`Change to metres first: $r=${d / 100}$ m. $E=\dfrac{kQ}{r^2}=\dfrac{9\times10^9\times${Q}\times10^{-9}}{${tn((d / 100) ** 2)}}=${sci(E)}$ N/C.`};
});
skill('es.line', 'estat', 'Field lines', R => pickStatement(R, 'About electric field lines:', [
  ['Where the lines are closer together, the field is stronger.', 'Density shows strength.'], ['The potential drops along the direction of a field line.', 'This is true whatever the test charge.'], ['Two field lines never cross.', 'The field has only one direction at each point.'], ['Evenly spaced parallel lines show a uniform field.', 'Same size and same direction everywhere.']], [
  ['A field line is always the path of a charge released from rest.', 'Only when the line is straight.'], ['Field lines start on negative charges and end on positive ones.', 'It is the other way round.'], ['Where the lines are closer together, the potential is always higher.', 'Density shows field strength, not potential.'], ['The field is zero between the drawn lines.', 'The lines are only samples of a field that is everywhere.']]));
skill('es.cons', 'estat', 'Charging by rubbing', R => {
  const n = R.i(2, 9);
  return {q: r`A glass rod and a silk cloth, both neutral, are rubbed together. The rod ends with $+${n}\times10^{-9}$ C. The cloth has`, o: [r`$-${n}\times10^{-9}$ C, because electrons moved to it`, r`$+${n}\times10^{-9}$ C, because charge was created`, r`$-${n}\times10^{-9}$ C, because protons left it`, '0, because only the rod is charged'], e: 'Charge is moved, not made. Electrons go from the glass to the silk, so the total stays zero. Protons stay in the nuclei.'};
});
skill('es.repel', 'estat', 'Two charges pushing apart', R => {
  const n = R.i(2, 5), q = R.i(2, 4);
  return {q: r`Two positive charges are released from rest on a smooth insulating table. A has charge $${q}q$ and mass $m$. B has charge $q$ and mass $${n}m$. While they move apart, the ratio $a_A:a_B$ is`, o: [`always ${n}:1`, `always 1:${n}`, `always ${q * n}:1`, `${n}:1 at first, then falling`], e: r`The forces on A and B are equal at every moment, whatever the charges. So $a_A:a_B=m_B:m_A=${n}:1$ all the time, although both accelerations get smaller. The speeds have the same ratio.`};
}, {hard: 1});
skill('es.hang', 'estat', 'Charged ball on a string', R => {
  const a = R.pick([30, 45, 60]), k = R.f() < 0.5, tan = {30: r`\frac{\sqrt{3}}{3}mg`, 45: 'mg', 60: r`\sqrt{3}mg`}, ten = {30: r`\frac{2\sqrt{3}}{3}mg`, 45: r`\sqrt{2}mg`, 60: '2mg'}, S = {30: r`\frac{1}{2}mg`, 45: r`\frac{\sqrt{2}}{2}mg`, 60: r`\frac{\sqrt{3}}{2}mg`};
  const rad = a * Math.PI / 180, x = 90 + 95 * Math.sin(rad), y = 20 + 95 * Math.cos(rad);
  const fig = svg(260, 170, `<path class="c1 thick" d="M50 20H130"/><path class="c3 dash" d="M90 20V130"/><path class="c1" d="M90 20L${x.toFixed(1)} ${y.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" class="dot"/>` + arrow(x, y, x + 48, y, 'qE', -4, -8) + arrow(x, y, x, y + 42, 'mg', 6, 0) + `<text x="96" y="${a === 30 ? 88 : 62}">${a}°</text>`, `Ball on a string ${a} degrees from the vertical, pushed sideways by an electric force`);
  return {q: r`A charged ball of mass $m$ hangs at rest on a light string in a horizontal electric field. The string makes ${a}° with the vertical. The ${k ? 'electric force on the ball' : 'tension in the string'} is`, fig, o: [T(k ? tan[a] : ten[a]), T(k ? ten[a] : tan[a]), T(S[a]), T(S[90 - a]), T('mg'), T('2mg')], e: r`Balance the ball. Upward: $T\cos${a}^\circ=mg$. Sideways: $T\sin${a}^\circ=qE$. So $qE=mg\tan${a}^\circ=${tan[a]}$ and $T=\dfrac{mg}{\cos${a}^\circ}=${ten[a]}$.`};
}, {hard: 1});

// ---- potential, capacitors, moving charges ----
skill('ep.w', 'epot', 'Work W = qU', R => {
  const q = R.pick([1, 2, 3, 4, 5]), s = R.pick([1, -1]), U = R.pick([50, 100, 150, 200]) * R.pick([1, 1, -1]), k = R.f() < 0.5, Q = s * q * 1e-6, W = Q * U;
  const qt = T(sci(Q));
  return k ? {q: `A charge of ${qt} C moves from A to B, where U<sub>AB</sub> = ${nf(U)} V. The work done by the electric force is`, o: nums(R, W, [-W, W * 10, -W * 10], sciU('J')), e: r`Keep both signs: $W_{AB}=qU_{AB}=${sci(Q)}\times${U < 0 ? `(${U})` : U}=${sci(W)}$ J.`}
    : {q: `When a charge of ${qt} C moves from A to B, the electric force does ${T(sci(W))} J of work. U<sub>AB</sub> is`, o: nums(R, U, [-U, U / 10, -U / 10, U * 10], 'V'), e: r`$U_{AB}=\dfrac{W_{AB}}q=\dfrac{${sci(W)}}{${sci(Q)}}=${U}$ V. Signs go in too.`};
});
skill('ep.e', 'epot', 'Work and potential energy', R => {
  const pos = R.f() < 0.5, up = R.f() < 0.5, gain = pos === up, line = R.f() < 0.5;
  return {q: line ? `A ${pos ? 'positive' : 'negative'} charge moves ${up ? 'against' : 'along'} the direction of the electric field. During the move` : `A ${pos ? 'positive' : 'negative'} charge moves to a point of ${up ? 'higher' : 'lower'} electric potential. During the move`, o: [gain ? 'the field does negative work and its potential energy increases' : 'the field does positive work and its potential energy decreases', gain ? 'the field does positive work and its potential energy decreases' : 'the field does negative work and its potential energy increases', 'the field does positive work and its potential energy increases', 'the field does negative work and its potential energy decreases'], e: (line ? `Potential falls along the field, so here the potential gets ${up ? 'higher' : 'lower'}. ` : '') + r`$E_p=q\varphi$ with the sign of $q$. ${pos ? 'Positive charge: energy follows the potential.' : 'Negative charge: energy goes the opposite way to the potential.'} So here the energy ${gain ? 'increases' : 'decreases'}, and the work done by the field has the opposite sign to that change.`};
});
skill('ep.plate', 'epot', 'Uniform field E = U/d', R => {
  const U = R.pick([6, 8, 12, 20, 100]), d = R.pick([1, 2, 4, 5]), E = U / d * 100;
  return {q: `Two parallel plates ${d} cm apart have a voltage of ${U} V between them. The field strength between them is`, o: nums(R, E, [U / d, U * d, U * d / 100, E * 2], 'V/m'), e: r`$E=\dfrac Ud=\dfrac{${U}}{${d / 100}}=${tn(E)}$ V/m, with $d$ in metres.`};
});
skill('ep.rod', 'epot', 'Voltage along a slanted line', R => {
  const E = R.pick([100, 200, 400]), L = R.pick([0.2, 0.5, 1]), a = R.pick([60, 0, 90]), U = a === 60 ? E * L / 2 : a === 0 ? E * L : 0, k = R.f() < 0.4;
  if (k) return {q: r`A thin rod of length $L$ lies in a uniform field $E$ and makes angle $\theta$ with the field lines. The potential difference between its ends is`, o: [T(r`EL\cos\theta`), T(r`EL\sin\theta`), T('EL'), T(r`\frac{E}{L\cos\theta}`)], e: r`In $U=Ed$, $d$ is the distance measured along the field, here $L\cos\theta$.`};
  return {q: `Two points ${L} m apart lie in a uniform field of ${E} V/m. The line joining them makes ${a}° with the field. The voltage between them is`, o: nums(R, U, [E * L, E / L, E * L / 2, 0, E * L * 2].filter(x => x !== U), 'V'), e: r`Distance along the field: $${L}\times\cos${a}^\circ=${tn(L * (a === 60 ? 0.5 : a ? 0 : 1))}$ m. $U=${E}\times${tn(L * (a === 60 ? 0.5 : a ? 0 : 1))}=${tn(U)}$ V.`};
});
skill('ep.cap', 'epot', 'Changing a capacitor', R => {
  const on = R.f() < 0.5, [what, less, why] = R.pick([['The plates are then moved further apart.', 1, r`$d$ is larger`], ['The plates are then moved closer together.', 0, r`$d$ is smaller`], ['A plastic sheet is then pushed in to fill the gap.', 0, r`$\varepsilon$ is larger`], ['One plate is then slid sideways, so the plates overlap less.', 1, r`$S$ is smaller`]]);
  const A = less ? ['C smaller, Q smaller, U unchanged', 'C smaller, Q unchanged, U larger'] : ['C larger, Q larger, U unchanged', 'C larger, Q unchanged, U smaller'], W = less ? ['C larger, Q unchanged, U smaller', 'C larger, Q larger, U unchanged'] : ['C smaller, Q unchanged, U larger', 'C smaller, Q smaller, U unchanged'];
  return {q: `A charged parallel plate capacitor ${on ? 'stays connected to its battery' : 'is disconnected from its battery'}. ${what} What happens?`, o: [...(on ? A : A.reverse()), ...W], e: r`$C\propto\dfrac{\varepsilon S}d$ and ${why}, so $C$ gets ${less ? 'smaller' : 'larger'}. ${on ? r`The battery holds $U$ constant, so $Q=CU$ follows $C$.` : r`The charge has nowhere to go, so $Q$ is constant and $U=Q/C$ changes the other way.`}`};
});
skill('ep.def', 'epot', 'Charge crossing between plates', R => {
  const n = R.i(2, 5), k = R.i(0, 3);
  if (k === 0) return {q: r`Identical charged particles enter midway between two parallel plates, moving parallel to them. Particle 2 enters ${n} times as fast as particle 1. Both get through. The sideways deflections $y_1:y_2$ at the exit are`, o: [`${n * n}:1`, `${n}:1`, `1:${n}`, `1:${n * n}`], e: r`Time inside: $t=L/v_0$, so particle 2 has $1/${n}$ of the time. $y=\tfrac12at^2$ with the same $a$, so $y_1:y_2=${n * n}:1$.`};
  if (k === 1) return {q: r`A particle of charge $q$ and mass $m$, at rest, is accelerated through a voltage $U$. The voltage is then made ${n * n} times larger. The final speed becomes`, o: [`${n} times as large`, `${n * n} times as large`, 'the same as before', `${2 * n} times as large`], e: r`$qU=\tfrac12mv^2$, so $v=\sqrt{2qU/m}\propto\sqrt U$. $\sqrt{${n * n}}=${n}$.`};
  if (k === 2) return {q: `Two particles of equal mass enter midway between two parallel plates at the same speed, moving parallel to them. Particle 2 has ${n} times the charge of particle 1. Both get through. The sideways deflection of particle 2 is`, o: [`${n} times as large`, `${n * n} times as large`, 'the same', T(fr(1, n)) + ' as large'], e: r`Same speed, so the same time inside. $a=\dfrac{qE}m$ is ${n} times larger, and $y=\tfrac12at^2$ grows with $a$.`};
  return {q: 'A positive charge enters a uniform electric field at right angles to the field lines (ignore gravity). Inside the field it has', o: ['constant velocity along the plates and constant acceleration along the field', 'constant speed on a circular path', 'constant velocity in both directions', 'constant acceleration in both directions'], e: r`The force $qE$ is constant and points along the field. Nothing acts the other way, so the motion is like a horizontal throw.`};
}, {hard: 1});
skill('ep.drop', 'epot', 'Charge in balance between plates', R => {
  const m = R.pick([1, 2, 3, 4]), q = R.pick([1, 2, 4]), E = m * 1e-6 * 10 / (q * 1e-9);
  return {q: r`An oil drop of mass $${m}\times10^{-6}$ kg and charge $+${q}\times10^{-9}$ C floats at rest between horizontal plates (g = 10 m/s²). The field between them is`, o: nums(R, E, [E / 10, E * 10, E * 2], sciU('N/C, upward')).concat(T(sci(E)) + ' N/C, downward'), e: r`$qE=mg$, so $E=\dfrac{${m}\times10^{-5}}{${q}\times10^{-9}}=${sci(E)}$ N/C. The force on a positive charge is along the field, so the field points up.`};
});

// ---- circuits ----
const PAR = [[3, 6, 2], [6, 12, 4], [4, 12, 3], [10, 15, 6], [20, 30, 12], [200, 300, 120], [5, 20, 4], [12, 24, 8], [30, 60, 20], [40, 60, 24]];
skill('cu.par', 'circuit', 'Resistors in series and parallel', R => {
  const [a, b, p] = R.pick(PAR), k = R.i(0, 2);
  if (k === 0) return {q: `A ${a} Ω and a ${b} Ω resistor are connected in parallel. The total resistance is`, o: nums(R, p, [a + b, (a + b) / 2, b - a, p * 2], 'Ω'), e: r`$R=\dfrac{${a}\times${b}}{${a}+${b}}=${p}$ Ω, below the smaller one, as it must be.`};
  if (k === 1) return {q: `A ${a} Ω and a ${b} Ω resistor are joined first in series, then in parallel. The totals are`, o: [[a + b, p], [p, a + b], [a + b, (a + b) / 2], [b - a, p]].map(x => `${nf(x[0])} Ω and ${nf(x[1])} Ω`), e: r`Series: $${a}+${b}=${a + b}$ Ω. Parallel: $\dfrac{${a}\times${b}}{${a + b}}=${p}$ Ω.`};
  return {q: `A ${a} Ω and a ${b} Ω resistor are in parallel. The ratio of the currents through them, in that order, is`, o: [`${b / gcd(a, b)}:${a / gcd(a, b)}`, `${a / gcd(a, b)}:${b / gcd(a, b)}`, '1:1', `${(b / gcd(a, b)) ** 2}:${(a / gcd(a, b)) ** 2}`], e: r`Same voltage, so $I=U/R$ is larger in the smaller resistor: $I_1:I_2=R_2:R_1$.`};
});
skill('cu.min', 'circuit', 'Equal resistors', R => {
  const n = R.i(2, 4), x = R.pick([2, 3, 6, 9]), w = ['', '', 'Two', 'Three', 'Four'][n];
  return {q: `${w} identical resistors can be connected in any way. The smallest total resistance is ${x} Ω. The largest is`, o: nums(R, x * n * n, [x * n, x * n * n * n, x + n, x * n * 2], 'Ω'), e: r`Smallest: all in parallel, $R/${n}=${x}$, so $R=${x * n}$ Ω. Largest: all in series, $${n}\times${x * n}=${x * n * n}$ Ω.`};
});
skill('cu.fold', 'circuit', 'Folding and stretching a wire', R => {
  const n = R.i(2, 4), f = R.f() < 0.5;
  return {q: f ? `A uniform wire of resistance R is ${n === 2 ? 'folded in half' : `cut into ${n} equal pieces, which are laid side by side`} and used as one thicker wire. Its resistance is now` : `A uniform wire of resistance R is stretched evenly to ${n} times its length. Its resistance is now`, o: f ? [T(r`\frac{R}{${n * n}}`), T(r`\frac{R}{${n}}`), T('R'), T(n * n + 'R')] : [T(n * n + 'R'), T(n + 'R'), T('R'), T(r`\frac{R}{${n * n}}`)], e: f ? r`Length is $1/${n}$ and area is ${n} times larger. $R=\rho L/S$ gives $\dfrac1{${n}}\times\dfrac1{${n}}=\dfrac1{${n * n}}$.` : r`The volume is fixed, so ${n} times the length means $1/${n}$ of the area. $R=\rho L/S$ grows by $${n}\times${n}=${n * n}$.`};
});
skill('cu.motor', 'circuit', 'Motor: heat and useful power', R => {
  const r0 = R.pick([1, 2, 4]), I = R.pick([2, 3, 5]), U = R.pick([50, 100, 110, 220]), h = I * I * r0, P = U * I, k = R.f() < 0.5;
  return {q: `A motor with coil resistance ${r0} Ω runs on ${U} V and draws ${I} A. The ${k ? 'heat produced in its coil each second' : 'mechanical power it delivers'} is`, o: nums(R, k ? h : P - h, [P, k ? P - h : h, U * U / r0, k ? I * r0 : P + h], k ? 'J' : 'W'), e: r`Input: $UI=${P}$ W. Heat: $I^2R=${h}$ W. Mechanical: $${P}-${h}=${P - h}$ W. $U^2/R$ does not work here because a motor is not a pure resistor.`};
});
skill('cu.emf', 'circuit', 'EMF and internal resistance', R => {
  const E = R.pick([1.5, 3, 6, 12]), I = R.pick([0.5, 1, 2]), d = R.pick([0.2, 0.5, 1]), U = E - d, r0 = d / I;
  return {q: `A good voltmeter across a battery reads ${E} V with the switch open. With the switch closed it reads ${nf(U)} V and the current is ${I} A. The internal resistance is`, o: nums(R, r0, [U / I, E / I, d * I, r0 * 2], 'Ω'), e: r`Open circuit: $\mathcal E=${E}$ V. Closed: the lost voltage is $Ir=${E}-${tn(U)}=${d}$ V, so $r=\dfrac{${d}}{${I}}=${tn(r0)}$ Ω.`};
});
skill('cu.ui', 'circuit', 'U–I graph of a battery', R => {
  const E = R.pick([3, 4, 6]), Is = R.pick([2, 3, 4, 6]), rr = E / Is, k = R.f() < 0.5;
  const fig = plot({x: [0, 6], y: [0, 6], xl: 'I / A', yl: 'U / V', tx: [1, 2, 3, 4, 5, 6], ty: [2, 4, 6], curves: [{pts: [[0, E], [Is, 0]]}], alt: `Line from ${E} V on the voltage axis to ${Is} A on the current axis`});
  return {q: `The graph shows the terminal voltage of a battery against the current. Its ${k ? 'EMF and internal resistance are' : 'internal resistance is'}`, fig, o: k ? [[E, rr], [E, Is], [Is, E], [E, 1 / rr], [E / 2, rr], [E, rr * 2]].map(x => `${nf(+x[0].toPrecision(3))} V and ${nf(+x[1].toPrecision(3))} Ω`) : nums(R, rr, [E * Is, 1 / rr, E, Is].map(x => +x.toPrecision(3)), x => nf(+x.toPrecision(3)) + ' Ω'), e: r`$U=\mathcal E-Ir$. The line meets the $U$ axis at $\mathcal E=${E}$ V and its slope is $-r$: $r=\dfrac{${E}}{${Is}}=${tn(+rr.toPrecision(3))}$ Ω.`};
});
skill('cu.power', 'circuit', 'Electric power', R => {
  const k = R.i(0, 2);
  if (k === 0) { const U = R.pick([1.8, 2, 3]), I = R.pick([10, 20, 50]), P = U * I / 1000; return {q: `An LED works at ${U} V with a current of ${I} mA. Its power is`, o: nums(R, P, [P * 1000, P * 10, P / 10], sciU('W')), e: r`$${I}$ mA $=${I / 1000}$ A. $P=UI=${U}\times${I / 1000}=${sci(P)}$ W.`}; }
  if (k === 1) { const U = R.pick([220, 110]), P = R.pick([100, 40, 55]), Rr = U * U / P; return {q: `A lamp marked “${U} V, ${P} W” has a working resistance of`, o: nums(R, Rr, [U / P, P / U, U * P, Rr / 2], x => nf(+x.toPrecision(4)) + ' Ω'), e: r`$P=U^2/R$, so $R=\dfrac{${U}^2}{${P}}=${tn(+Rr.toPrecision(4))}$ Ω.`}; }
  const n = R.pick([2, 3]); return {q: `The voltage on a resistor of fixed resistance is made ${n} times larger. Its power becomes`, o: [`${n * n} times as large`, `${n} times as large`, 'the same as before', `${2 * n * n} times as large`], e: r`$P=U^2/R$, and $${n}^2=${n * n}$.`};
});
skill('cu.net', 'circuit', 'Series and parallel together', R => {
  const [a, b, p] = R.pick(PAR.slice(0, 5)), I = R.pick([1, 2, 3]), R1 = R.pick([1, 2, 4, 6]), U = I * (R1 + p), k = R.f() < 0.5;
  return {q: `R₁ = ${R1} Ω is in series with a pair in parallel: R₂ = ${a} Ω and R₃ = ${b} Ω. The supply is ${U} V with no internal resistance. The ${k ? 'total current' : 'voltage across R₂'} is`, fig: svg(300, 180, `<path class="c1" d="M130 150H40V40H95M155 40H200M150 150H260V40H200"/><rect x="95" y="30" width="60" height="20" class="box"/><path class="c1" d="M200 40V80M200 110V150"/><rect x="190" y="80" width="20" height="30" class="box"/><rect x="250" y="80" width="20" height="30" class="box"/><path class="c1 thick" d="M130 138V162"/><path class="c1" d="M150 128V172"/><text x="116" y="24">R₁</text><text x="166" y="100">R₂</text><text x="274" y="100">R₃</text><text x="126" y="122">${U} V</text>`, 'R1 in series with R2 and R3 in parallel'), o: k ? nums(R, I, [U / (R1 + a + b), U / R1, U / p, I + 1].map(x => +x.toPrecision(2)), 'A') : nums(R, I * p, [U, I * R1, I * p / 2, I * a].filter(x => x !== I * p), 'V'), e: r`Pair: $\dfrac{${a}\times${b}}{${a + b}}=${p}$ Ω. Total: $${R1}+${p}=${R1 + p}$ Ω. Current: $${U}/${R1 + p}=${I}$ A. Across the pair: $${I}\times${p}=${I * p}$ V.`};
});

// ---- magnetism ----
skill('mg.f', 'mag', 'Force on a wire F = BIL', R => {
  const B = R.pick([0.1, 0.2, 0.4, 0.5, 0.8]), I = R.pick([2, 3, 4, 5]), L = R.pick([0.2, 0.5, 1]), F = B * I * L, k = R.i(0, 2);
  if (k === 0) return {q: `A straight wire ${L} m long carries ${I} A at right angles to a uniform field of ${B} T. The force on it is`, o: nums(R, F, [B * I, B * I / L, F * 2, F / 10], 'N'), e: r`$F=BIL=${B}\times${I}\times${L}=${tn(F)}$ N.`};
  if (k === 1) return {q: `A ${L} m wire carrying ${I} A feels at most ${nf(F)} N in a uniform magnetic field. The flux density is`, o: nums(R, B, [F * I * L, F / I, F / L, B * 2], 'T'), e: r`The largest force is $BIL$, so $B=\dfrac{${tn(F)}}{${I}\times${L}}=${B}$ T.`};
  return {q: `A ${L} m wire carrying ${I} A lies <b>parallel</b> to a uniform field of ${B} T. The force on it is`, o: nums(R, 0, [F, F / 2, F * 2, B * I], 'N'), e: 'The force depends on the angle between wire and field. Parallel means sin 0° = 0, so there is no force.'};
});
skill('mg.flux', 'mag', 'Magnetic flux', R => {
  const B = R.pick([0.2, 0.4, 0.5]), S = R.pick([0.1, 0.2, 0.5]), k = R.i(0, 3), f = B * S;
  if (k === 0) return {q: `A flat coil of area ${S} m² is at right angles to a uniform field of ${B} T. The flux through it is`, o: nums(R, f, [B / S, S / B, 0, f * 10, f * 2], 'Wb'), e: r`$\Phi=BS=${B}\times${S}=${tn(f)}$ Wb.`};
  if (k === 1) return {q: `A flat coil of area ${S} m² lies <b>parallel</b> to a uniform field of ${B} T. The flux through it is`, o: nums(R, 0, [f, f / 2, B / S, f * 2], 'Wb'), e: 'No field lines pass through a coil that lies along the field, so the flux is 0.'};
  if (k === 2) { const n = R.i(2, 4); return {q: `Rings a and b are at right angles to the same uniform field, which covers both. Their radii satisfy R<sub>a</sub> = ${n}R<sub>b</sub>. The fluxes are in the ratio Φ<sub>a</sub>:Φ<sub>b</sub> =`, o: [`${n * n}:1`, `${n}:1`, `1:${n}`, '1:1'], e: r`$\Phi=B\pi R^2$, and $${n}^2=${n * n}$.`}; }
  const n = R.i(2, 4); return {q: `A uniform field fills only a small circle of area S₀. A larger ring of area ${n}S₀ surrounds it, at right angles to the field B. The flux through the ring is`, o: [T('BS_0'), T(n + 'BS_0'), T(r`\frac{BS_0}{${n}}`), T('0')], e: r`Only the part of the area that has field counts: $\Phi=BS_0$.`};
});
skill('mg.orbit', 'mag', 'Charge circling in a field', R => {
  const n = R.pick([2, 3]), k = R.i(0, 2);
  if (k === 0) return {q: `Identical charged particles enter the same uniform magnetic field at right angles. Particle 2 is ${n} times as fast as particle 1. Compared with particle 1 it has`, o: [`${n} times the radius and the same period`, `${n} times the radius and ${n} times the period`, `the same radius and 1/${n} of the period`, `1/${n} of the radius and the same period`], e: r`$r=\dfrac{mv}{qB}$ grows with speed. $T=\dfrac{2\pi m}{qB}$ has no speed in it.`};
  if (k === 1) return {q: r`A particle of mass $m$ and charge $q$ moves at speed $v$ at right angles to a field $B$. The radius of its circle is`, o: [T(r`\frac{mv}{qB}`), T(r`\frac{qB}{mv}`), T(r`\frac{2\pi m}{qB}`), T(r`\frac{mv^2}{qB}`)], e: r`The magnetic force is the centripetal force: $qvB=\dfrac{mv^2}r$, so $r=\dfrac{mv}{qB}$.`};
  return {q: `A charged particle circles in a uniform field. The field is made ${n} times stronger and the speed stays the same. Its radius and period become`, o: [`1/${n} and 1/${n} of before`, `${n} times and ${n} times`, `1/${n} of before, and unchanged`, `unchanged, and 1/${n} of before`], e: r`Both $r=\dfrac{mv}{qB}$ and $T=\dfrac{2\pi m}{qB}$ have $B$ in the denominator.`};
});
skill('mg.state', 'mag', 'Magnetic force: what is true', R => pickStatement(R, 'About a charged particle in a uniform magnetic field:', [
  ['The magnetic force never does work on it.', 'The force is always at right angles to the velocity.'], ['A particle at rest feels no magnetic force.', r`$F=qvB$ with $v=0$.`], ['A particle moving along the field lines feels no magnetic force.', r`$\sin0^\circ=0$.`], ['The magnetic force can change its direction of motion but not its speed.', 'No work, so no change in kinetic energy.']], [
  ['The magnetic force increases its kinetic energy.', 'It does no work.'], ['The magnetic force is along the field.', 'It is at right angles to both the field and the velocity.'], ['Every charge in the field feels a magnetic force.', 'Not if it is at rest or moves along the field.'], ['Positive and negative charges moving the same way are pushed the same way.', 'They are pushed in opposite directions.']]));
skill('mg.dir', 'mag', 'Direction of the magnetic force', R => {
  const D = {right: [1, 0], left: [-1, 0], up: [0, 1], down: [0, -1]}, N = ['right', 'left', 'up', 'down'], v = R.pick(N), into = R.f() < 0.5, neg = R.f() < 0.4;
  // v x B, B = into page (0,0,-1): (vy*Bz, -vx*Bz) = (-vy, vx)
  const s = (into ? 1 : -1) * (neg ? -1 : 1), F = [-D[v][1] * s, D[v][0] * s], ans = N.find(k => D[k][0] === F[0] && D[k][1] === F[1]) || N.find(k => Math.abs(D[k][0] - F[0]) + Math.abs(D[k][1] - F[1]) < 0.1);
  const [dx, dy] = D[v], sym = (x, y) => into ? `<path class="g3" d="M${x - 4} ${y - 4}l8 8m0 -8l-8 8"/>` : `<circle class="odot" cx="${x}" cy="${y}" r="4"/><circle class="dot" cx="${x}" cy="${y}" r="1.2"/>`;
  return {q: `The magnetic field points <b>${into ? 'into' : 'out of'}</b> the page. A <b>${neg ? 'negative' : 'positive'}</b> charge moves ${v} across the page. The magnetic force on it points`, fig: svg(220, 150, [0, 1, 2, 3].map(i => [0, 1, 2].map(j => sym(35 + i * 50, 30 + j * 45)).join('')).join('') + '<circle cx="110" cy="75" r="9" class="box"/>' + `<text x="106" y="80">${neg ? '−' : '+'}</text>` + arrow(110 + dx * 11, 75 - dy * 11, 110 + dx * 55, 75 - dy * 55, 'v', dx ? -4 : 8, dx ? -8 : 4), `A ${neg ? 'negative' : 'positive'} charge moving ${v} in a field pointing ${into ? 'into' : 'out of'} the page`), o: [ans, ...N.filter(x => x !== ans)].map(cap1), e: `Left hand: the field goes into the palm, the fingers point along the motion of a positive charge, and the thumb gives the force. ${neg ? 'For a negative charge, reverse it. ' : ''}The force points ${ans}.`};
});

// ---- induction ----
skill('in.emf', 'induc', 'Faraday’s law', R => {
  const n = R.pick([10, 20, 50, 100]), a = R.pick([0.1, 0.2, 0.3]), d = R.pick([0.2, 0.4, 0.5]), t = R.pick([0.1, 0.2, 0.5]), E = n * d / t;
  return {q: `The flux through a coil of ${n} turns rises evenly from ${a} Wb to ${nf(a + d)} Wb in ${t} s. The induced EMF is`, o: nums(R, E, [E / n, n * (a + d) / t, n * d * t, n * d], 'V'), e: r`$\mathcal E=N\dfrac{\Delta\Phi}{\Delta t}=${n}\times\dfrac{${d}}{${t}}=${tn(E)}$ V.`};
});
skill('in.graph', 'induc', 'Reading a Φ–t graph', R => {
  const a = R.i(1, 2), b = a + R.i(1, 2), c = b + 1, h = R.pick([2, 4]), k = R.f() < 0.5, N = R.pick([10, 100]);
  const fig = plot({x: [0, 6], y: [0, 5], xl: 't / s', yl: 'Φ / Wb', tx: [1, 2, 3, 4, 5, 6], ty: [2, 4], curves: [{pts: [[0, 0], [a, h], [b, h], [c, 0]]}], alt: `Flux rises to ${h} Wb by ${a} s, stays constant until ${b} s, falls to zero at ${c} s`});
  return k ? {q: `The graph shows the flux through a closed coil. During which time is there <b>no</b> induced current?`, fig, o: [`${a} s to ${b} s`, `0 to ${a} s`, `${b} s to ${c} s`, 'There is current all the time'], e: `Current needs a <b>changing</b> flux. From ${a} s to ${b} s the flux is large but constant, so nothing is induced.`}
    : {q: `The graph shows the flux through a coil of ${N} turns. The EMF during the first ${a} s is`, fig, o: nums(R, N * h / a, [h / a, N * h, N * h / b, N * h * a].filter(x => x !== N * h / a), 'V'), e: r`EMF is $N$ times the slope: $${N}\times\dfrac{${h}}{${a}}=${N * h / a}$ V.`};
});
skill('in.lenz', 'induc', 'Lenz’s law: magnet and coil', R => {
  const near = R.f() < 0.5, p = R.pick(['N', 'S']), o = p === 'N' ? 'S' : 'N', k = R.f() < 0.5, end = near ? p : o;
  return k ? {q: `The ${p} pole of a bar magnet ${near ? 'moves toward' : 'moves away from'} one end of a closed coil. That end of the coil acts like`, o: [`${end === 'N' ? 'an N' : 'an S'} pole, and ${near ? 'repels' : 'attracts'} the magnet`, `${end === 'N' ? 'an S' : 'an N'} pole, and ${near ? 'attracts' : 'repels'} the magnet`, `${end === 'N' ? 'an N' : 'an S'} pole, and exerts no force`, 'no pole, because the coil is not a magnet'], e: `The induced current opposes the change. The magnet ${near ? 'approaches, so it is pushed back: like poles face each other' : 'leaves, so it is pulled back: unlike poles face each other'}.`}
    : {q: 'A bar magnet is dropped and falls straight through a fixed closed copper ring. The force of the ring on the magnet is', o: ['upward both before and after it passes through', 'upward before and downward after', 'downward before and upward after', 'zero, because copper is not magnetic'], e: 'Coming in, it is pushed back up. Going out, it is pulled back up. The induced current always opposes the relative motion, so the magnet falls with less than g.'};
});
skill('in.rod', 'induc', 'Rod sliding on rails', R => {
  const B = R.pick([0.2, 0.4, 0.5]), L = R.pick([0.5, 1]), v = R.pick([2, 4, 5, 10]), Rr = R.pick([0.5, 1, 2]), E = B * L * v, I = E / Rr, F = B * I * L, k = R.i(0, 2);
  const A = [['induced EMF', E, 'V', r`$\mathcal E=BLv=${B}\times${L}\times${v}=${tn(E)}$ V.`], ['current in the circuit', I, 'A', r`$\mathcal E=BLv=${tn(E)}$ V, so $I=\dfrac{${tn(E)}}{${Rr}}=${tn(I)}$ A.`], ['pull needed to keep the speed constant', F, 'N', r`$\mathcal E=${tn(E)}$ V, $I=${tn(I)}$ A. The magnetic force $BIL=${tn(F)}$ N resists the motion, so the pull must equal it.`]][k];
  return {q: `A ${L} m rod slides at ${v} m/s along smooth rails, at right angles to a ${B} T field. The circuit has a total resistance of ${Rr} Ω. The ${A[0]} is`, o: nums(R, A[1], [E, I, F, E * Rr, A[1] * 2].filter(x => nf(x) !== nf(A[1])), A[2]), e: A[3]};
});
skill('in.state', 'induc', 'Sliding rod: what is true', R => pickStatement(R, 'A metal rod on smooth horizontal rails, closed by a resistor and in a vertical magnetic field, is given a push and then let go.', [
  ['The rod slows down because the magnetic force opposes its motion.', 'This is Lenz’s law.'], ['Its kinetic energy turns into heat in the resistor.', 'Energy is conserved.'], ['The induced current gets smaller as the rod slows.', r`$I=BLv/R$.`], ['The size of its deceleration gets smaller as it slows.', r`$F=B^2L^2v/R$ falls with $v$.`]], [
  ['The rod moves on at constant speed because the rails are smooth.', 'The magnetic force still slows it.'], ['The rod slows down with constant deceleration.', r`The force $B^2L^2v/R$ falls as it slows.`], ['The magnetic force on the rod is along its motion.', 'It always opposes the motion.'], ['The current is constant while the rod moves.', 'It falls with the speed.']]), {hard: 1});
skill('in.q', 'induc', 'Charge that flows', R => {
  const B = R.pick([0.2, 0.4, 0.5]), S = R.pick([0.1, 0.2, 0.5]), Rr = R.pick([0.5, 1, 2]), q = B * S / Rr, k = R.f() < 0.5;
  return k ? {q: `A single wire frame of area ${S} m² and resistance ${Rr} Ω moves completely into a ${B} T field at right angles to it. The charge that flows is`, o: nums(R, q, [B * S, B * S * Rr, q * 2, q * 10].filter(x => nf(x) !== nf(q)), 'C'), e: r`$Q=\dfrac{\Delta\Phi}R=\dfrac{${B}\times${S}}{${Rr}}=${tn(q)}$ C. The speed does not matter.`}
    : {q: `A wire frame is pulled out of a magnetic field, first slowly and then again ${R.i(2, 4)} times as fast. Compared with the slow pull, the fast pull gives`, o: ['a larger current and the same total charge', 'a larger current and a larger total charge', 'the same current and the same total charge', 'the same current and a smaller total charge'], e: r`Faster change means a larger EMF and current. But $Q=\dfrac{\Delta\Phi}R$ depends only on the total change in flux.`};
}, {hard: 1});

// ---- gases ----
skill('gs.v', 'gas', 'Constant volume', R => {
  const [t1, t2, n] = R.pick([[27, 327, 2], [27, 177, 1.5], [-73, 127, 2], [27, 627, 3], [127, 327, 1.5], [-23, 227, 2], [27, 87, 1.2]]), p = R.pick([1, 2, 3]);
  return {q: `Gas in a rigid sealed bottle is heated from ${nf(t1)} °C to ${t2} °C. Its pressure starts at ${T(p + r`\times10^5`)} Pa. The final pressure is`, o: nums(R, p * n, [t1 > 0 ? +(p * t2 / t1).toFixed(1) : p * 3, p / n, p, p * n + 1].filter(x => x !== p * n), x => T(tn(+x.toPrecision(3)) + r`\times10^5`) + ' Pa'), e: r`Use kelvin: $${t1 + 273}$ K to $${t2 + 273}$ K, a factor of ${n}. At constant volume the pressure grows by the same factor: $${tn(p * n)}\times10^5$ Pa.`};
});
skill('gs.all', 'gas', 'pV/T with everything changing', R => {
  const p1 = R.pick([1, 2, 3]), V1 = R.pick([2, 3, 4, 6]), T1 = 300, p2 = R.pick([1, 2, 4]), T2 = R.pick([400, 450, 600]), V2 = p1 * V1 * T2 / (T1 * p2);
  return {q: r`A fixed amount of gas fills ${V1} L at $${p1}\times10^5$ Pa and ${T1} K. At $${p2}\times10^5$ Pa and ${T2} K it fills`, o: nums(R, V2, [p1 * V1 / p2, V1 * T2 / T1, p1 * V1 * T1 / (T2 * p2), V2 * 2].map(x => +x.toPrecision(3)), x => nf(+x.toPrecision(3)) + ' L'), e: r`$V_2=\dfrac{p_1V_1T_2}{T_1p_2}=\dfrac{${p1}\times${V1}\times${T2}}{${T1}\times${p2}}=${tn(+V2.toPrecision(3))}$ L.`};
});
skill('gs.pt', 'gas', 'p–T lines', R => {
  const n = R.i(2, 3), sw = R.f() < 0.5, [A, B] = sw ? ['b', 'a'] : ['a', 'b'], k = R.i(0, 2), s = n === 2 ? 0.7 : 0.5, x = 4.6 / (n * s), fig = plot({x: [0, 5], y: [0, 5], xl: 'T', yl: 'p', grid: false, curves: [{f: t => n * s * t, x: [0, x]}, {f: t => s * t, k: 2, x: [0, 4.8]}], marks: [[x, 4.6, A, 8, 4, 'nodot'], [4.5, 4.5 * s, B, 4, 20, 'nodot']], alt: `Two straight lines from the origin on a pressure–temperature graph, line ${A} steeper than line ${B}`}), one = R.pick(['a', 'b']);
  const lead = 'Lines a and b show the same amount of the same ideal gas (T in kelvin). ';
  if (k === 0) return {q: lead + 'The volumes satisfy', fig, o: [T(`V_${A}<V_${B}`), T(`V_${A}>V_${B}`), T('V_a=V_b'), 'they cannot be compared'], e: r`$\dfrac pT=\dfrac{nR}V$ is the slope. Line ${A} is steeper, so its volume is smaller: $V_${A}<V_${B}$.`};
  if (k === 1) return {q: lead + `At the same temperature the pressure on line ${A} is ${n} times the pressure on line ${B}. Then`, fig, o: [T(`V_${B}=${n}V_${A}`), T(`V_${A}=${n}V_${B}`), T('V_a=V_b'), T(`V_${B}=${n * n}V_${A}`)], e: r`At one temperature $pV$ is the same for both. ${n} times the pressure means $\frac1${n}$ of the volume, so $V_${B}=${n}V_${A}$.`};
  return {q: lead + `What happens along line ${one}?`, fig, o: ['The volume stays constant', 'The temperature stays constant', 'The pressure stays constant', 'The volume grows with the temperature'], e: r`A straight line through the origin means $p/T$ is constant, so $V$ is constant.`};
});
skill('gs.iso', 'gas', 'Constant temperature', R => {
  const p = R.pick([1, 2, 3]), V = R.pick([4, 6, 8, 12]), n = R.pick([2, 4]), k = R.f() < 0.4;
  if (k) return {q: r`For a fixed amount of gas, a graph of $p$ against $\dfrac1V$ is a straight line through the origin. During this change`, fig: plot({x: [0, 5], y: [0, 5], xl: '1/V', yl: 'p', grid: false, curves: [{f: x => 0.9 * x, x: [0, 4.6]}], alt: 'Straight line through the origin, pressure against one over volume'}), o: ['the temperature is constant', 'the volume is constant', 'the density is constant', 'the pressure is constant'], e: r`$p\propto\dfrac1V$ means $pV$ is constant, and that is constant temperature. The volume changes along the line, so the density changes too.`};
  return {q: r`Gas at $${p}\times10^5$ Pa fills ${V} L. It is squeezed slowly to ${V / n} L at constant temperature. Its pressure is now`, o: nums(R, p * n, [p / n, p, p * n * 2, p + n], x => T(tn(x) + r`\times10^5`) + ' Pa'), e: r`$pV$ is constant. The volume is $1/${n}$, so the pressure is ${n} times as large: $${p * n}\times10^5$ Pa.`};
});
skill('gs.mol', 'gas', 'Molecules, temperature, pressure', R => pickStatement(R, 'About an ideal gas in a sealed container:', [
  ['Its temperature measures the average kinetic energy of the molecules.', 'Hotter means faster on average.'], ['Its pressure comes from molecules hitting the walls.', 'Many tiny pushes add up.'], ['Its internal energy depends only on its temperature for a fixed amount of gas.', 'Ideal gas molecules have no potential energy between them.'], ['Heated at constant volume, its pressure rises.', r`$p/T$ is constant.`]], [
  ['When it is heated, every molecule moves faster.', 'Only the average speed rises.'], ['Its pressure comes from the weight of the molecules.', 'It comes from collisions with the walls.'], ['At constant volume, doubling the Celsius temperature doubles the pressure.', 'The rule needs kelvin.'], ['At constant temperature, squeezing it raises the average kinetic energy.', 'Same temperature, same average kinetic energy.']]));

// ---- thermodynamics ----
skill('td.first', 'thermo', 'First law with signs', R => {
  const Q = R.pick([200, 300, 500, 600]) * R.pick([1, 1, -1]), W = R.pick([100, 150, 250]) * R.pick([1, -1]), U = Q + W;
  return {q: `A gas ${Q > 0 ? 'takes in' : 'gives out'} ${Math.abs(Q)} J of heat while ${W > 0 ? 'the surroundings do' : 'it does'} ${Math.abs(W)} J of work ${W > 0 ? 'on it' : 'on the surroundings'}. Its internal energy changes by`, o: nums(R, U, [Q - W, -U, W - Q, Q], x => (x > 0 ? '+' : '') + nf(x) + ' J'), e: r`Heat ${Q > 0 ? 'in' : 'out'}: $Q=${Q}$ J. Work done ${W > 0 ? 'on' : 'by'} the gas: $W=${W}$ J. $\Delta U=Q+W=${U}$ J.`};
});
skill('td.case', 'thermo', 'Special processes', R => {
  const L = [['is squeezed quickly with no heat exchange', ['Its internal energy and temperature rise', 'Its internal energy falls and its temperature rises', 'Its temperature stays the same', 'It gives out heat and its temperature stays the same'], r`$Q=0$ and $W>0$, so $\Delta U>0$. A bicycle pump gets hot for this reason.`], ['expands slowly at constant temperature', ['It takes in heat equal to the work it does', 'It takes in no heat', 'Its internal energy falls', 'It gives out heat equal to the work it does'], r`Constant temperature means $\Delta U=0$. The gas does work, so it must take in the same amount of heat.`], ['is heated at constant volume', ['All the heat goes into internal energy', 'All the heat goes into work', 'Its internal energy stays the same', 'It does work on the surroundings'], r`No change in volume means $W=0$, so $\Delta U=Q$.`], ['pushes back a piston and expands quickly with no heat exchange', ['Its internal energy and temperature fall', 'Its temperature rises', 'Its temperature stays the same', 'It takes in heat from the surroundings'], r`$Q=0$ and the gas does work, so $\Delta U<0$.`],
    ['is squeezed slowly at constant temperature', ['It gives out heat equal to the work done on it', 'It takes in heat equal to the work done on it', 'Its internal energy rises', 'It exchanges no heat'], r`Constant temperature means $\Delta U=0$. The work done on the gas must leave again as heat.`], ['is cooled at constant volume', ['Its internal energy falls by the heat it gives out', 'It does work equal to the heat it gives out', 'Its internal energy stays the same', 'Its pressure rises'], r`No change in volume means $W=0$, so $\Delta U=Q<0$. The pressure falls with the temperature.`], ['is heated and expands at constant pressure', ['It takes in more heat than the work it does', 'It takes in heat equal to the work it does', 'Its internal energy falls', 'It takes in less heat than the work it does'], r`The volume grows at constant pressure, so the temperature rises and $\Delta U>0$. The heat pays for the work and for $\Delta U$.`]], x = R.pick(L);
  return {q: `An ideal gas ${x[0]}. Which is correct?`, o: x[1], e: x[2]};
});
skill('td.p', 'thermo', 'Work at constant pressure', R => {
  const p = R.pick([1, 2, 3]), a = R.i(1, 4), d = R.i(1, 4), W = p * d * 100, Q = W + R.pick([100, 200, 500]), k = R.f() < 0.5;
  return k ? {q: r`A gas expands from ${a} L to ${a + d} L at a constant $${p}\times10^5$ Pa. The work it does is`, o: nums(R, W, [W / 100, p * (a + d) * 100, W * 1000, W * 2], 'J'), e: r`1 L $=10^{-3}$ m³. $W=p\,\Delta V=${p}\times10^5\times${d}\times10^{-3}=${W}$ J.`}
    : {q: r`A gas takes in ${Q} J of heat and expands by ${d} L at a constant $${p}\times10^5$ Pa. Its internal energy increases by`, o: nums(R, Q - W, [Q + W, W, Q, Q - W + 50], 'J'), e: r`Work done by the gas: $${p}\times10^5\times${d}\times10^{-3}=${W}$ J. $\Delta U=${Q}-${W}=${Q - W}$ J.`};
});

// ---- optics ----
skill('op.refl', 'optics', 'Reflection angles', R => {
  const a = R.pick([15, 20, 25, 30, 35, 40]), k = R.i(0, 2);
  if (k === 0) return {q: `A ray hits a plane mirror. The angle between the incident ray and the <b>mirror surface</b> is ${a}°. The angle of reflection is`, o: nums(R, 90 - a, [a, 2 * a, 180 - 2 * a, 90 + a].filter(x => x !== 90 - a), x => nf(x) + '°'), e: `Angles are measured from the normal: 90° − ${a}° = ${90 - a}°. The angle of reflection equals it.`};
  if (k === 1) return {q: `Light goes from air to glass at an angle of incidence of ${a}°. Part of it is reflected. The angle of reflection is`, o: [`${a}°`, `less than ${a}°`, `more than ${a}°`, `${90 - a}°`], e: 'Reflection always gives equal angles, whatever the second material. Only the refraction angle depends on the glass.'};
  return {q: `A mirror is turned by ${a / 5}° while the incident ray stays fixed. The reflected ray turns by`, o: [`${2 * a / 5}°`, `${a / 5}°`, `${a / 10}°`, `${90 - a / 5}°`], e: `The normal turns by ${a / 5}°, so both the angle of incidence and the angle of reflection change by ${a / 5}°. Together: ${2 * a / 5}°.`};
});
skill('op.snell', 'optics', 'Snell’s law', R => {
  const [i, rr, n, v] = R.pick([[60, 30, r`\sqrt{3}`, r`\frac{\sqrt{3}}{3}c`], [45, 30, r`\sqrt{2}`, r`\frac{\sqrt{2}}{2}c`], [60, 45, r`\frac{\sqrt{6}}{2}`, r`\frac{\sqrt{6}}{3}c`]]), k = R.f() < 0.6;
  return k ? {q: `Light passes from air into a transparent material. The angle of incidence is ${i}° and the angle of refraction is ${rr}°. The refractive index is`, o: [T(n), ...[r`\sqrt{3}`, r`\sqrt{2}`, r`\frac{\sqrt{6}}{2}`, r`\frac{\sqrt{3}}{3}`, r`\frac{\sqrt{2}}{2}`].filter(x => x !== n).map(T).slice(0, 3)], e: r`$n=\dfrac{\sin i}{\sin r}=\dfrac{\sin${i}^\circ}{\sin${rr}^\circ}=${n}$.`}
    : {q: r`Light passes from air into a material at ${i}° and refracts at ${rr}°. With $c$ the speed of light in a vacuum, its speed in the material is`, o: [T(v), T(n + 'c'), T('c'), ...[r`\frac{\sqrt{2}}{2}c`, r`\frac{\sqrt{3}}{3}c`, r`\frac{1}{2}c`].filter(x => x !== v).map(T)], e: r`$n=\dfrac{\sin${i}^\circ}{\sin${rr}^\circ}=${n}$ and $v=\dfrac cn=${v}$. Light is always slower in a material.`};
});
skill('op.between', 'optics', 'Angles between the rays', R => {
  const k = R.i(0, 2), F = (a, b) => T(r`\frac{${a}}{${b}}`);
  if (k === 0) { const s = R.pick([40, 50, 60, 70, 80, 100, 110, 120, 130]), i = s / 2; return {q: `The incident ray and the reflected ray make an angle of ${s}° with each other. The angle of incidence is`, o: [`${i}°`, `${s}°`, `${90 - i}°`, `${180 - s}°`, '45°'], e: `The normal halves the angle between them: ${s}°/2 = ${i}°.`}; }
  if (k === 1) { const [s, n] = R.pick([[90, r`\sqrt{2}`], [120, r`\sqrt{3}`]]), i = s / 2; return {q: `Light in air strikes glass. The incident and reflected rays make ${s}° with each other, and the angle of refraction is 30°. The refractive index of the glass is`, o: [T(n), T(s === 90 ? r`\sqrt{3}` : r`\sqrt{2}`), T('2'), T(r`\frac{\sqrt{6}}{2}`)], e: r`The normal halves the ${s}°, so $i=${i}^\circ$. $n=\dfrac{\sin${i}^\circ}{\sin30^\circ}=${n}$.`}; }
  if (R.f() < 0.5) return {q: 'Light in air strikes water at 53° (sin 53° = 0.8, sin 37° = 0.6). The reflected and refracted rays are at right angles to each other. The refractive index is', o: [F(4, 3), F(3, 4), F(5, 4), F(5, 3)], e: r`The reflected ray makes 53° with the normal. $53^\circ+90^\circ+r=180^\circ$, so $r=37^\circ$ and $n=\dfrac{0.8}{0.6}=\dfrac43$.`};
  return {q: 'Light in air strikes glass at 60°. The reflected and refracted rays are at right angles to each other. The refractive index is', o: [T(r`\sqrt{3}`), T(r`\sqrt{2}`), T(r`\frac{\sqrt{3}}{2}`), T('2')], e: r`The reflected ray makes 60° with the normal. $60^\circ+90^\circ+r=180^\circ$, so $r=30^\circ$ and $n=\dfrac{\sin60^\circ}{\sin30^\circ}=\sqrt3$.`};
});
skill('op.crit', 'optics', 'Critical angle', R => {
  const L = [[r`\sqrt{2}`, 45], ['2', 30], [r`\frac{2\sqrt{3}}{3}`, 60]], x = R.pick(L), k = R.i(0, 2);
  if (k === 2) { const [a, b] = R.pick([[3, 2], [4, 3], [5, 3], [5, 4], [5, 2]]); return {q: `A clear material has refractive index ${T(r`\frac{${a}}{${b}}`)}. The sine of its critical angle in air is`, o: [fr(b, a), fr(a, b), fr(a - b, a), fr(b, a + b)].map(T), e: r`$\sin C=\dfrac1n=\dfrac{${b}}{${a}}$. A sine can never be above 1, so the fraction must be this way up.`}; }
  return k ? {q: `A glass has refractive index ${T(x[0])}. The critical angle for light going from it into air is`, o: [`${x[1]}°`, ...[30, 45, 60, 90].filter(y => y !== x[1]).map(y => y + '°')], e: r`$\sin C=\dfrac1n=1\div ${x[0]}=${{45: r`\frac{\sqrt2}2`, 30: r`\frac12`, 60: r`\frac{\sqrt3}2`}[x[1]]}$, so $C=${x[1]}^\circ$.`}
    : {q: `The critical angle of a material in air is ${x[1]}°. Its refractive index is`, o: [T(x[0]), ...[r`\sqrt{2}`, '2', r`\sqrt{3}`, r`\frac{1}{2}`].filter(y => y !== x[0]).map(T)], e: r`$n=\dfrac1{\sin C}=\dfrac1{\sin${x[1]}^\circ}=${x[0]}$.`};
});
skill('op.state', 'optics', 'Refraction and total reflection', R => pickStatement(R, 'About light at the boundary between air and glass:', [
  ['Total internal reflection can happen only when light goes from glass toward air.', 'It needs to go from the denser to the rarer side.'], ['Entering glass, light slows down but keeps its frequency.', 'Its wavelength gets shorter.'], ['A ray along the normal enters the glass without bending.', r`$i=0$ gives $r=0$.`], ['Going from air into glass, the ray bends toward the normal.', 'It slows down.']], [
  ['Total internal reflection can happen when light goes from air into glass.', 'Only from glass to air.'], ['Entering glass, light changes its frequency.', 'Frequency is set by the source.'], ['A glass with a larger refractive index has a larger critical angle.', r`$\sin C=1/n$, so it is smaller.`], ['Light travels faster in glass than in air.', r`$v=c/n$ with $n>1$.`]]));

// ---- interference ----
skill('if.space', 'interf', 'Fringe spacing', R => {
  const d = R.pick([0.2, 0.5, 1]), L = R.pick([1, 2]), w = R.pick([400, 500, 600]), x = L / (d * 1e-3) * w * 1e-9 * 1e3;
  return {q: `In a double-slit experiment the slits are ${d} mm apart, the screen is ${L} m away and the light has wavelength ${w} nm. Neighbouring bright stripes are apart by`, o: nums(R, x, [x * 10, x / 10, x / 2, x * 2], 'mm'), e: r`$\Delta x=\dfrac Ld\lambda=\dfrac{${L}}{${sci(d * 1e-3)}}\times${sci(w * 1e-9)}=${sci(x * 1e-3)}$ m $=${tn(x)}$ mm.`};
});
skill('if.change', 'interf', 'Changing the stripe spacing', R => {
  const w = [['Use red light instead of blue', r`Red has the longer $\lambda$.`], ['Move the screen further away', r`$L$ is larger.`], ['Bring the two slits closer together', r`$d$ is smaller.`]], n = [['Use blue light instead of red', r`Blue has the shorter $\lambda$.`], ['Move the screen closer', r`$L$ is smaller.`], ['Move the two slits further apart', r`$d$ is larger.`]], bright = ['Use brighter light of the same colour'], wide = R.f() < 0.5, a = R.pick(wide ? w : n);
  return {q: `In a double-slit experiment, which change puts the stripes <b>${wide ? 'further apart' : 'closer together'}</b>?`, o: [a[0], ...R.sample([...(wide ? n : w), bright], 3).map(x => x[0])], e: r`$\Delta x=\dfrac Ld\lambda$. ${a[1]} So the spacing gets ${wide ? 'larger' : 'smaller'}. Brightness does not change the spacing.`};
});
skill('if.path', 'interf', 'Bright or dark', R => {
  const w = R.pick([400, 500, 600]), n = R.i(1, 4), b = R.f() < 0.5, s = b ? n * w : (n + 0.5) * w;
  return {q: `Light of wavelength ${w} nm from two slits in step reaches a point with a path difference of ${s} nm. The point is`, o: [b ? 'bright, because the difference is a whole number of wavelengths' : 'dark, because the difference is an odd number of half wavelengths', b ? 'dark, because the difference is a whole number of wavelengths' : 'bright, because the difference is an odd number of half wavelengths', 'always half as bright as the centre', 'bright only if the slits are wide'], e: r`$${s}/${w}=${tn(s / w)}$. ${b ? 'Whole number: crest meets crest, bright.' : 'Whole number and a half: crest meets trough, dark.'}`};
});
skill('if.state', 'interf', 'Interference and diffraction', R => pickStatement(R, 'About interference and diffraction of light:', [
  ['A single slit gives a wide bright centre with narrower stripes beside it.', 'That is the diffraction pattern.'], ['Diffraction is clearest when the slit is about as wide as the wavelength.', 'Or narrower.'], ['Two separate lamps do not give a steady interference pattern.', 'They are not coherent.'], ['Polarisation shows that light is a transverse wave.', 'Longitudinal waves cannot be polarised.']], [
  ['A single slit gives evenly spaced stripes of equal width.', 'That is the double-slit pattern.'], ['Diffraction happens only with sound, not with light.', 'All waves diffract.'], ['In a double-slit pattern the centre is dark.', 'The path difference there is 0, so it is bright.'], ['Sound in air can be polarised.', 'It is a longitudinal wave.']]));

// ---- photoelectric effect ----
skill('ph.ek', 'photo', 'Photoelectric equation', R => {
  const W = R.pick([1.9, 2.1, 2.3, 2.5, 3.2, 4.5]), E = +(W + R.pick([0.8, 1.2, 1.5, 2.3])).toFixed(1), k = R.f() < 0.5, d = +(E - W).toFixed(1);
  return {q: `Photons of ${E} eV fall on a metal with work function ${W} eV. The ${k ? 'largest kinetic energy of the electrons' : 'stopping voltage'} is`, o: nums(R, d, [E, W, E + W, E / 2].filter(x => x !== d), k ? 'eV' : 'V'), e: r`$E_k=h\nu-W_0=${E}-${W}=${d}$ eV.` + (k ? '' : ` An electron with ${d} eV is stopped by ${d} V.`)};
});
skill('ph.state', 'photo', 'Photoelectric effect: what is true', R => pickStatement(R, 'About the photoelectric effect:', [
  ['Below the threshold frequency no electrons leave, however bright the light.', 'One photon has too little energy.'], ['A higher frequency gives electrons a larger maximum kinetic energy.', r`$E_k=h\nu-W_0$.`], ['With the same frequency, brighter light frees more electrons per second.', 'More photons arrive.'], ['The work function depends on the metal, not on the light.', 'It is the energy needed to leave that metal.']], [
  ['Brighter light of the same colour gives electrons more kinetic energy.', 'It gives more electrons, not faster ones.'], ['Any light frees electrons if it shines long enough.', 'Energy is not saved up from many photons.'], ['The threshold frequency depends on the brightness of the light.', 'It depends only on the metal.'], ['Light of longer wavelength has more energetic photons.', r`$E=hc/\lambda$, so less energetic.`]]));
skill('ph.graph', 'photo', 'Eₖ–ν graph', R => {
  const k = R.i(0, 5), fig = plot({x: [0, 6], y: [-2.4, 3], xl: 'ν', yl: 'Eₖ', grid: false, curves: [{f: x => x - 2, x: [2, 5]}, {f: x => x - 2, x: [0, 2], k: 2, dash: 1}], marks: [[2, 0, 'a', -4, 18], [0, -2, '−b', 8, 4]], alt: 'Straight line crossing the frequency axis at a and, extended, the energy axis at minus b'});
  const all = ['the Planck constant ' + T('h'), 'the threshold frequency', 'the work function', 'the stopping voltage'], move = ['moves to the right with the same slope', 'moves to the left with the same slope', 'gets steeper', 'does not change'];
  const A = [['the slope of the line is', all[0], all, r`$E_k=h\nu-W_0$ is a line with slope $h$, the same for every metal.`], ['the value a is', all[1], all, 'At a the electrons just manage to leave, with zero kinetic energy.'], ['the value b is', all[2], all, r`The line meets the $E_k$ axis at $-W_0$.`],
    ['the Planck constant can be found as', T(r`\frac{b}{a}`), [T(r`\frac{b}{a}`), T(r`\frac{a}{b}`), T('ab'), T('a+b')], r`$h$ is the slope. The line rises by $b$ while the frequency grows by $a$, so $h=\dfrac ba$.`],
    ['the metal is replaced by one with a larger work function. The line', move[0], move, r`The threshold $\nu_0=\dfrac{W_0}h$ gets larger, so a moves right. The slope is $h$ for every metal.`], ['brighter light of the same frequencies is used. The line', move[3], move, r`$E_k=h\nu-W_0$ depends on frequency and metal only. Brighter light frees more electrons, not faster ones.`]][k];
  return {q: `The graph shows the maximum kinetic energy of photoelectrons against the frequency of the light. ${k < 4 ? 'In the graph,' : 'Now'} ${A[0]}`, fig, o: [A[1], ...A[2].filter(x => x !== A[1])], e: A[3]};
});
skill('ph.ratio', 'photo', 'Photon energy and wavelength', R => {
  const n = R.i(2, 5), k = R.i(0, 4);
  if (k < 2) return {q: `Light A has ${n} times the wavelength of light B. The ratio of their photon energies E<sub>A</sub>:E<sub>B</sub> is`, o: [`1:${n}`, `${n}:1`, `1:${n * n}`, '1:1'], e: r`$E=\dfrac{hc}\lambda$: ${n} times the wavelength means $1/${n}$ of the energy.`};
  if (k < 4) return {q: `Light A has ${n} times the frequency of light B. The ratio of their photon energies E<sub>A</sub>:E<sub>B</sub> is`, o: [`${n}:1`, `1:${n}`, `${n * n}:1`, '1:1'], e: r`$E=h\nu$: energy grows in step with frequency, so ${n} times the frequency means ${n} times the energy.`};
  const most = R.f() < 0.5;
  return {q: `Which kind of light has photons with the <b>${most ? 'most' : 'least'}</b> energy?`, o: most ? ['Violet', 'Red', 'Yellow', 'Green'] : ['Red', 'Violet', 'Yellow', 'Green'], e: r`$E=h\nu$. Violet has the highest visible frequency and the shortest wavelength. Red has the lowest frequency and the longest wavelength.`};
});

// ---- atoms ----
skill('at.level', 'atom', 'Hydrogen energy levels', R => {
  const E = {1: -13.6, 2: -3.4, 3: -1.51, 4: -0.85}, [m, n] = R.pick([[2, 1], [3, 1], [3, 2], [4, 2], [4, 1]]), d = +(E[m] - E[n]).toFixed(2);
  return {q: `Hydrogen has levels E₁ = −13.6 eV, E₂ = −3.4 eV, E₃ = −1.51 eV and E₄ = −0.85 eV. An atom drops from level ${m} to level ${n}. The photon has energy`, o: nums(R, d, [-E[m], -E[n], +(-E[m] - E[n]).toFixed(2), +(d / 2).toFixed(2)], x => nf(+x.toFixed(2)) + ' eV'), e: r`$h\nu=E_${m}-E_${n}=${E[m]}-(${E[n]})=${d}$ eV.`};
});
skill('at.lines', 'atom', 'Number of spectral lines', R => {
  const n = R.i(3, 6), N = n * (n - 1) / 2;
  if (R.f() < 0.4) return {q: `A large number of hydrogen atoms are all in the same excited level. As they return to the ground state they give ${N} different spectral lines. The level is`, o: [n, n - 1, n + 1, N].map(x => 'n = ' + x), e: r`Every pair of levels gives a line, so $\dfrac{n(n-1)}2=${N}$ and $n(n-1)=${2 * N}=${n}\times${n - 1}$. So $n=${n}$.`};
  return {q: `A large number of hydrogen atoms are all in level n = ${n}. As they return to the ground state, how many different spectral lines can they give?`, o: nums(R, N, [n - 1, n, n * (n - 1), N + n], ''), e: r`Every pair of levels gives a line: $\dfrac{${n}\times${n - 1}}2=${N}$. A single atom could give at most ${n - 1}.`};
});
skill('at.decay', 'atom', 'Alpha and beta decay', R => {
  const k = R.f() < 0.5;
  if (k) { const [A, Z, s, B, Y, t, a, b] = R.pick([[232, 90, 'Th', 208, 82, 'Pb', 6, 4], [238, 92, 'U', 206, 82, 'Pb', 8, 6], [238, 92, 'U', 226, 88, 'Ra', 3, 2], [235, 92, 'U', 207, 82, 'Pb', 7, 4]]);
    return {q: r`$^{${A}}_{${Z}}\text{${s}}$ turns into $^{${B}}_{${Y}}\text{${t}}$. How many α and β⁻ decays does this take?`, o: [[a, b], [b, a], [a, b + 2], [a + 1, b], [a, Z - Y]].map(x => `${x[0]} α and ${x[1]} β⁻`), e: r`Mass number: $(${A}-${B})/4=${a}$ alphas. They lower the charge by ${2 * a}, to ${Z - 2 * a}. The end product has ${Y}, so ${b} betas raise it again.`}; }
  const al = R.f() < 0.5, A = R.i(210, 238), Z = R.i(83, 92);
  return {q: `A nucleus with mass number ${A} and atomic number ${Z} gives out ${al ? 'an α particle' : 'a β⁻ particle'}. The new nucleus has mass number and atomic number`, o: (al ? [[A - 4, Z - 2], [A - 2, Z - 4], [A - 4, Z], [A, Z - 2]] : [[A, Z + 1], [A, Z - 1], [A - 1, Z], [A + 1, Z + 1]]).map(x => `${x[0]} and ${x[1]}`), e: al ? 'An α particle is a helium nucleus: it carries off 4 nucleons, 2 of them protons.' : 'In β⁻ decay a neutron becomes a proton. The mass number stays, the atomic number goes up by 1.'};
});
skill('at.half', 'atom', 'Half-life', R => {
  const T0 = R.pick([2, 5, 8, 10]), n = R.i(2, 4), m = R.pick([16, 32, 80]), k = R.i(0, 2);
  if (k === 0) return {q: `A radioactive sample has a half-life of ${T0} days. After ${n * T0} days, the fraction that has <b>not</b> decayed is`, o: [T(r`\frac{1}{${2 ** n}}`), T(r`\frac{1}{${n}}`), T(r`\frac{1}{${2 * n + 1}}`), T(r`\frac{${2 ** n - 1}}{${2 ** n}}`), T(r`\frac{1}{${2 ** (n + 1)}}`)], e: r`${n * T0} days is ${n} half-lives: $\left(\tfrac12\right)^{${n}}=\tfrac1{${2 ** n}}$.`};
  if (k === 1) return {q: `Of ${m} g of a radioactive substance, ${m / 2 ** n} g is left after ${n * T0} days. Its half-life is`, o: nums(R, T0, [T0 * n, T0 * 2, T0 / 2, T0 + 1], 'days'), e: r`$${m}\to${m / 2 ** n}$ g is ${n} halvings. $${n * T0}/${n}=${T0}$ days.`};
  return {q: 'The half-life of a radioactive substance', o: ['does not depend on temperature, pressure or chemical state', 'gets shorter when the substance is heated', 'gets shorter when less of it is left', 'changes when it forms a compound'], e: 'Decay happens in the nucleus, and ordinary conditions do not reach it.'};
});
skill('at.state', 'atom', 'Nuclear physics: what is true', R => pickStatement(R, 'About atoms and nuclei:', [
  ['Rutherford’s α scattering showed that an atom has a small, heavy nucleus.', 'Most particles went straight through and a few bounced back.'], ['γ rays pass through matter better than α and β rays.', 'α is stopped by paper.'], ['β⁻ particles come from the nucleus, when a neutron becomes a proton.', 'They are not electrons from the shells.'], ['Fission and fusion both release energy because some mass is lost.', r`$\Delta E=\Delta mc^2$.`]], [
  ['After two half-lives all the nuclei have decayed.', 'A quarter is left.'], ['α rays pass through matter better than γ rays.', 'It is the other way round.'], ['Nuclear fusion splits a heavy nucleus into lighter ones.', 'That is fission.'], ['A hydrogen atom can give out light of any energy.', 'Only the differences between its levels.']]));

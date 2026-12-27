'use strict';
// Physics lessons. Same shape as math-lessons.js. g = 10 m/s² everywhere, as in the official samples.
topic('units', 'physics', 'Quantities, vectors and units', {
  intro: 'The first two questions of almost every paper. Fast marks if the lists are in your head.',
  lesson: [
    ['Scalar or vector', r`A <b>vector</b> has size and direction: displacement, velocity, acceleration, force, momentum, impulse, electric field, magnetic flux density. A <b>scalar</b> has size only: distance, speed, time, mass, energy, work, power, potential, current, voltage, magnetic flux. Current has a direction in a wire, but it does not add like a vector, so it is a scalar.`],
    ['Base units', r`The SI base units you need are the metre, kilogram, second, ampere, kelvin and mole (plus the candela). Everything else is built from them. The newton is $\text{kg·m/s}^2$, the joule is $\text{N·m}$ and the watt is $\text{J/s}=\text{kg·m}^2/\text{s}^3$.`],
    ['Magnetic units', r`Two are easy to swap: flux density $B$ is in tesla (T), and flux $\Phi=BS$ is in weber (Wb). So $1\text{ T}=1\text{ Wb/m}^2$.`]],
  rules: ['Work, energy and power are scalars even though force is a vector.', 'Newton, joule, watt, volt and ohm are derived units, not base units.', 'Convert before you calculate: cm to m, mA to A, g to kg.', 'Check a formula by checking its units.'],
  ex: {q: 'Write the watt in SI base units.', s: [r`$P=\dfrac Wt$, so $1\text{ W}=1\text{ J/s}$.`, r`$1\text{ J}=1\text{ N·m}=1\text{ kg·m}^2/\text{s}^2$.`, r`$1\text{ W}=1\text{ kg·m}^2/\text{s}^3$.`]},
  traps: ['Calling current a vector.', 'Listing the newton as a base unit.', 'Mixing tesla and weber.'],
  f: [['Newton', r`1\text{ N}=1\text{ kg·m/s}^2`, ''], ['Joule', r`1\text{ J}=1\text{ N·m}`, ''], ['Watt', r`1\text{ W}=1\text{ J/s}`, ''], ['Tesla', r`1\text{ T}=1\text{ Wb/m}^2=1\text{ N/(A·m)}`, '']],
  v: [['Tba-Zj0BkSw', 'CSCA Physics: syllabus, chapters and preparation guide', EDGE, 10], ['rcDXQ-5H8mk', 'Scalars and vectors', OCT, 11], ['8rZRYPoerPw', 'SI base units and derived units', OCT, 28]]
});
topic('kin', 'physics', 'Motion in a straight line', {
  intro: 'Displacement, acceleration and motion graphs. Several questions in every paper.',
  lesson: [
    ['Distance and displacement', r`<b>Distance</b> is the length of the path. <b>Displacement</b> is the straight arrow from start to finish. After half a circle of radius $R$, the distance is $\pi R$ and the displacement is $2R$. Average velocity uses displacement, average speed uses distance.`],
    ['Constant acceleration', r`Four equations, each leaving out one quantity. Write down what you know, then pick the equation without the quantity you neither know nor want. No time given? Use $v^2-v_0^2=2as$. From rest, the distances in the 1st, 2nd and 3rd seconds are in the ratio $1:3:5$.`],
    ['Graphs', r`On an $x$–$t$ graph the slope is the velocity. On a $v$–$t$ graph the slope is the acceleration and the area is the displacement. Area below the axis counts as negative displacement but positive distance.`],
    ['Braking', r`Stopping distance has two parts: reaction distance $v\,t_r$ at constant speed, then braking distance $\dfrac{v^2}{2a}$. This was the last question in January 2026.`]],
  fig: () => plot({x: [0, 8], y: [0, 6], xl: 't / s', yl: 'v / (m/s)', tx: [2, 4, 6, 8], ty: [2, 4], curves: [{pts: [[0, 0], [2, 4], [6, 4], [8, 0], [0, 0]], k: 2, fill: 1}, {pts: [[0, 0], [2, 4], [6, 4], [8, 0]]}], marks: [[4, 2, 'area = displacement', -56, 0, 'nodot'], [1.5, 3, 'slope = a', 10, 4, 'nodot']], alt: 'Velocity–time graph: slope is acceleration, area is displacement'}),
  rules: ['Displacement is never longer than distance.', 'Negative acceleration does not always mean slowing down. Compare its sign with the velocity.', 'Before using t in a braking question, check when the car stops.', '72 km/h = 20 m/s: divide by 3.6.'],
  ex: {q: r`An aircraft starts from rest and reaches 80 m/s in 1600 m. Find its acceleration.`, s: ['Known: start speed 0, final speed, distance. No time, so use the equation without t.', r`$a=\dfrac{v^2-v_0^2}{2s}=\dfrac{6400}{3200}$.`, r`$a=2\text{ m/s}^2$.`]},
  traps: ['Reading an x–t graph as if it were v–t.', 'Using a braking time longer than the time needed to stop.', 'Forgetting to convert km/h.'],
  f: [['Velocity', r`v=v_0+at`, ''], ['Displacement', r`s=v_0t+\tfrac12at^2`, ''], ['Without time', r`v^2-v_0^2=2as`, ''], ['Average velocity', r`\bar v=\frac st=\frac{v_0+v}2`, 'second form: constant acceleration only'], ['Equal time steps', r`\Delta s=aT^2`, ''], ['Stopping distance', r`s=vt_r+\frac{v^2}{2a}`, r`$t_r$: reaction time`]],
  v: [['AKFw9hnGVEQ', 'CSCA Physics chapter 2: Motion', EDGE, 30], ['dHjWVlfNraM', 'Kinematics in one dimension', OCT, 32], ['ulXdXTkIkAM', 'Kinematics formulas', OCT, 17]]
});
topic('fall', 'physics', 'Free fall and projectiles', {
  intro: 'Free fall is in all six physics papers on record.',
  lesson: [
    ['Free fall', r`Only gravity acts, so $a=g$ for every mass. From rest: $v=gt$, $h=\tfrac12gt^2$ and $v=\sqrt{2gh}$. If the question asks for the height <b>above the ground</b>, subtract the distance fallen from the starting height.`],
    ['Thrown straight up', r`The way up mirrors the way down. Maximum height $\dfrac{v_0^2}{2g}$, time to the top $\dfrac{v_0}g$, and it returns to your hand at the same speed. At the top the velocity is zero but the acceleration is still $g$.`],
    ['Horizontal throw', r`Split the motion. Sideways: constant speed, $x=v_0t$. Down: free fall, $h=\tfrac12gt^2$. The time depends <b>only on the height</b>, not on how fast it was thrown. Landing speed: $\sqrt{v_0^2+(gt)^2}$.`]],
  fig: () => plot({x: [0, 5], y: [-5.5, 0.5], h: 230, grid: false, xl: 'x', yl: '', curves: [{f: x => -0.25 * x * x}, {pts: [[3, -2.25], [4.4, -2.25]], k: 2}, {pts: [[3, -2.25], [3, -4.3]], k: 2}], marks: [[0, 0, 'v₀', 24, -8], [3, -2.25, ''], [4.4, -2.25, 'vₓ = v₀', -20, -8, 'nodot'], [3, -4.3, 'v<tspan dy="3" font-size="9">y</tspan><tspan dy="-3"> = gt</tspan>', -46, 4, 'nodot']], alt: 'Path of a horizontal throw with its two velocity components'}),
  rules: ['Mass makes no difference in free fall.', 'Dropped and thrown horizontally from the same height: they land together.', 'Acceleration in flight is always g, downward.', 'In 1, 2, 3 s from rest a body falls 5, 20, 45 m.'],
  ex: {q: 'A ball is thrown horizontally at 20 m/s from a height of 20 m. Find its landing speed.', s: [r`$t=\sqrt{2h/g}=2\text{ s}$.`, r`$v_y=gt=20\text{ m/s}$.`, r`$v=\sqrt{20^2+20^2}=20\sqrt2\text{ m/s}$.`]},
  traps: ['Giving the distance fallen instead of the height left.', 'Adding vₓ and v_y directly.', 'Saying the acceleration at the top is zero.'],
  f: [['Fall from rest', r`v=gt,\quad h=\tfrac12gt^2,\quad v=\sqrt{2gh}`, ''], ['Greatest height', r`H=\frac{v_0^2}{2g}`, ''], ['Horizontal throw', r`x=v_0t,\quad t=\sqrt{\frac{2h}g}`, ''], ['Landing speed', r`v=\sqrt{v_0^2+2gh}`, '']],
  v: [['AKFw9hnGVEQ', 'CSCA Physics chapter 2: Motion', EDGE, 30], ['BVgemK1Y2wA', 'Free fall problems', OCT, 24], ['8NLzuURxFwY', 'Introduction to projectile motion', OCT, 28]]
});
topic('force', 'physics', 'Forces and balance', {
  intro: 'Springs, friction and adding forces. The resultant range question has never been missing.',
  lesson: [
    ['Adding forces', r`Two forces $F_1,F_2$ give a resultant between $|F_1-F_2|$ and $F_1+F_2$. At right angles it is $\sqrt{F_1^2+F_2^2}$. Three forces can balance only if they can form a triangle: the biggest is no larger than the sum of the other two.`],
    ['Springs', r`$F=k\,\Delta x$, where $\Delta x$ is the <b>change</b> in length, not the length. A spring scale pulled with 5 N at each end reads 5 N.`],
    ['Friction', r`<b>Static</b> friction is not fixed. It matches the push until the maximum $f_{max}$. <b>Kinetic</b> friction is $f=\mu N$ and does not depend on speed or contact area. Grip a bottle harder and the friction on it stays equal to its weight.`],
    ['Slopes', r`Split the weight: $mg\sin\theta$ down the slope, $mg\cos\theta$ into the slope. So $N=mg\cos\theta$, and a body at rest has friction $mg\sin\theta$.`]],
  fig: () => svg(300, 190, '<path class="c1" d="M30 165H270L270 45z"/><g transform="translate(160 100) rotate(-26.6)"><rect x="-22" y="-30" width="44" height="30" class="box"/></g>' + arrow(153, 87, 153, 158, 'mg', 6, 0) + arrow(153, 87, 126, 33, 'N', -16, 2) + arrow(153, 87, 200, 63, 'f', 6, -2) + '<text x="66" y="160">θ</text>', 'Block on a slope with weight, normal force and friction'),
  rules: ['Static friction = what is needed, up to its maximum.', 'N is not always mg. Check for slopes and angled pulls.', 'At rest or constant velocity: forces add to zero.', 'Action and reaction act on different bodies.'],
  ex: {q: 'A 6 kg block on a table (μ = 0.2) is pushed with 10 N and stays at rest. Find the friction.', s: [r`Largest kinetic friction would be $\mu mg=12\text{ N}$, more than the push.`, 'It stays at rest, so the forces balance.', r`$f=10\text{ N}$, not $12\text{ N}$.`]},
  traps: ['Always using μN, even when nothing moves.', 'Using the full spring length in Hooke’s law.', 'Taking N = mg on a slope.'],
  f: [['Hooke', r`F=k\,\Delta x`, ''], ['Kinetic friction', r`f=\mu N`, ''], ['Static friction', r`0\le f\le f_{max}`, ''], ['Resultant range', r`|F_1-F_2|\le F\le F_1+F_2`, ''], ['On a slope', r`F_\parallel=mg\sin\theta,\quad N=mg\cos\theta`, '']],
  v: [['vghpcnqiNns', 'CSCA Physics chapter 1: Force', EDGE, 32], ['RIBeeW1DSZg', 'Static and kinetic friction', OCT, 25], ['OmMIOZtM1ks', 'Hooke’s law and elastic energy', OCT, 30]]
});
topic('newton', 'physics', 'Newton’s laws', {
  intro: 'F = ma appears every time, alone or inside a longer problem.',
  lesson: [
    ['The three laws', r`<b>First:</b> no net force, no change in velocity. Inertia depends only on mass. A seat belt does not reduce it. <b>Second:</b> $F_{net}=ma$, with $a$ in the direction of the net force. <b>Third:</b> forces come in pairs, equal and opposite, on two different bodies.`],
    ['A method that works', r`Choose a body. Draw every force on it. Pick the direction of motion as positive. Write $F_{net}=ma$ in that direction and balance the forces across it.`],
    ['Lifts', r`Accelerating upward: $N=m(g+a)$, you feel heavier. Accelerating downward: $N=m(g-a)$. The direction of <b>acceleration</b> matters, not the direction of travel.`],
    ['Connected bodies', r`First treat everything as one body to find $a$, then isolate one part to find the force between them. For two hanging masses over a pulley, $a=\dfrac{(M-m)g}{M+m}$. The train questions in March and December 2026 work the same way.`]],
  fig: () => svg(260, 200, '<circle cx="130" cy="40" r="24" class="c3"/><path class="c1" d="M106 40V130M154 40V95"/><rect x="92" y="130" width="28" height="28" class="box"/><rect x="138" y="95" width="32" height="32" class="box"/>' + arrow(154, 127, 154, 172, 'Mg', 6, 0) + arrow(106, 158, 106, 190, 'mg', -30, 0) + arrow(190, 100, 190, 135, 'a', 6, 0) + arrow(70, 160, 70, 125, 'a', -14, 6) + '<text x="99" y="149">m</text><text x="147" y="116">M</text>', 'Two masses over a pulley'),
  rules: ['Same acceleration for connected bodies.', 'Tension in a light rope is the same everywhere.', 'Never put an action–reaction pair on one body.', 'Smooth means no friction.'],
  ex: {q: r`A 2 kg block (μ = 0.2) is pulled with 10 N. Find $a$.`, s: [r`$f=0.2\times2\times10=4\text{ N}$.`, r`$F_{net}=10-4=6\text{ N}$.`, r`$a=6/2=3\text{ m/s}^2$.`]},
  traps: ['Using the pull instead of the net force.', 'Thinking a lift moving up always makes you heavier.', 'Setting tension equal to the hanging weight while it accelerates.'],
  f: [['Second law', r`F_{net}=ma`, ''], ['Lift', r`N=m(g\pm a)`, '+ when accelerating up'], ['Smooth slope', r`a=g\sin\theta`, ''], ['Rough slope, sliding down', r`a=g(\sin\theta-\mu\cos\theta)`, ''], ['Two hanging masses', r`a=\frac{(M-m)g}{M+m},\quad T=\frac{2Mmg}{M+m}`, '']],
  v: [['8gWwPl354_k', 'CSCA Physics chapter 3: Newton’s laws', EDGE, 37], ['g550H4e5FCY', 'Newton’s three laws', OCT, 38], ['ufgY237M5KQ', 'Inclined planes', OCT, 21]]
});
topic('circ', 'physics', 'Circular motion', {
  intro: 'In every paper: speed, angular speed, or two points on one disc.',
  lesson: [
    ['Speed and angular speed', r`$\omega=\dfrac{2\pi}T$, $v=\omega r$ and $f=\dfrac1T$. All points of one rotating body share the same $\omega$ and $T$, so $v$ grows with the radius. Two wheels joined by a belt share the same $v$ at the rim.`],
    ['Centripetal force', r`Constant speed still means acceleration, because the direction changes: $a=\dfrac{v^2}r=\omega^2r$, toward the centre. “Centripetal” is not an extra force. It is the job done by friction, tension, gravity or a normal force.`],
    ['Vertical circles', r`On a string at the lowest point, $T-mg=\dfrac{mv^2}r$. At the top the smallest speed is $\sqrt{gr}$. Over a hump, $mg-N=\dfrac{mv^2}r$, so the road pushes less.`]],
  fig: () => svg(240, 200, '<circle cx="115" cy="105" r="75" class="c1"/><circle cx="115" cy="105" r="38" class="c3 dash"/><circle cx="115" cy="105" r="3" class="dot"/>' + arrow(190, 105, 190, 40, 'v at A', 6, 6) + arrow(153, 105, 153, 72, 'v at B', -24, -8) + '<circle cx="190" cy="105" r="4" class="dot"/><circle cx="153" cy="105" r="4" class="dot"/><text x="196" y="122">A</text><text x="157" y="122">B</text>', 'Two points on one disc: same angular speed, larger speed further out'),
  rules: ['Same body: same ω. Same belt: same v.', 'Acceleration points to the centre, velocity along the tangent.', 'Centripetal force does no work.', 'One turn: distance 2πR, displacement 0.'],
  ex: {q: r`$v=4\text{ m/s}$ and $R=2\text{ m}$. Find $\omega$, $T$ and $a$.`, s: [r`$\omega=v/R=2\text{ rad/s}$.`, r`$T=2\pi/\omega=\pi\text{ s}$.`, r`$a=v^2/R=8\text{ m/s}^2$.`]},
  traps: ['Adding a separate “centripetal force” to the diagram.', 'Saying the acceleration is constant. Its direction changes.'],
  f: [['Speed', r`v=\frac{2\pi r}T=\omega r`, ''], ['Angular speed', r`\omega=\frac{2\pi}T=2\pi f`, ''], ['Acceleration', r`a=\frac{v^2}r=\omega^2r`, ''], ['Force', r`F=\frac{mv^2}r=m\omega^2r`, '']],
  v: [['IawY86XveQE', 'Uniform circular motion formulas', OCT, 13], ['SQX22VVmRPs', 'What is a centripetal force?', OCT, 11], ['y1Q81SSp9K8', 'CSCA Physics chapter 13: Universal gravitation', EDGE, 17]]
});
topic('grav', 'physics', 'Gravitation and satellites', {
  intro: 'Usually weight on another planet, sometimes satellites.',
  lesson: [
    ['Weight and mass', r`Mass is the same everywhere. Weight is $G=mg$ and changes with $g$. If $g$ on the Moon is a sixth of ours, a 60 N object weighs 10 N there.`],
    ['Newton’s law', r`$F=\dfrac{GMm}{r^2}$, with $r$ measured from the <b>centre</b>. At the surface, $g=\dfrac{GM}{R^2}$. Double the mass and double the radius: $g$ becomes half.`],
    ['Orbits', r`Gravity is the centripetal force, so $v=\sqrt{\dfrac{GM}r}$ and $T=2\pi\sqrt{\dfrac{r^3}{GM}}$. Higher orbit: slower, longer period, smaller acceleration. The satellite’s own mass cancels.`]],
  rules: ['Higher means slower and longer.', 'Height above ground is not r. Add the planet’s radius.', 'An astronaut in orbit still has weight. They are falling together with the ship.'],
  ex: {q: 'Satellite B has 4 times the orbital radius of A. Compare speeds and periods.', s: [r`$v\propto\dfrac1{\sqrt r}$, so $v_B=\tfrac12v_A$.`, r`$T\propto r^{3/2}$, so $T_B=8T_A$.`]},
  traps: ['Using height instead of distance from the centre.', 'Thinking a heavier satellite orbits faster.'],
  f: [['Gravitation', r`F=\frac{GMm}{r^2}`, ''], ['Surface gravity', r`g=\frac{GM}{R^2}`, ''], ['Orbital speed', r`v=\sqrt{\frac{GM}r}`, ''], ['Period', r`T=2\pi\sqrt{\frac{r^3}{GM}}`, ''], ['Kepler', r`\frac{r^3}{T^2}=\text{constant}`, 'same central body']],
  v: [['y1Q81SSp9K8', 'CSCA Physics chapter 13: Universal gravitation', EDGE, 17], ['QIaAleG0Eb4', 'Speed and period of a satellite', OCT, 17], ['kxkFaBG6a-A', 'Law of universal gravitation', 'Professor Dave Explains', 8]]
});
topic('work', 'physics', 'Work, energy and power', {
  intro: 'Three to five questions a paper, some of them near the end.',
  lesson: [
    ['Work', r`$W=Fs\cos\alpha$. A force at right angles to the motion does no work. Friction against the motion does negative work. Read carefully: work by <b>one force</b> or <b>net</b> work?`],
    ['Work–energy theorem', r`$W_{net}=\Delta E_k=\tfrac12mv^2-\tfrac12mv_0^2$. It is the quickest route when there is a distance but no time. If a bullet loses the same energy in each plank, subtract the energy, not the speed.`],
    ['Conservation', r`If only gravity or a spring does work, $E_k+E_p$ stays constant. Gravity’s work is $mgh$ and depends only on the change in height. When a body falls, its potential energy <b>decreases</b> by $mgh$.`],
    ['Power', r`Average power is $W/t$, and at one moment $P=Fv$. In free fall the power of gravity is $mg\cdot gt$, growing steadily with time. At a car’s top speed the driving force equals the resistance, so $v_{max}=P/f$.`]],
  rules: ['Normal force on a flat floor: zero work.', 'Double the speed: four times the kinetic energy.', 'From rest, twice the final speed in the same time: the distance doubles, so the friction work doubles.', 'The net work is then four times as large, because it equals the kinetic energy.', 'Tension inside a system does zero total work.'],
  ex: {q: 'A bullet at 600 m/s leaves a plank at 400 m/s. It then meets an identical plank. Find its final speed.', s: [r`Energy lost each time: $\tfrac12m(600^2-400^2)$.`, r`$v^2=400^2-(600^2-400^2)=-4\times10^4<0$.`, 'The energy runs out, so the bullet stops inside the second plank.']},
  traps: ['Subtracting speeds instead of energies.', 'Forgetting the minus sign for friction.', 'Using P = Fv with the average speed when the final speed is asked.'],
  f: [['Work', r`W=Fs\cos\alpha`, ''], ['Kinetic energy', r`E_k=\tfrac12mv^2`, ''], ['Potential energy', r`E_p=mgh,\quad E_{spring}=\tfrac12k(\Delta x)^2`, ''], ['Work–energy theorem', r`W_{net}=\Delta E_k`, ''], ['Power', r`P=\frac Wt=Fv`, ''], ['Conservation', r`mgh_1+\tfrac12mv_1^2=mgh_2+\tfrac12mv_2^2`, 'no friction']],
  v: [['F9KOc_y9KBw', 'CSCA Physics chapter 5: Mechanical energy', EDGE, 37], ['3gcCKvKzAW0', 'Work, energy and power formulas', OCT, 10], ['_DwG8fukuj4', 'Conservation of energy problems', OCT, 26]]
});
topic('mom', 'physics', 'Momentum and impulse', {
  intro: 'Usually a collision or a push-off with friendly numbers.',
  lesson: [
    ['Momentum and impulse', r`$p=mv$ is a vector. Impulse $I=Ft$ equals the change in momentum. A ball that hits a wall at 8 m/s and returns at 6 m/s changes its velocity by 14 m/s, not 2. A force on a body <b>at rest</b> still has an impulse, even though it does no work.`],
    ['Conservation', r`With no net external force, total momentum stays the same. Choose a positive direction and give every velocity a sign. Sticking together: $m_1v_1+m_2v_2=(m_1+m_2)v$.`],
    ['Energy in collisions', r`Elastic: kinetic energy is kept. Sticking together: the most is lost. Momentum is conserved in both. Starting from rest, the parts of an explosion or a push-off have equal and opposite momenta, so the lighter one is faster.`]],
  rules: ['Signs first, numbers second.', 'Equal masses in an elastic head-on collision swap velocities.', 'Longer contact time means a smaller force.', 'From rest: m₁v₁ = m₂v₂ in size.'],
  ex: {q: 'A 20 kg cart at 6 m/s hits a 40 kg cart at rest and they stick. Find the speed and the energy lost.', s: [r`$20\times6=60v$, so $v=2\text{ m/s}$.`, r`Before: $\tfrac12\cdot20\cdot36=360\text{ J}$. After: $\tfrac12\cdot60\cdot4=120\text{ J}$.`, 'Lost: 240 J.']},
  traps: ['Subtracting speeds when a ball bounces back.', 'Assuming kinetic energy is conserved in every collision.'],
  f: [['Momentum', r`p=mv`, ''], ['Impulse', r`I=Ft=\Delta p`, ''], ['Conservation', r`m_1v_1+m_2v_2=m_1v_1'+m_2v_2'`, ''], ['Sticking together', r`v=\frac{m_1v_1+m_2v_2}{m_1+m_2}`, ''], ['Elastic, target at rest', r`v_1'=\frac{m_1-m_2}{m_1+m_2}v_1,\quad v_2'=\frac{2m_1}{m_1+m_2}v_1`, ''], ['Energy and momentum', r`E_k=\frac{p^2}{2m}`, '']],
  v: [['FnsGFoVJJeM', 'CSCA Physics chapter 4: Momentum', EDGE, 32], ['FYKoU0sb9ks', 'Impulse and momentum formulas', OCT, 15], ['CFbo_nBdBco', 'Elastic collisions in one dimension', OCT, 11]]
});
topic('shm', 'physics', 'Simple harmonic motion', {
  intro: 'One question every time: period, amplitude, or distance covered.',
  lesson: [
    ['What makes it harmonic', r`The force always pulls back to the middle and grows with displacement: $F=-kx$. At the ends the speed is zero and the acceleration is greatest. In the middle it is the reverse.`],
    ['Counting distance', r`In one period the body covers $4A$, in half a period $2A$, wherever it starts. In a quarter period it covers $A$ only if it starts from the middle or an end.`],
    ['Period', r`Spring: $T=2\pi\sqrt{m/k}$. Pendulum: $T=2\pi\sqrt{l/g}$. Amplitude does not matter. A pendulum’s mass does not matter either.`]],
  fig: () => plot({x: [0, 0.8], y: [-5, 5], gx: 0.1, gy: 1, xl: 't / s', yl: 'x / cm', tx: [0.2, 0.4, 0.6, 0.8], ty: [-4, 4], curves: [{f: x => 4 * Math.sin(2 * Math.PI * x / 0.4)}], marks: [[0.1, 4, 'v = 0', 6, -4], [0.2, 0, 'fastest', 6, -8]], alt: 'Oscillation graph with period 0.4 s and amplitude 4 cm'}),
  rules: ['Same position again: same displacement, acceleration and kinetic energy. The velocity may point the other way.', 'Amplitude is half the distance between the two ends.', 'f = 1/T.'],
  ex: {q: 'Amplitude 6 cm, period 2 s. How far does it travel in 3 s?', s: ['3 s is one and a half periods.', r`$1.5\times4A=6A=36\text{ cm}$.`]},
  traps: ['Mixing distance travelled with displacement.', 'Saying a heavier pendulum swings slower.'],
  f: [['Restoring force', r`F=-kx`, ''], ['Spring', r`T=2\pi\sqrt{\frac mk}`, ''], ['Pendulum', r`T=2\pi\sqrt{\frac lg}`, 'small swings'], ['Frequency', r`f=\frac1T`, '']],
  v: [['xlmIJUdEvDQ', 'CSCA Physics chapter 10: Vibrations and waves', EDGE, 23], ['_Gnke2x3vT8', 'How to solve simple harmonic motion problems', OCT, 14]]
});
topic('wave', 'physics', 'Mechanical waves', {
  intro: 'v = fλ in some form, every paper.',
  lesson: [
    ['One equation', r`$v=\lambda f=\dfrac\lambda T$. The <b>source</b> sets the frequency and the <b>medium</b> sets the speed. When a wave enters a new medium, $f$ stays the same while $v$ and $\lambda$ change together.`],
    ['What moves', r`Particles only swing about their own positions. They do not travel with the wave. In a transverse wave they move across the direction of travel, in a longitudinal wave (sound) along it. Sound needs a medium, light does not.`],
    ['Reading a snapshot', r`An $x$–$y$ picture gives the wavelength and amplitude. To see which way a particle moves next, shift the curve slightly in the direction of travel. If the wave moved $\Delta x$ in $\Delta t$, then $v=\Delta x/\Delta t$ (plus whole wavelengths if the question allows them).`]],
  fig: () => plot({x: [0, 8], y: [-3, 3], xl: 'x / m', yl: 'y / cm', tx: [2, 4, 6, 8], ty: [-2, 2], curves: [{f: x => 2 * Math.sin(Math.PI * x / 2)}, {f: x => 2 * Math.sin(Math.PI * (x - 1) / 2), k: 2, dash: 1}], marks: [[1, 2, 'now', -10, -8, 'nodot'], [2, 2, 'later', 6, -8, 'nodot']], alt: 'Wave now and a moment later, moved to the right'}),
  rules: ['New medium: frequency unchanged.', 'Neighbouring crests are one wavelength apart.', 'A picture against x gives λ. A graph against t gives T.'],
  ex: {q: 'A sound has frequency 200 Hz and speed 340 m/s. Find its wavelength.', s: [r`$\lambda=v/f=340/200$.`, r`$=1.7\text{ m}$.`]},
  traps: ['Reading a period from an x-axis graph.', 'Saying particle P travels to the right with the wave.'],
  f: [['Wave speed', r`v=\lambda f=\frac\lambda T`, ''], ['Constructive', r`\Delta s=n\lambda`, 'sources in step'], ['Destructive', r`\Delta s=(n+\tfrac12)\lambda`, 'sources in step']],
  v: [['xlmIJUdEvDQ', 'CSCA Physics chapter 10: Vibrations and waves', EDGE, 23], ['ys0mQbJYQjY', 'Period, frequency, amplitude and wavelength', OCT, 13]]
});
topic('estat', 'physics', 'Charge, Coulomb and field', {
  intro: 'Electrostatics takes a large part of the later questions, most of all in November and December 2026.',
  lesson: [
    ['Coulomb’s law', r`$F=k\dfrac{q_1q_2}{r^2}$. Double the distance: a quarter of the force. Double one charge: double the force. The two charges feel <b>equal</b> forces even if one charge is much larger.`],
    ['Touch and separate', r`Two identical metal balls share the <b>total</b> charge equally. $+6q$ and $-2q$ become $+2q$ each. Total charge never changes, and that is also true when you charge something by rubbing.`],
    ['Field', r`$E=\dfrac Fq$ is a property of the place, not of the test charge. For a point charge $E=k\dfrac Q{r^2}$. Lines run from $+$ to $-$, never cross, and are denser where the field is stronger. Potential drops along the field lines.`],
    ['Hanging ball', r`A charged ball at rest on a string in a horizontal field: $qE=mg\tan\theta$ and $T=\dfrac{mg}{\cos\theta}$, with $\theta$ from the vertical.`]],
  fig: () => svg(300, 170, [0, 1, 2, 3, 4].map(i => `<path class="c3" d="M60 85Q150 ${5 + i * 40} 240 85"/>`).join('') + '<circle cx="60" cy="85" r="14" class="box"/><circle cx="240" cy="85" r="14" class="box"/><text x="54" y="90">+</text><text x="235" y="90">−</text>' + arrow(140, 85, 162, 85, 'E', -8, -8), 'Field lines from a positive to a negative charge'),
  rules: ['Equal and opposite forces on the two charges, always.', 'Force on + is along E, on − is against E.', 'Put signs in when sharing charge, sizes in Coulomb’s law.', 'cm → m before squaring.'],
  ex: {q: r`Balls with $+6q$ and $-2q$ at distance $r$ attract with force $F$. They touch and go back to $r$. Find the new force.`, s: [r`Before: $F=k\dfrac{12q^2}{r^2}$.`, r`After: each has $+2q$, so $F'=k\dfrac{4q^2}{r^2}$.`, r`$F'=\dfrac F3$, now repelling.`]},
  traps: ['Sharing sizes without signs.', 'Saying E gets smaller when q gets larger because E = F/q.', 'Forgetting the square on distance.'],
  f: [['Coulomb', r`F=k\frac{q_1q_2}{r^2}`, r`$k=9.0\times10^9\text{ N·m}^2/\text{C}^2$`], ['Field strength', r`E=\frac Fq`, ''], ['Point charge', r`E=k\frac Q{r^2}`, ''], ['Hanging ball', r`qE=mg\tan\theta`, r`$\theta$ from the vertical`]],
  v: [['55ytyJWNmYk', 'CSCA Physics chapter 6: Electric field', EDGE, 45], ['kCp5yYjo9zE', 'Coulomb’s law', OCT, 36], ['V9RLc9EX1so', 'Electric field of point charges', OCT, 60]]
});
topic('epot', 'physics', 'Potential, capacitors, moving charges', {
  intro: 'Work W = qU with signs, plates with U = Ed, and charged particles that fly like projectiles.',
  lesson: [
    ['Work and voltage', r`$W_{AB}=qU_{AB}$, and you <b>keep the signs</b>. A charge $-2.0\times10^{-5}\text{ C}$ through $+150\text{ V}$ gives $-3.0\times10^{-3}\text{ J}$. Positive work by the field means the potential energy goes down. $E_p=q\varphi$.`],
    ['Uniform field', r`Between parallel plates $E=\dfrac Ud$, where $d$ is measured <b>along</b> the field. For a rod of length $L$ at angle $\theta$ to the field, $U=EL\cos\theta$.`],
    ['Capacitors', r`$C=\dfrac QU$ and, for plates, $C\propto\dfrac{\varepsilon S}d$. <b>Disconnected</b> from the supply: $Q$ stays, and $E$ does not change when you only change the distance between the plates. <b>Connected</b>: $U$ stays.`],
    ['Particle between plates', r`Constant speed along the plates, constant acceleration $a=\dfrac{qE}m$ across them: $t=\dfrac L{v_0}$ and $y=\tfrac12at^2$. Starting from rest through $U$: $qU=\tfrac12mv^2$.`]],
  fig: () => svg(310, 160, '<path class="c1 thick" d="M50 30H250M50 130H250"/><text x="258" y="36">+</text><text x="258" y="134">−</text>' + [80, 120, 160, 200, 240].map(x => arrow(x, 36, x, 124)).join('') + '<path class="c2" d="M12 60H50Q170 62 250 112"/><circle cx="12" cy="60" r="4" class="dot"/><text x="10" y="50">+q, v₀</text>', 'A positive charge bends toward the negative plate'),
  rules: ['Potential falls along the field, for any charge.', 'Field does positive work → potential energy falls.', 'Supply off: Q fixed. Supply on: U fixed.', 'U_AB = −U_BA.'],
  ex: {q: 'Plates 2 cm apart have 8 V between them. Find E.', s: [r`$d=0.02\text{ m}$.`, r`$E=8/0.02=400\text{ V/m}$.`]},
  traps: ['Dropping the sign of a negative charge.', 'Leaving d in centimetres.', 'Assuming U stays the same after the supply is disconnected.'],
  f: [['Work', r`W_{AB}=qU_{AB}`, ''], ['Voltage', r`U_{AB}=\varphi_A-\varphi_B`, ''], ['Uniform field', r`U=Ed`, r`$d$ along the field`], ['Capacitance', r`C=\frac QU=\frac{\varepsilon S}{4\pi kd}`, ''], ['Accelerating', r`qU=\tfrac12mv^2`, ''], ['Deflection', r`y=\frac{qEL^2}{2mv_0^2}`, '']],
  v: [['55ytyJWNmYk', 'CSCA Physics chapter 6: Electric field', EDGE, 45], ['LzKMQByFSLc', 'Electric potential', OCT, 33], ['7jJhHtegjto', 'Parallel plate capacitor problems', OCT, 13]]
});
topic('circuit', 'physics', 'Direct current circuits', {
  intro: 'Resistors, power, and the motor trap.',
  lesson: [
    ['Series and parallel', r`<b>Series:</b> same current, resistances add, voltage shares in proportion to $R$. <b>Parallel:</b> same voltage, $\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}$, and the total is <b>smaller than the smallest</b>. For two: product over sum. For $n$ equal resistors: $R/n$.`],
    ['Resistance of a wire', r`$R=\rho\dfrac LS$. Fold a wire in half: half the length and double the area, so a quarter of the resistance. Stretch it to double length: four times.`],
    ['Power and the motor', r`$P=UI$ always. $P=I^2R$ is heat. They are equal only for a pure resistor. A motor with 100 V, 3 A and 2 Ω takes 300 W, heats with 18 W and gives 282 W of mechanical power.`],
    ['Internal resistance', r`$\mathcal E=I(R+r)$, so the terminal voltage is $U=\mathcal E-Ir$. With the switch open, a voltmeter reads $\mathcal E$. On a $U$–$I$ graph the intercept is $\mathcal E$ and the slope is $-r$.`]],
  fig: () => svg(300, 180, '<path class="c1" d="M130 150H40V40H95M155 40H200M150 150H260V40H200"/><rect x="95" y="30" width="60" height="20" class="box"/><path class="c1" d="M200 40V80M200 110V150"/><rect x="190" y="80" width="20" height="30" class="box"/><rect x="250" y="80" width="20" height="30" class="box"/><path class="c1 thick" d="M130 138V162"/><path class="c1" d="M150 128V172"/><text x="116" y="24">R₁</text><text x="166" y="100">R₂</text><text x="274" y="100">R₃</text><text x="134" y="122">ℰ</text>', 'R1 in series with R2 and R3 in parallel'),
  rules: ['Parallel total is below the smallest resistor.', 'Series: bigger R gets more power. Parallel: smaller R gets more.', 'Motor heat: I²R only.', 'Rated lamp: R = U²/P first.'],
  ex: {q: 'A voltmeter reads 3 V with the switch open and 2.5 V when 0.5 A flows. Find r.', s: [r`Open: $\mathcal E=3\text{ V}$.`, r`$Ir=3-2.5=0.5\text{ V}$.`, r`$r=1\ \Omega$.`]},
  traps: ['Using UI for the heat in a motor.', 'Forgetting to flip 1/R at the end.', 'Leaving mA as A.'],
  f: [['Ohm', r`I=\frac UR`, ''], ['Series', r`R=R_1+R_2`, ''], ['Parallel', r`R=\frac{R_1R_2}{R_1+R_2}`, ''], ['Wire', r`R=\rho\frac LS`, ''], ['Power', r`P=UI;\quad P_{heat}=I^2R`, r`resistor only: $P=\frac{U^2}R$`], ['Full circuit', r`\mathcal E=U+Ir`, '']],
  v: [['u6b1tEvMuQY', 'CSCA Physics chapter 7: DC circuits', EDGE, 31], ['dEuBykX5_B4', 'Resistors in series and parallel', OCT, 10], ['R1QN_0fcZ_8', 'Internal resistance and EMF', OCT, 10]]
});
topic('mag', 'physics', 'Magnetic force', {
  intro: 'F = BIL and Φ = BS in every paper, circular orbits in some.',
  lesson: [
    ['Force on a wire', r`$F=BIL\sin\theta$. Largest when the wire is at right angles to the field, zero when parallel. Left hand: field into the palm, fingers along the current, thumb shows the force.`],
    ['Flux', r`$\Phi=BS$ when the field is at right angles to the area, and $\Phi=BS\cos\theta$ in general with $\theta$ from the normal. Only the area <b>inside the field</b> counts.`],
    ['Force on a moving charge', r`$F=qvB$, always at right angles to $v$. So it changes direction, never speed, and does <b>no work</b>. The charge moves in a circle: $r=\dfrac{mv}{qB}$, $T=\dfrac{2\pi m}{qB}$. The period does not depend on speed. A charge at rest feels nothing.`]],
  fig: () => svg(260, 190, [0, 1, 2, 3].map(i => [0, 1, 2, 3, 4].map(j => `<path class="g3" d="M${30 + j * 50 - 4} ${25 + i * 45 - 4}l8 8m0 -8l-8 8"/>`).join('')).join('') + '<circle cx="130" cy="95" r="58" class="c1"/><circle cx="188" cy="95" r="5" class="dot"/>' + arrow(188, 95, 188, 42, 'v', 7, 6) + arrow(188, 95, 146, 95, 'F', -6, -8) + '<text x="196" y="112">+q</text>', 'A positive charge circles in a field pointing into the page'),
  rules: ['Negative charge: reverse the direction.', 'Lorentz force does no work.', 'Faster particle: bigger circle, same period.', 'T is for B, Wb is for Φ.'],
  ex: {q: 'A 0.5 m wire with 2 A feels at most 0.2 N. Find B.', s: [r`$B=\dfrac F{IL}=\dfrac{0.2}{2\times0.5}$.`, r`$=0.2\text{ T}$.`]},
  traps: ['Saying the magnetic force speeds up the particle.', 'Using the whole coil area when the field fills only part of it.'],
  f: [['Force on a wire', r`F=BIL\sin\theta`, ''], ['Force on a charge', r`F=qvB\sin\theta`, ''], ['Radius', r`r=\frac{mv}{qB}`, ''], ['Period', r`T=\frac{2\pi m}{qB}`, 'independent of speed'], ['Flux', r`\Phi=BS\cos\theta`, r`$\theta$ from the normal`]],
  v: [['uV2hocT5w10', 'CSCA Physics chapter 8: Magnetic field', EDGE, 25], ['nv28Cp-ILJ0', 'Magnetic force on a wire', OCT, 22], ['7MBawzone30', 'Magnetic force on a moving charge', OCT, 12]]
});
topic('induc', 'physics', 'Electromagnetic induction', {
  intro: 'In all four papers from December 2025 to April 2026, absent in November and December 2026. Expect it to return.',
  lesson: [
    ['When does it happen', r`An EMF appears when the flux through a circuit <b>changes</b>. A large but steady flux gives nothing. $\mathcal E=N\dfrac{\Delta\Phi}{\Delta t}$, so on a $\Phi$–$t$ graph the EMF is the slope.`],
    ['Lenz’s law', r`The induced current opposes the <b>change</b>. A magnet coming closer is pushed away, a magnet leaving is pulled back. A magnet falling through a closed ring falls with $a<g$.`],
    ['Sliding rod', r`$\mathcal E=BLv$, $I=\dfrac{BLv}R$, and the magnetic force on the rod is $F=\dfrac{B^2L^2v}R$ against the motion. At constant speed the pull equals this force. Remove the pull and the rod slows down.`],
    ['Charge that flows', r`$Q=\dfrac{N\Delta\Phi}R$. It does not depend on how fast the change happens.`]],
  fig: () => svg(300, 170, '<path class="c1" d="M50 40H260M50 130H260M50 40V70M50 100V130"/><rect x="42" y="70" width="16" height="30" class="box"/><path class="c2 thick" d="M180 30V140"/>' + arrow(180, 85, 235, 85, 'v', 4, -6) + arrow(180, 105, 135, 105, 'F', -8, 16) + [85, 125, 215].map(x => `<path class="g3" d="M${x - 4} 58l8 8m0 -8l-8 8"/>`).join('') + '<text x="22" y="90">R</text><text x="186" y="28">rod, L</text>', 'A rod sliding on rails: the magnetic force opposes the motion'),
  rules: ['Change of flux, not flux.', 'Approach: repel. Leave: attract.', 'Magnetic force on the rod always resists.', 'Faster motion: bigger EMF, same total charge.'],
  ex: {q: 'A 50-turn coil’s flux rises from 0.2 Wb to 0.6 Wb in 0.1 s. Find the EMF.', s: [r`$\mathcal E=50\times\dfrac{0.4}{0.1}$.`, r`$=200\text{ V}$.`]},
  traps: ['Forgetting N.', 'Reading the EMF from the height of a Φ–t graph instead of its slope.'],
  f: [['Faraday', r`\mathcal E=N\frac{\Delta\Phi}{\Delta t}`, ''], ['Moving rod', r`\mathcal E=BLv`, ''], ['Force on the rod', r`F=\frac{B^2L^2v}R`, ''], ['Charge', r`Q=\frac{N\Delta\Phi}R`, '']],
  v: [['FQf4COrlDzI', 'CSCA Physics chapter 9: Electromagnetic induction', EDGE, 25], ['LDOa7UdfcMQ', 'Faraday’s law and induced EMF', OCT, 11], ['iXmYJ8DQJ8A', 'Motional EMF', 'Physics Ninja', 19]]
});
topic('gas', 'physics', 'Gases', {
  intro: 'One question in five of the six papers. Kelvin is the whole secret.',
  lesson: [
    ['Gas law', r`For a fixed amount of gas $\dfrac{pV}T$ is constant, with $T$ in <b>kelvin</b>: $T=t+273$. Heating from 27 °C to 327 °C doubles the pressure (300 K to 600 K). It does not multiply it by twelve.`],
    ['Three special cases', r`Constant $T$: $pV$ constant. Constant $V$: $p/T$ constant. Constant $p$: $V/T$ constant. On a $p$–$T$ graph, constant volume is a line through the origin, and a <b>steeper line means a smaller volume</b>. On a $p$–$\tfrac1V$ graph, a line through the origin means constant temperature.`],
    ['Molecules', r`Pressure comes from molecules hitting the walls. Temperature measures their <b>average kinetic energy</b>. For an ideal gas, internal energy depends on temperature only.`]],
  fig: () => plot({x: [0, 5], y: [0, 5], xl: 'T', yl: 'p', grid: false, curves: [{f: x => 1.4 * x, x: [0, 3.4]}, {f: x => 0.6 * x, k: 2, x: [0, 4.8]}], marks: [[3, 4.2, 'V₁ (smaller)', -80, 0, 'nodot'], [4.2, 2.5, 'V₂', -4, 20, 'nodot']], alt: 'Pressure–temperature lines for two volumes'}),
  rules: ['Always convert to kelvin.', 'A change of 1 °C is a change of 1 K.', 'Rigid container: V constant.', 'Density constant means volume constant.'],
  ex: {q: 'A gas fills 3 L at 2×10⁵ Pa and 300 K. Find its volume at 1×10⁵ Pa and 400 K.', s: [r`$V_2=\dfrac{p_1V_1}{T_1}\cdot\dfrac{T_2}{p_2}$.`, r`$=\dfrac{2\times3}{300}\times\dfrac{400}1=8\text{ L}$.`]},
  traps: ['Using °C in a ratio.', 'Saying every molecule moves faster when the gas is hotter. Only the average rises.'],
  f: [['Gas law', r`\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}`, ''], ['Ideal gas', r`pV=nRT`, ''], ['Kelvin', r`T=t+273`, '']],
  v: [['XudHXyRE968', 'CSCA Physics chapter 11: Thermal physics', EDGE, 15], ['robEY-idcLU', 'Kinetic theory and the gas laws', 'Professor Dave Explains', 5]]
});
topic('thermo', 'physics', 'First law of thermodynamics', {
  intro: 'A sign question. In the syllabus, though rare in the papers so far.',
  lesson: [
    ['Energy balance', r`$\Delta U=Q+W$. $Q>0$ when heat goes in, $W>0$ when work is done <b>on</b> the gas. If the gas expands, it does work and $W<0$. Some books write $\Delta U=Q-W$ with $W$ done by the gas. It is the same law.`],
    ['Special cases', r`Constant temperature: $\Delta U=0$, so $Q=-W$. Constant volume: $W=0$. No heat exchange (adiabatic): $\Delta U=W$, so squeezing heats the gas. Expansion into a vacuum does no work.`],
    ['At constant pressure', r`Work done by the gas is $p\,\Delta V$, the area under a $p$–$V$ graph.`]],
  rules: ['Heat in: +. Work on the gas: +.', 'Ideal gas: U changes only if T changes.', 'Heat flows by itself only from hot to cold.'],
  ex: {q: 'A gas takes in 500 J and does 200 J of work. Find ΔU.', s: [r`$Q=+500$, $W=-200$.`, r`$\Delta U=+300\text{ J}$.`]},
  traps: ['Wrong sign for work when the gas expands.', 'Thinking that adding heat must raise the temperature.'],
  f: [['First law', r`\Delta U=Q+W`, r`$W$: work done on the gas`], ['Work at constant pressure', r`W_{by}=p\,\Delta V`, '']],
  v: [['IhLEYJGqCDM', 'CSCA Physics chapter 14: Thermodynamics', EDGE, 15], ['NyOYW07-L5g', 'First law of thermodynamics', OCT, 11]]
});
topic('optics', 'physics', 'Reflection and refraction', {
  intro: 'In every paper. Angles are always measured from the normal.',
  lesson: [
    ['Reflection', r`Angle of incidence equals angle of reflection, both from the <b>normal</b>, not the surface. If the incident and reflected rays make 60° with each other, the angle of incidence is 30°. A plane mirror image is as far behind as the object is in front.`],
    ['Refraction', r`From air: $n=\dfrac{\sin i}{\sin r}=\dfrac cv$. Entering glass or water, light slows down and bends <b>toward</b> the normal. The frequency stays the same and the wavelength gets shorter.`],
    ['Total internal reflection', r`Only from the denser side to the rarer side, and only when the angle is at least the critical angle: $\sin C=\dfrac1n$. Optical fibres use it.`]],
  fig: () => svg(280, 200, '<path class="c3 dash" d="M140 10V190"/><path class="c1" d="M10 100H270"/>' + arrow(50, 25, 138, 98) + arrow(140, 100, 228, 26) + arrow(140, 100, 186, 180) + '<text x="60" y="20">incident</text><text x="190" y="20">reflected</text><text x="192" y="178">refracted</text><text x="112" y="60">i</text><text x="152" y="142">r</text><text x="16" y="92">air</text><text x="16" y="118">glass</text>', 'Incident, reflected and refracted rays with the normal'),
  rules: ['Angles from the normal.', 'Air to glass: toward the normal. Glass to air: away.', 'n ≥ 1 for every material.', 'Bigger n: slower light, smaller critical angle.'],
  ex: {q: 'Light goes from air at 60° and refracts at 30°. Find n and the speed in the material.', s: [r`$n=\dfrac{\sin60^\circ}{\sin30^\circ}=\sqrt3$.`, r`$v=\dfrac c{\sqrt3}\approx1.7\times10^8\text{ m/s}$.`]},
  traps: ['Using the angle with the surface.', 'Expecting total reflection when light goes from air into glass.'],
  f: [['Snell', r`n=\frac{\sin i}{\sin r}`, r`from air; $i$ in air`], ['General', r`n_1\sin\theta_1=n_2\sin\theta_2`, ''], ['Speed', r`n=\frac cv`, ''], ['Critical angle', r`\sin C=\frac1n`, 'into air']],
  v: [['Ra-IS7gUKBI', 'CSCA Physics chapter 12: Geometrical optics', EDGE, 14], ['ON1QGqB6vxg', 'Refraction of light', OCT, 11], ['5bkiQob8ikc', 'Total internal reflection and critical angle', OCT, 14]]
});
topic('interf', 'physics', 'Interference and diffraction', {
  intro: 'On the syllabus. Not singled out in the published reviews, so one careful read is enough.',
  lesson: [
    ['Double slit', r`Two coherent sources give evenly spaced bright and dark stripes with spacing $\Delta x=\dfrac Ld\lambda$. Wider stripes: longer wavelength, screen further away, or slits closer together. Red stripes are wider than blue.`],
    ['Bright or dark', r`Path difference $n\lambda$: bright. Path difference $(n+\tfrac12)\lambda$: dark. The centre is always bright.`],
    ['Diffraction and polarisation', r`Diffraction is clear when the gap is about the size of the wavelength or smaller. A single slit gives a <b>wide bright centre</b> with narrower, dimmer stripes beside it. Polarisation shows that light is a transverse wave.`]],
  rules: ['Interference needs the same frequency.', 'Double slit: equal stripes. Single slit: wide centre.', 'Convert nm and mm to m.', 'Order by wavelength: red > yellow > green > blue > violet.'],
  ex: {q: 'Slits 0.5 mm apart, screen at 2 m, light of 500 nm. Find the spacing.', s: [r`$\Delta x=\dfrac{2}{5\times10^{-4}}\times5\times10^{-7}$.`, r`$=2\times10^{-3}\text{ m}=2\text{ mm}$.`]},
  traps: ['Swapping L and d.', 'Thinking two ordinary lamps can interfere.'],
  f: [['Fringe spacing', r`\Delta x=\frac Ld\lambda`, r`$L$: to the screen, $d$: between slits`], ['Bright', r`\Delta s=n\lambda`, ''], ['Dark', r`\Delta s=(n+\tfrac12)\lambda`, '']],
  v: [['sesvOMeiwe8', 'CSCA Physics chapter 15: Interference and diffraction', EDGE, 15], ['xaAthgG0o8o', 'Young’s double slit experiment', OCT, 17], ['Iuv6hY6zsd0', 'The original double slit experiment', 'Veritasium', 7]]
});
topic('photo', 'physics', 'Photoelectric effect', {
  intro: 'On the syllabus, rare in the reviews. One equation and three facts.',
  lesson: [
    ['One photon, one electron', r`Light comes in photons of energy $E=h\nu=\dfrac{hc}\lambda$. An electron needs at least the work function $W_0$ to escape. What is left is kinetic energy: $E_k=h\nu-W_0$.`],
    ['Frequency decides, intensity counts', r`Below the threshold frequency $\nu_0=W_0/h$ nothing happens, however bright the light. Above it, higher <b>frequency</b> gives faster electrons, and higher <b>intensity</b> gives more electrons.`],
    ['Stopping voltage', r`$eU_c=E_{k,max}$. On a graph of $E_k$ against $\nu$ the slope is $h$ for every metal, and the crossing with the $\nu$-axis is $\nu_0$.`]],
  fig: () => plot({x: [0, 6], y: [-2, 3], xl: 'ν', yl: 'Eₖ', grid: false, curves: [{f: x => x - 2, x: [2, 5]}, {f: x => x - 2, x: [0, 2], k: 2, dash: 1}], marks: [[2, 0, 'ν₀', -4, 18], [0, -2, '−W₀', 6, 16], [4, 2, 'slope h', 6, 14, 'nodot']], alt: 'Kinetic energy against frequency: slope h, crossing at the threshold'}),
  rules: ['Threshold depends on the metal only.', 'Brighter: more electrons, same maximum energy.', '1 eV = 1.6 × 10⁻¹⁹ J.', 'Shorter wavelength: more energy.'],
  ex: {q: 'Photons of 6 eV hit a metal with work function 2.5 eV. Find the stopping voltage.', s: [r`$E_k=6-2.5=3.5\text{ eV}$.`, r`$U_c=3.5\text{ V}$.`]},
  traps: ['Saying brighter light makes faster electrons.', 'Mixing joules and electronvolts.'],
  f: [['Photon', r`E=h\nu=\frac{hc}\lambda`, r`$h=6.63\times10^{-34}\text{ J·s}$`], ['Einstein', r`E_k=h\nu-W_0`, ''], ['Threshold', r`\nu_0=\frac{W_0}h`, ''], ['Stopping voltage', r`eU_c=E_k`, '']],
  v: [['q_phOTBgf0o', 'CSCA Physics chapter 16: Modern physics', EDGE, 27], ['-LECEvusk8E', 'Photoelectric effect problems', OCT, 22]]
});
topic('atom', 'physics', 'Atoms and nuclei', {
  intro: 'Energy levels, decay equations and half-life. Rare in the reviews, but quick marks.',
  lesson: [
    ['Energy levels', r`In hydrogen $E_n=-\dfrac{13.6}{n^2}\text{ eV}$. Dropping from level $m$ to $n$ gives a photon of energy $E_m-E_n$. A large group of atoms in level $n$ can emit $\dfrac{n(n-1)}2$ different lines. Rutherford’s scattering experiment showed the small, heavy nucleus.`],
    ['Decay', r`Alpha: mass number $-4$, atomic number $-2$. Beta minus: mass number unchanged, atomic number $+1$, because a neutron becomes a proton. Gamma: neither changes. Top and bottom numbers must balance on both sides.`],
    ['Half-life', r`$N=N_0\left(\tfrac12\right)^{t/T}$. After three half-lives one eighth is left. Half-life does not depend on temperature, pressure or chemical state.`],
    ['Energy from mass', r`$\Delta E=\Delta mc^2$. Fission splits a heavy nucleus, fusion joins light ones. Both release energy because mass is lost.`]],
  rules: ['Find alphas from the mass number, then betas from the atomic number.', 'Penetration: γ > β > α. Ionising: α > β > γ.', 'Half-life is about large numbers, not single atoms.'],
  ex: {q: r`$^{232}_{90}\text{Th}$ becomes $^{208}_{82}\text{Pb}$. How many α and β⁻ decays?`, s: [r`Mass: $232-208=24=4\times6$, so 6 alphas.`, r`Charge: $90-12=78$, but lead has 82, so 4 betas.`]},
  traps: ['Forgetting that beta decay raises the atomic number.', 'Saying everything is gone after two half-lives.'],
  f: [['Hydrogen levels', r`E_n=-\frac{13.6}{n^2}\text{ eV}`, ''], ['Photon from a jump', r`h\nu=E_m-E_n`, ''], ['Number of lines', r`\frac{n(n-1)}2`, 'large group of atoms'], ['Half-life', r`N=N_0\left(\frac12\right)^{t/T}`, ''], ['Mass–energy', r`\Delta E=\Delta mc^2`, '']],
  v: [['q_phOTBgf0o', 'CSCA Physics chapter 16: Modern physics', EDGE, 27], ['mXxsT1ut35Q', 'Bohr model and energy levels', OCT, 21], ['cPRFF-eCGT8', 'Alpha, beta and gamma', OCT, 10]]
});

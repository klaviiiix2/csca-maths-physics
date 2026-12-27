'use strict';
// Maths lessons. lesson: [heading, html]; rules: things to remember; ex: worked example; traps: usual mistakes;
// f: [name, TeX, note]; v: [YouTube id, title, channel, minutes]
const OCT = 'The Organic Chemistry Tutor', EDGE = 'CSCA Edge';
topic('sets', 'math', 'Sets', {
  intro: 'Every recorded paper opens with sets. Two or three quick marks if you keep the symbols straight.',
  lesson: [
    ['Belongs to, or is contained in', r`An <b>element</b> belongs to a set: $3\in\{1,2,3\}$. A <b>set</b> is contained in another set: $\{3\}\subseteq\{1,2,3\}$. So $\{3\}\in\{1,2,3\}$ is wrong, because the braces turn the number into a set. The empty set $\varnothing$ is a subset of every set, but it is not an element unless it is actually listed.`],
    ['Union, intersection, complement', r`$A\cup B$ takes everything in either set. $A\cap B$ keeps only what they share. $\complement_U A$ is everything in the universal set $U$ that is not in $A$. For intervals, draw a number line: solid dot for $\le,\ge$, open dot for $<,>$. Shade both sets, then read off the overlap or the total.`],
    ['Counting', r`A set with $n$ elements has $2^n$ subsets and $2^n-1$ proper subsets (every subset except the set itself). For a union, add the sizes and take away the shared part once.`]],
  fig: () => svg(320, 90, '<path class="ax" d="M10 60H305m-7 -4l7 4l-7 4"/><path class="c1 thick" d="M70 40H200"/><path class="c2 thick" d="M130 24H290"/><circle cx="70" cy="40" r="5" class="dot"/><circle cx="200" cy="40" r="5" class="odot"/><circle cx="130" cy="24" r="5" class="dot"/><path class="shade" d="M130 60H200V24H130z"/><text x="64" y="80">−1</text><text x="126" y="80">1</text><text x="196" y="80">3</text><text x="42" y="44">A</text><text x="102" y="28">B</text>', 'Number line: A from −1 to 3, B from 1 upward, overlap from 1 to 3'),
  rules: ['Element uses ∈. Set inside set uses ⊆.', 'Intersection: take the stricter end. Union: take the looser end.', 'An end point stays in an intersection only if both sets include it.', 'Repeated elements count once.'],
  ex: {q: r`$A=\{x\mid -1\le x<3\}$, $B=\{x\mid x\ge 1\}$. Find $A\cap B$ and $A\cup B$.`, s: [r`Mark $-1$ (solid) and $3$ (open) for $A$; $1$ (solid) and onward for $B$.`, r`Both are shaded from $1$ to $3$: $A\cap B=[1,3)$.`, r`At least one is shaded from $-1$ onward: $A\cup B=[-1,+\infty)$.`]},
  traps: ['Writing [1, 3] when 3 is excluded from A.', 'Adding the sizes of two sets without removing the shared elements.'],
  f: [['Size of a union', r`|A\cup B|=|A|+|B|-|A\cap B|`, ''], ['Number of subsets', r`2^n`, r`proper subsets: $2^n-1$; non-empty proper subsets: $2^n-2$`], ['De Morgan', r`\complement_U(A\cup B)=\complement_U A\cap\complement_U B`, '']],
  v: [['W5yrIVjuLBc', 'CSCA Maths chapter 1: Sets', EDGE, 24], ['xZELQc11ACY', 'Intersection and union of sets', OCT, 11], ['lsvjiAsBZUM', 'Intersection and union of two intervals', OCT, 8]]
});
topic('ineq', 'math', 'Inequalities', {
  intro: 'A quadratic inequality has appeared in every sitting, and a fraction one in most.',
  lesson: [
    ['Quadratic inequalities', r`Move everything to one side and factorise so the $x^2$ term is positive. The curve opens upward, so it is <b>negative between the roots</b> and <b>positive outside them</b>. $(x-2)(x-3)<0$ gives $2<x<3$; $(x-2)(x-3)>0$ gives $x<2$ or $x>3$. With $\le$ or $\ge$, include the roots.`],
    ['Fraction inequalities', r`$\dfrac{x-a}{x-b}$ has the same sign as $(x-a)(x-b)$, so solve it like a quadratic. The one difference: the root of the <b>denominator is never included</b>, even with $\le$. Never multiply both sides by $x-b$, because you do not know its sign.`],
    ['Rules for inequalities', r`You may add anything to both sides. Multiplying by a negative number reverses the sign. Squaring is only safe when both sides are non-negative: $-3<1$ but $9>1$. $|x-a|<b$ means $a-b<x<a+b$.`]],
  fig: () => plot({x: [-1, 6], y: [-2, 5], curves: [{f: x => (x - 1) * (x - 4)}, {pts: [[1, 0], [4, 0]], k: 2}], marks: [[1, 0, '1', -12, 16], [4, 0, '4', 6, 16]], alt: 'Parabola below the axis between its roots 1 and 4'}),
  rules: ['Upward parabola: less than 0 is between, greater than 0 is outside.', 'The zero of a denominator is always excluded.', 'Multiply or divide by a negative: flip the sign.', 'a > b gives ac > bc only when c > 0.'],
  ex: {q: r`Solve $\dfrac{2x+1}{x-2}\le 0$.`, s: [r`Zeros: top at $x=-\tfrac12$, bottom at $x=2$.`, r`Same sign as $(2x+1)(x-2)$, which is $\le 0$ between the zeros.`, r`Include $-\tfrac12$, exclude $2$: $\left[-\tfrac12,\,2\right)$.`]},
  traps: ['Including the point where the denominator is zero.', 'Giving the outside region when the question asks for less than zero.', 'Assuming a > b makes a² > b².'],
  f: [['Quadratic, less than', r`(x-p)(x-q)<0\iff p<x<q`, r`with $p<q$`], ['Quadratic, greater than', r`(x-p)(x-q)>0\iff x<p\text{ or }x>q`, r`with $p<q$`], ['Fraction', r`\frac{x-a}{x-b}\le0\iff(x-a)(x-b)\le0,\ x\ne b`, ''], ['Absolute value', r`|x-a|<b\iff a-b<x<a+b`, r`$b>0$`], ['Mean inequality', r`\frac{a+b}{2}\ge\sqrt{ab}`, r`$a,b>0$; equal only when $a=b$`]],
  v: [['cxvdg64wkVw', 'CSCA Maths chapter 2: Inequalities, with past paper questions', EDGE, 33], ['_gWjLKsFOPE', 'Quadratic inequalities', OCT, 12], ['gfnVHwhEe6U', 'Rational inequalities', OCT, 10]]
});
topic('func', 'math', 'Functions and domain', {
  intro: 'Domain questions are guaranteed. Learn four restrictions and you can do all of them.',
  lesson: [
    ['Domain', r`Four things restrict $x$ in this exam: a <b>denominator</b> cannot be 0, the inside of a <b>square root</b> must be $\ge0$, the inside of a <b>logarithm</b> must be $>0$, and the inside of a <b>tangent</b> cannot be $\tfrac\pi2+k\pi$. Write one condition for each part, then take the intersection. A <b>cube root</b> has no restriction at all, and examiners use that as a trap.`],
    ['Same function or not', r`Two functions are the same only if the <b>domain</b> and the <b>rule</b> both match. $y=\sqrt{x^2}$ is $|x|$, not $x$. $y=(\sqrt x)^2$ equals $x$ but only for $x\ge0$. $y=\sqrt{x^4}$ really is $x^2$.`],
    ['Finding f of a number from f of an expression', r`If $f(3x-1)=x+2$ and you need $f(8)$, solve $3x-1=8$ first. That gives $x=3$, so $f(8)=5$. Do not put 8 in place of $x$.`]],
  fig: () => plot({x: [-3, 4], y: [-1, 4], curves: [{f: Math.abs}, {f: x => x, k: 2, dash: 1, x: [-1, 4]}], marks: [[-2, 2, '√(x²) = |x|', 8, 4], [3, 3, 'y = x', -48, 0, 'nodot']], alt: 'Graph of absolute x compared with y equals x'}),
  rules: ['Denominator ≠ 0, even root ≥ 0, logarithm > 0.', 'Combine conditions with “and”.', 'Cube roots accept every real number.', 'Check the domain before you call two functions equal.'],
  ex: {q: r`Find the domain of $f(x)=\dfrac1x+\sqrt{1-x}$.`, s: [r`Denominator: $x\ne0$.`, r`Square root: $1-x\ge0$, so $x\le1$.`, r`Both together: $(-\infty,0)\cup(0,1]$.`]},
  traps: ['Forgetting that 1 is allowed when the root is on top.', 'Simplifying a function before finding its domain.'],
  f: [['Fraction', r`\frac{1}{g(x)}:\ g(x)\ne0`, ''], ['Square root', r`\sqrt{g(x)}:\ g(x)\ge0`, ''], ['Logarithm', r`\log_a g(x):\ g(x)>0`, ''], ['Tangent', r`\tan g(x):\ g(x)\ne\frac\pi2+k\pi`, r`$k\in\mathbb Z$`], ['Square root of a square', r`\sqrt{x^2}=|x|`, ''], ['Vertex of a parabola', r`x=-\frac{b}{2a}`, r`for $y=ax^2+bx+c$`]],
  v: [['EEdo-bSgN1c', 'CSCA Maths chapter 3: Functions, questions from past papers', EDGE, 42], ['djT6-YamHaA', 'How to find the domain of a function', OCT, 18], ['Si2vmzUWfJE', 'How to find the range of a function', OCT, 11]]
});
topic('prop', 'math', 'Parity, monotonicity, inverse', {
  intro: 'Odd or even, rising or falling, and the inverse. Usually one question on each.',
  lesson: [
    ['Odd and even', r`Replace $x$ with $-x$. If $f(-x)=f(x)$ the function is <b>even</b> and symmetric about the $y$-axis ($x^2,\ \cos x,\ |x|$). If $f(-x)=-f(x)$ it is <b>odd</b> and symmetric about the origin ($x^3,\ \sin x,\ \tan x,\ \tfrac1x$). The domain must be symmetric about 0 first. An odd function defined at 0 has $f(0)=0$.`],
    ['Increasing and decreasing', r`$y=kx+b$ rises when $k>0$. $a^x$ and $\log_a x$ rise when $a>1$ and fall when $0<a<1$. $x^3$ rises everywhere. $x^2$ and $|x|$ fall, then rise. $\tfrac1x$ falls on each branch separately, not over its whole domain.`],
    ['Inverse', r`Swap $x$ and $y$, then solve for $y$. The graph reflects in the line $y=x$, and the domain and range swap places.`]],
  fig: () => plot({x: [-3, 3], y: [-3, 3], curves: [{f: x => x ** 3 / 3}, {f: x => Math.cbrt(3 * x), k: 2}, {f: x => x, dash: 1, k: 3}], marks: [[1.8, 1.94, 'f', -14, -4, 'nodot'], [2, 1.82, 'inverse', -2, 18, 'nodot']], alt: 'A function and its inverse reflect in the line y = x'}),
  rules: ['Even: only even powers and constants. Odd: only odd powers.', 'odd × odd = even, odd × even = odd.', 'Inverse of e^x is ln x.', 'If f(a) = b, the inverse sends b to a.'],
  ex: {q: r`Find the inverse of $y=x^3+3$.`, s: [r`Swap: $x=y^3+3$.`, r`Solve: $y^3=x-3$, so $y=\sqrt[3]{x-3}$.`, r`Any real $x$ works, because it is a cube root.`]},
  traps: ['Calling x² + x even because it contains x².', 'Mixing up the inverse with the reciprocal 1/f(x).'],
  f: [['Even', r`f(-x)=f(x)`, r`symmetric about the $y$-axis`], ['Odd', r`f(-x)=-f(x)`, 'symmetric about the origin'], ['Inverse', r`f(a)=b\iff f^{-1}(b)=a`, r`reflect in $y=x$`]],
  v: [['fKyBOLsqRlo', 'Even, odd, or neither: the easy way', OCT, 17], ['2zeYEx4eTdc', 'How to find the inverse of a function', OCT, 11], ['EEdo-bSgN1c', 'CSCA Maths chapter 3: Functions', EDGE, 42]]
});
topic('expo', 'math', 'Powers and exponentials', {
  intro: 'Index laws and “which is bigger” questions, all without a calculator.',
  lesson: [
    ['Index laws', r`$a^m a^n=a^{m+n}$, $(a^m)^n=a^{mn}$, $a^{-n}=\dfrac1{a^n}$ and $a^{m/n}=\sqrt[n]{a^m}$. For $8^{2/3}$, take the root first: $\sqrt[3]8=2$, then $2^2=4$.`],
    ['The curve y = aˣ', r`It always passes through $(0,1)$, stays above the $x$-axis, and has domain $\mathbb R$ and range $(0,+\infty)$. It rises if $a>1$ and falls if $0<a<1$.`],
    ['Comparing without a calculator', r`<b>Same base:</b> use the direction of $a^x$. $0.75^{-0.4}>0.75^{-0.2}$, because base $0.75$ falls and $-0.4<-0.2$. <b>Same exponent:</b> use $x^n$. A positive exponent keeps the order of the bases, a negative one reverses it: $2.1^{-2}<1.2^{-2}$.`]],
  fig: () => plot({x: [-3, 3], y: [-0.5, 5], curves: [{f: x => 2 ** x}, {f: x => 0.5 ** x, k: 2}], marks: [[0, 1, '(0, 1)', 5, -28], [2, 4, 'a > 1', -48, 0, 'nodot'], [-2, 4, '0 < a < 1', 8, 0, 'nodot']], alt: 'Rising and falling exponential curves through (0,1)'}),
  rules: ['a⁰ = 1 for every a ≠ 0.', 'Base above 1: bigger exponent, bigger value.', 'Base below 1: bigger exponent, smaller value.', 'Negative exponent: bigger base, smaller value.'],
  ex: {q: r`Which is larger, $4.11^{-5}$ or $4.12^{-5}$?`, s: [r`The exponent $-5$ is negative, so $x^{-5}$ falls for $x>0$.`, r`$4.11<4.12$, so $4.11^{-5}>4.12^{-5}$.`]},
  traps: ['Treating a negative exponent as a negative number.', 'Saying “aˣ is increasing” without knowing that a > 1.'],
  f: [['Product and quotient', r`a^m a^n=a^{m+n},\quad \frac{a^m}{a^n}=a^{m-n}`, ''], ['Power of a power', r`(a^m)^n=a^{mn}`, ''], ['Negative exponent', r`a^{-n}=\frac1{a^n}`, ''], ['Fraction exponent', r`a^{m/n}=\sqrt[n]{a^m}`, '']],
  v: [['F7poVMmEfKE', 'CSCA Maths chapter 4: Power, exponential and logarithmic functions', EDGE, 47], ['3G5WluJ7LFA', 'Graphing exponential functions', OCT, 10], ['9SOSfRNCQZQ', 'Graphing exponential functions, short version', 'Khan Academy', 5]]
});
topic('log', 'math', 'Logarithms', {
  intro: 'One evaluation, one property question, sometimes a log inequality.',
  lesson: [
    ['What a log is', r`$\log_a N=b$ asks “$a$ to what power gives $N$?” and means the same as $a^b=N$. So $\log_3 9=2$ and $\log_2 8=3$. Always $\log_a1=0$ and $\log_a a=1$.`],
    ['Rules', r`Same base: adding logs multiplies the insides, subtracting divides, and a power comes down in front. $\log_6 4+\log_6 9=\log_6 36=2$. To change base, $\log_a b=\dfrac{\ln b}{\ln a}$, with the base on the bottom.`],
    ['Graph and inequalities', r`$y=\log_a x$ passes through $(1,0)$ and has domain $x>0$. So $y=k+\log_a(x-h)$ always passes through $(h+1,\,k)$, whatever $a$ is. For $\log_5(2x+1)\ge0$, write $0=\log_5 1$. Base above 1 keeps the direction: $2x+1\ge1$, so $x\ge0$.`]],
  fig: () => plot({x: [-0.5, 6], y: [-3, 3], curves: [{f: x => x > 0 ? Math.log2(x) : NaN}, {f: x => x > 0 ? -Math.log2(x) : NaN, k: 2}], marks: [[1, 0, '(1, 0)', -6, 30], [5, 2.32, 'a > 1', -8, -8, 'nodot'], [5, -2.32, '0 < a < 1', -34, 18, 'nodot']], alt: 'Logarithm curves through (1,0)'}),
  rules: ['The inside must be positive. Check it every time.', 'log(M + N) does not split.', 'Base between 0 and 1: the inequality flips.', 'ln means base e.'],
  ex: {q: r`Find the fixed point of $f(x)=2+\log_a(x-3)$.`, s: [r`The log is 0 for every base when its inside is 1.`, r`$x-3=1$ gives $x=4$, and then $f(4)=2$.`, r`Fixed point $(4,2)$.`]},
  traps: ['Writing log_a b = ln a / ln b. It is the other way up.', 'Solving a log inequality and forgetting the domain.'],
  f: [['Meaning', r`\log_a N=b\iff a^b=N`, r`$a>0,\ a\ne1,\ N>0$`], ['Product, quotient', r`\log_a MN=\log_a M+\log_a N,\quad \log_a\frac MN=\log_a M-\log_a N`, ''], ['Power', r`\log_a M^n=n\log_a M`, ''], ['Change of base', r`\log_a b=\frac{\ln b}{\ln a}`, '']],
  v: [['kqVpPSzkTYA', 'Logarithms: the easy way', OCT, 10], ['Jtv9Lnf7Zw8', 'Properties of logarithms', OCT, 5], ['F7poVMmEfKE', 'CSCA Maths chapter 4: Power, exponential and logarithmic functions', EDGE, 47]]
});
topic('trig', 'math', 'Trigonometry: values and signs', {
  intro: 'The biggest block on the paper. Exact values must come from memory.',
  lesson: [
    ['Terminal side', r`Put the angle at the origin, starting from the positive $x$-axis. If its terminal side passes through $P(x,y)$ and $r=\sqrt{x^2+y^2}$, then $\sin\alpha=\dfrac yr$, $\cos\alpha=\dfrac xr$, $\tan\alpha=\dfrac yx$. $r$ is always positive, so the signs come from $x$ and $y$.`],
    ['Signs by quadrant', r`Quadrant I: all positive. II: only sine. III: only tangent. IV: only cosine. When you know $\sin\alpha=\tfrac45$ in quadrant II, use $\sin^2\alpha+\cos^2\alpha=1$ to get $\cos\alpha=\pm\tfrac35$ and let the quadrant choose the minus.`],
    ['Reduction formulas', r`For $\pi\pm\alpha$, $2\pi-\alpha$ and $-\alpha$ the name stays the same. For $\tfrac\pi2\pm\alpha$ and $\tfrac{3\pi}2\pm\alpha$, sine and cosine swap. To get the sign, pretend $\alpha$ is acute and look at the quadrant of the whole angle: $\cos(\tfrac\pi2+\alpha)$ is in quadrant II, where cosine is negative, so it equals $-\sin\alpha$.`]],
  fig: () => svg(300, 230, '<path class="ax" d="M20 115H285m-7 -4l7 4l-7 4M150 220V12m-4 7l4 -7l4 7"/><circle cx="150" cy="115" r="80" class="c3"/><path class="c1" d="M150 115L102 51"/><path class="c2 dash" d="M102 51V115"/><circle cx="102" cy="51" r="4" class="dot"/><path class="c1" d="M172 115A22 22 0 0 0 137 97"/><text x="58" y="42">P(−3, 4)</text><text x="172" y="98">α</text><text x="130" y="78">r = 5</text><text x="236" y="18">I  all +</text><text x="22" y="18">II  sin +</text><text x="22" y="210">III  tan +</text><text x="226" y="210">IV  cos +</text>', 'Angle with terminal side through (−3, 4) and the signs in each quadrant'),
  rules: ['sin 30° = 1/2, sin 45° = √2/2, sin 60° = √3/2. Cosine runs backwards.', 'tan 30° = √3/3, tan 45° = 1, tan 60° = √3.', 'π = 180°.', 'Fix the sign from the quadrant before you calculate.'],
  ex: {q: r`The terminal side of $\alpha$ passes through $(2,-4)$. Find $\sin\alpha$.`, s: [r`$r=\sqrt{4+16}=2\sqrt5$.`, r`$\sin\alpha=\dfrac{-4}{2\sqrt5}=-\dfrac{2\sqrt5}5$.`, 'Quadrant IV, so the minus is right.']},
  traps: ['Losing the minus sign of a coordinate.', 'Using the slope y/x when the question asks for sine.', 'Forgetting to swap sin and cos for π/2 ± α.'],
  f: [['Basic identity', r`\sin^2\alpha+\cos^2\alpha=1,\quad \tan\alpha=\frac{\sin\alpha}{\cos\alpha}`, ''], ['Terminal side', r`\sin\alpha=\frac yr,\ \cos\alpha=\frac xr,\ \tan\alpha=\frac yx`, r`$r=\sqrt{x^2+y^2}$`], ['Half turn', r`\sin(\pi+\alpha)=-\sin\alpha,\ \cos(\pi+\alpha)=-\cos\alpha,\ \tan(\pi+\alpha)=\tan\alpha`, ''], ['Supplement', r`\sin(\pi-\alpha)=\sin\alpha,\ \cos(\pi-\alpha)=-\cos\alpha`, ''], ['Negative angle', r`\sin(-\alpha)=-\sin\alpha,\ \cos(-\alpha)=\cos\alpha`, ''], ['Quarter turn', r`\sin(\tfrac\pi2\pm\alpha)=\cos\alpha,\ \cos(\tfrac\pi2-\alpha)=\sin\alpha,\ \cos(\tfrac\pi2+\alpha)=-\sin\alpha`, ''], ['Three quarter turns', r`\sin(\tfrac{3\pi}2\pm\alpha)=-\cos\alpha,\ \cos(\tfrac{3\pi}2-\alpha)=-\sin\alpha,\ \cos(\tfrac{3\pi}2+\alpha)=\sin\alpha`, '']],
  v: [['jEhmCvlPCfc', 'CSCA Maths chapter 5: Trigonometric functions I, past paper questions', EDGE, 47], ['57VrEiEPD1I', 'The unit circle, basic introduction', OCT, 12], ['P8rdY2ahkms', 'Trig functions from a point on the terminal side', OCT, 10]]
});
topic('trigid', 'math', 'Double, half and sum angles', {
  intro: 'Appears from January 2026 onward in every sitting. Five formulas cover it.',
  lesson: [
    ['Sum and difference', r`$\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$ keeps the sign. $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$ flips it. Use them to build new angles: $105^\circ=60^\circ+45^\circ$ and $15^\circ=45^\circ-30^\circ$. Also learn to spot them backwards: $\sin160^\circ\cos40^\circ-\cos160^\circ\sin40^\circ=\sin120^\circ$.`],
    ['Double angle', r`$\sin2\alpha=2\sin\alpha\cos\alpha$. For $\cos2\alpha$ choose the form that matches what you are given: $1-2\sin^2\alpha$ if you know sine, $2\cos^2\alpha-1$ if you know cosine.`],
    ['Half angle', r`$\sin^2\dfrac\alpha2=\dfrac{1-\cos\alpha}2$ and $\cos^2\dfrac\alpha2=\dfrac{1+\cos\alpha}2$. The sign comes from the quadrant of $\tfrac\alpha2$, not of $\alpha$. If $\alpha\in(\pi,\tfrac{3\pi}2)$ then $\tfrac\alpha2\in(\tfrac\pi2,\tfrac{3\pi}4)$, where cosine is negative.`]],
  rules: ['Halve the interval first, then choose the sign.', 'cos 2α from sine: 1 − 2 sin²α.', 'Cosine sum formula: the sign flips.', 'Pythagorean triples save time: 3-4-5, 5-12-13, 8-15-17.'],
  ex: {q: r`$\cos\alpha=-\tfrac12$, $\alpha\in(\tfrac\pi2,\pi)$. Find $\sin\tfrac\alpha2$.`, s: [r`$\tfrac\alpha2\in(\tfrac\pi4,\tfrac\pi2)$, so the sine is positive.`, r`$\sin^2\tfrac\alpha2=\dfrac{1+\frac12}2=\dfrac34$.`, r`$\sin\tfrac\alpha2=\dfrac{\sqrt3}2$.`]},
  traps: ['Taking the sign from α instead of α/2.', 'Writing sin 2α = 2 sin α.', 'Not finding cos α from the quadrant before using sin 2α.'],
  f: [['Sine of a sum', r`\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B`, ''], ['Cosine of a sum', r`\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B`, ''], ['Tangent of a sum', r`\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}`, ''], ['Double angle', r`\sin2\alpha=2\sin\alpha\cos\alpha,\quad \cos2\alpha=1-2\sin^2\alpha,\ \cos2\alpha=2\cos^2\alpha-1`, ''], ['Half angle', r`\sin\frac\alpha2=\pm\sqrt{\frac{1-\cos\alpha}2},\quad \cos\frac\alpha2=\pm\sqrt{\frac{1+\cos\alpha}2}`, r`sign from the quadrant of $\frac\alpha2$`], ['Half angle, no sign choice', r`\tan\frac\alpha2=\frac{\sin\alpha}{1+\cos\alpha}`, '']],
  v: [['xt30JOhAyI4', 'CSCA Maths chapter 6: Trigonometric functions II', EDGE, 58], ['SE5SBTgrwH8', 'Double angle identities', OCT, 18], ['9YI69okba3c', 'Half angle formulas', OCT, 10], ['sU2pyMR8GZ4', 'Sum and difference identities', OCT, 21]]
});
topic('triggraph', 'math', 'Trigonometric graphs', {
  intro: 'Period, range, parity and domain of sine, cosine and tangent.',
  lesson: [
    ['Reading A sin(ωx + φ) + k', r`Amplitude $|A|$ sets the height, $k$ moves the middle line, and the period is $T=\dfrac{2\pi}{|\omega|}$. $A$, $\varphi$ and $k$ have no effect on the period. For tangent the period is $\dfrac\pi{|\omega|}$.`],
    ['Properties to know cold', r`$\sin x$: odd, period $2\pi$, range $[-1,1]$. $\cos x$: even, period $2\pi$, range $[-1,1]$. $\tan x$: odd, period $\pi$, range $\mathbb R$, undefined at $x=\tfrac\pi2+k\pi$.`],
    ['Shift, highest points, increasing', r`$y=A\sin(\omega x+\varphi)$ is $y=A\sin\omega x$ moved left by $\dfrac\varphi\omega$ (right if $\varphi<0$). Treat $\omega x+\varphi$ as one angle. For $A>0$ and $\omega>0$ the graph is highest where it equals $\tfrac\pi2+2k\pi$, lowest where it equals $-\tfrac\pi2+2k\pi$, and it rises while the angle goes from $-\tfrac\pi2+2k\pi$ to $\tfrac\pi2+2k\pi$. Then solve for $x$.`], ['Maximum of a sin x + b cos x', r`Combine into one wave: $a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi)$. So the maximum is $\sqrt{a^2+b^2}$, not $a+b$.`]],
  fig: () => plot({x: [-0.5, 6.8], y: [-1.6, 1.6], grid: false, w: 360, curves: [{f: Math.sin}, {f: Math.cos, k: 2}], marks: [[1.571, 1, 'sin x', -4, -8], [6.283, 1, 'cos x', -34, -8], [3.1416, 0, 'π', -13, 16], [6.283, 0, '2π', 5, 16]], alt: 'One period of sine and cosine'}),
  rules: ['Period uses only ω.', 'Tangent: divide π, not 2π.', 'Range of A sin(…) + k is [k − |A|, k + |A|].', 'Domain of tan(…): inside ≠ π/2 + kπ.'],
  ex: {q: r`Find the domain of $y=\tan\left(5x-\tfrac\pi3\right)$.`, s: [r`$5x-\tfrac\pi3\ne\tfrac\pi2+k\pi$.`, r`$5x\ne\tfrac{5\pi}6+k\pi$.`, r`$x\ne\tfrac\pi6+\tfrac{k\pi}5,\ k\in\mathbb Z$.`]},
  traps: ['Using 2π for the period of tangent.', 'Dividing the constant by ω but not dividing kπ.'],
  f: [['Period of sine, cosine', r`T=\frac{2\pi}{|\omega|}`, ''], ['Period of tangent', r`T=\frac{\pi}{|\omega|}`, ''], ['Shift to the left', r`\frac{\varphi}{\omega}`, r`for $y=A\sin(\omega x+\varphi)$`], ['Highest points', r`\omega x+\varphi=\frac\pi2+2k\pi`, r`$A>0$, $\omega>0$`], ['Rising part', r`-\frac\pi2+2k\pi\le\omega x+\varphi\le\frac\pi2+2k\pi`, r`$A>0$, $\omega>0$`], ['Combined wave', r`a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi)`, '']],
  v: [['xt30JOhAyI4', 'CSCA Maths chapter 6: Trigonometric functions II', EDGE, 58], ['Vw-RwPBWS8g', 'Graphing sine and cosine, period and phase shift', OCT, 18]]
});
topic('arith', 'math', 'Arithmetic sequences', {
  intro: 'Two or three easy marks in every paper.',
  lesson: [
    ['Any term', r`Each term adds the same difference $d$: $a_n=a_1+(n-1)d$. From two terms, $d=\dfrac{a_n-a_m}{n-m}$. If $a_2=1$ and $a_4=5$, the two steps between them add 4, so $d=2$ and $a_1=-1$.`],
    ['Sums', r`$S_n=\dfrac{n(a_1+a_n)}2$: the average of the first and last term, times the number of terms.`],
    ['Shortcuts', r`The arithmetic mean of $a$ and $b$ is $\tfrac{a+b}2$. If $m+n=p+q$, then $a_m+a_n=a_p+a_q$. In particular $S_9=9a_5$, because $a_5$ is the middle term.`]],
  rules: ['From a₁ to aₙ there are n − 1 steps, not n.', 'For an odd number of terms, the sum is the middle term times the count.', 'Sequence is arithmetic if every gap is equal, including gap 0.'],
  ex: {q: r`$a_1=2$, $d=3$. Find $a_{100}$.`, s: [r`$a_{100}=2+99\times3$.`, r`$=299$.`]},
  traps: ['Multiplying by n instead of n − 1.', 'Sign slips when d is negative.'],
  f: [['General term', r`a_n=a_1+(n-1)d`, ''], ['Sum', r`S_n=\frac{n(a_1+a_n)}2=na_1+\frac{n(n-1)}2d`, ''], ['Equal index sums', r`m+n=p+q\Rightarrow a_m+a_n=a_p+a_q`, ''], ['Arithmetic mean', r`A=\frac{a+b}2`, '']],
  v: [['S5scmaa59I4', 'CSCA Maths chapter 7: Sequences', EDGE, 52], ['XZJdyPkCxuE', 'Arithmetic sequences and series', OCT, 44]]
});
topic('geom', 'math', 'Geometric sequences and recurrences', {
  intro: 'Holds the hard sequence question near the end of the paper.',
  lesson: [
    ['Any term and sums', r`Each term is multiplied by $q$: $a_n=a_1q^{n-1}$, and $S_n=\dfrac{a_1(1-q^n)}{1-q}$ for $q\ne1$. Two terms that are two places apart give $q^2$, so $q$ can have either sign.`],
    ['Block sums', r`$S_3,\ S_6-S_3,\ S_9-S_6$ are themselves geometric with ratio $q^3$. So $S_6=4S_3$ gives $1+q^3=4$ and $q^3=3$. You rarely need $q$ itself.`],
    ['Recurrences', r`Small index: just substitute step by step. For $a_{n+1}=\dfrac{a_n}{1+2a_n}$, flip it: $\dfrac1{a_{n+1}}=\dfrac1{a_n}+2$, so $b_n=\tfrac1{a_n}$ is arithmetic. This type came up in April and June 2026.`],
    ['Splitting a sum', r`For $a_n=2^{n+1}-3n$, add the geometric part and the arithmetic part separately: $S_n=(2^{n+2}-4)-\dfrac{3n(n+1)}2$. When $S_n$ is given, $a_n=S_n-S_{n-1}$ for $n\ge2$, and check $n=1$ separately.`]],
  rules: ['Alternating signs need (−1)ⁿ or (−1)ⁿ⁻¹. Test n = 1.', 'G² = ab for a geometric mean, so G = ±√(ab). It exists only when ab > 0.', 'aₙ = Sₙ − Sₙ₋₁ only from n = 2.'],
  ex: {q: r`In a geometric sequence $S_4=-5$ and $S_6=21S_2$. Find $S_8$.`, s: [r`$S_6=S_2(1+q^2+q^4)$, so $1+q^2+q^4=21$.`, r`$q^4+q^2-20=0$ gives $q^2=4$.`, r`$S_8=S_4(1+q^4)=-5\times17=-85$.`]},
  traps: ['Using the sum formula when q = 1.', 'Dropping the ± when only q² is known.', 'Forgetting to check a₁ after finding aₙ from Sₙ.'],
  f: [['General term', r`a_n=a_1q^{n-1}`, ''], ['Sum', r`S_n=\frac{a_1(1-q^n)}{1-q}`, r`$q\ne1$`], ['Block sums', r`S_{2m}=S_m(1+q^m)`, ''], ['Term from sum', r`a_n=S_n-S_{n-1}\ (n\ge2),\quad a_1=S_1`, ''], ['Sum of 1 to n', r`1+2+\dots+n=\frac{n(n+1)}2`, '']],
  v: [['zRKZ0-kOUZM', 'Geometric series and sequences', OCT, 31], ['IFHZQ6MaG6w', 'Recursive formulas for sequences', OCT, 2], ['S5scmaa59I4', 'CSCA Maths chapter 7: Sequences', EDGE, 52]]
});
topic('deriv', 'math', 'Derivatives', {
  intro: 'In the official syllabus, although the published reviews of past papers hardly mention it. Learn the basics and move on.',
  lesson: [
    ['Meaning', r`$f'(a)$ is the slope of the tangent to the curve at $x=a$, and the instantaneous rate of change there. Power rule: $(x^n)'=nx^{n-1}$, and a constant disappears.`],
    ['Tangent line', r`Find the point $(a,f(a))$ and the slope $f'(a)$, then write $y-f(a)=f'(a)(x-a)$.`],
    ['Rising, falling, extreme values', r`Where $f'(x)>0$ the function rises; where $f'(x)<0$ it falls. Solve $f'(x)=0$, check that the sign changes, and compare with the end points if the question gives a closed interval.`]],
  fig: () => plot({x: [-2.5, 2.5], y: [-3, 3], curves: [{f: x => x ** 3 - 3 * x}, {f: () => 2, k: 2, x: [-2, 0]}, {f: () => -2, k: 2, x: [0, 2]}], marks: [[-1, 2, "f ′ = 0", -16, -9], [1, -2, "f ′ = 0", -16, 18]], alt: 'Cubic with horizontal tangents at its maximum and minimum'}),
  rules: ['Bring the power down, then reduce it by one.', 'Product: u′v + uv′.', 'Zero slope is a candidate, not yet a maximum.'],
  ex: {q: r`Find the tangent to $y=x^3-2x$ at $x=1$.`, s: [r`Point: $y=1-2=-1$.`, r`Slope: $y'=3x^2-2=1$.`, r`$y+1=x-1$, so $y=x-2$.`]},
  traps: ['Putting x = a into f instead of f′ for the slope.', 'Forgetting the end points on a closed interval.'],
  f: [['Power', r`(x^n)'=nx^{n-1}`, ''], ['Sine, cosine', r`(\sin x)'=\cos x,\quad(\cos x)'=-\sin x`, ''], ['Exponential, log', r`(e^x)'=e^x,\quad(\ln x)'=\frac1x`, ''], ['Product, quotient', r`(uv)'=u'v+uv',\quad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`, ''], ['Tangent line', r`y-f(a)=f'(a)(x-a)`, '']],
  v: [['cPvEV1hk9fA', 'CSCA Maths chapter 8: Derivatives', EDGE, 57], ['5-TKfOzwu9w', 'Finding a tangent line with derivatives', OCT, 12], ['Dyl7jPlJXOM', 'Increasing and decreasing functions', OCT, 11]]
});
topic('line', 'math', 'Points and lines', {
  intro: 'Five or six questions a paper, nearly all one or two steps.',
  lesson: [
    ['Slope and inclination', r`$k=\dfrac{y_2-y_1}{x_2-x_1}=\tan\theta$, where $\theta\in[0,180^\circ)$ is the angle with the positive $x$-axis. For $Ax+By+C=0$ the slope is $-\dfrac AB$.`],
    ['Parallel and perpendicular', r`Parallel to $Ax+By+C=0$: keep $A,B$ and change $C$. Perpendicular: use $Bx-Ay+C'=0$. For two general lines, perpendicular means $A_1A_2+B_1B_2=0$. This works even when a line is vertical.`],
    ['Intersection and distance', r`Solve the two equations together for the intersection. The distance from $P(x_0,y_0)$ to the $y$-axis is $|x_0|$, and to the line it is $\dfrac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}$.`]],
  fig: () => plot({x: [-2, 5], y: [-1, 5], curves: [{f: x => 2 * x - 1}, {f: x => -x / 2 + 4, k: 2}], marks: [[2, 3, '(2, 3)', 12, 4]], raw: (X, Y) => `<path class="g3" d="M${X(2) - 4} ${Y(3) + 9}l9 4l5 -9"/>`, alt: 'Two perpendicular lines crossing at (2, 3)'}),
  rules: ['Distance to the y-axis uses x. Distance to the x-axis uses y.', 'Reflect in the x-axis: change the sign of y.', 'Slopes of perpendicular lines multiply to −1.', 'Quadrants go anticlockwise from top right.'],
  ex: {q: r`Find the line through $(1,3)$ parallel to $2x-y+5=0$.`, s: [r`Keep the $x$ and $y$ part: $2x-y+C=0$.`, r`Put in $(1,3)$: $2-3+C=0$, so $C=1$.`, r`$2x-y+1=0$.`]},
  traps: ['Slope upside down.', 'Mixing the parallel condition with the perpendicular one.', 'Distance as a negative number.'],
  f: [['Slope', r`k=\frac{y_2-y_1}{x_2-x_1}=\tan\theta`, ''], ['Distance between points', r`|AB|=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`, ''], ['Point to line', r`d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}`, ''], ['Perpendicular', r`A_1A_2+B_1B_2=0`, r`or $k_1k_2=-1$`], ['Parallel', r`A_1B_2=A_2B_1`, 'and not the same line'], ['Midpoint', r`\left(\frac{x_1+x_2}2,\frac{y_1+y_2}2\right)`, '']],
  v: [['LlpY1SjpZB4', 'CSCA Maths chapter 9: Straight lines', EDGE, 46], ['LTb2-LE7StE', 'Lines parallel and perpendicular to a given line', OCT, 11]]
});
topic('circle', 'math', 'Circles', {
  intro: 'Centre and radius, nearly every time.',
  lesson: [
    ['Two forms', r`$(x-a)^2+(y-b)^2=r^2$ has centre $(a,b)$ and radius $r$. Read the centre with the signs <b>changed</b>, and take the square root of the right side.`],
    ['General form', r`From $x^2+y^2+Dx+Ey+F=0$ the centre is $\left(-\tfrac D2,-\tfrac E2\right)$ and $r=\tfrac12\sqrt{D^2+E^2-4F}$. It is a circle only when $D^2+E^2-4F>0$. Completing the square gives the same thing.`],
    ['Line and circle', r`Compare the distance $d$ from the centre to the line with $r$. $d<r$: two points. $d=r$: tangent. $d>r$: no contact. A chord has length $2\sqrt{r^2-d^2}$.`]],
  fig: () => plot({x: [-3, 5], y: [-2, 5], w: 320, h: 280, curves: [{pts: Array.from({length: 61}, (_, i) => [1 + 2.5 * Math.cos(i * Math.PI / 30), 1.5 + 2.5 * Math.sin(i * Math.PI / 30)])}, {pts: [[1, 1.5], [3, 3]], k: 2}], marks: [[1, 1.5, '(a, b)', -22, 18], [1.8, 2.3, 'r', -6, -8, 'nodot']], alt: 'Circle with centre (a, b) and radius r'}),
  rules: ['The number on the right is r², not r.', 'Centre signs are opposite to the brackets.', 'Tangent means distance = radius.'],
  ex: {q: r`Find the centre and radius of $x^2+y^2-4x-3=0$.`, s: [r`$(x-2)^2-4+y^2-3=0$.`, r`$(x-2)^2+y^2=7$.`, r`Centre $(2,0)$, radius $\sqrt7$.`]},
  traps: ['Giving 16 as the radius when r² = 16.', 'Centre (1, −2) instead of (−1, 2).'],
  f: [['Standard form', r`(x-a)^2+(y-b)^2=r^2`, ''], ['General form', r`r=\tfrac12\sqrt{D^2+E^2-4F}`, r`centre $\left(-\frac D2,-\frac E2\right)$`], ['Chord length', r`2\sqrt{r^2-d^2}`, r`$d$: distance from centre to line`]],
  v: [['q6awWols0_M', 'CSCA Maths chapter 10: Circles', EDGE, 43], ['vSw9VAM8hfY', 'Centre and radius of a circle', OCT, 6]]
});
topic('ellipse', 'math', 'Ellipses', {
  intro: 'In every recorded paper: foci, axes, or finding the equation.',
  lesson: [
    ['Which way it lies', r`In $\dfrac{x^2}{a^2}+\dfrac{y^2}{b^2}=1$ the <b>bigger denominator is $a^2$</b> and shows the direction of the long axis and the foci. $\dfrac{x^2}4+\dfrac{y^2}9=1$ stands upright with foci on the $y$-axis.`],
    ['The numbers', r`Long axis $2a$, short axis $2b$, focal distance $2c$ with $c^2=a^2-b^2$, and eccentricity $e=\dfrac ca<1$. For any point $P$ on the ellipse, $|PF_1|+|PF_2|=2a$.`],
    ['With a parameter', r`If the semi-major axis is given but not the direction, test both cases. For $\dfrac{x^2}{k+3}+\dfrac{y^2}{2-k}=1$ with $a=2$, either $k+3=4$ or $2-k=4$, so $k=1$ or $-2$. Both keep the denominators positive.`]],
  fig: () => plot({x: [-6, 6], y: [-4, 4], w: 360, gx: 2, gy: 2, curves: [{pts: Array.from({length: 81}, (_, i) => [5 * Math.cos(i * Math.PI / 40), 3 * Math.sin(i * Math.PI / 40)])}, {pts: [[-4, 0], [3, 2.4], [4, 0]], k: 2}], marks: [[-4, 0, 'F₁', -4, 18], [4, 0, 'F₂', -4, 18], [3, 2.4, 'P', 6, -6]], alt: 'Ellipse with foci F1 and F2 and a point P'}),
  rules: ['c² = a² − b² for an ellipse.', 'Sum of distances to the foci is 2a.', 'Semi-axis is a, axis is 2a. Read which one is asked.'],
  ex: {q: r`Find the foci of $\dfrac{x^2}{16}+\dfrac{y^2}{25}=1$.`, s: [r`$25>16$, so $a^2=25$ and the foci are on the $y$-axis.`, r`$c=\sqrt{25-16}=3$.`, r`Foci $(0,\pm3)$.`]},
  traps: ['Putting the foci on the x-axis by habit.', 'Mixing up semi-axis and axis.'],
  f: [['Equation', r`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1`, r`$a>b>0$, foci on the $x$-axis`], ['Focal distance', r`c^2=a^2-b^2`, r`focal distance $2c$`], ['Eccentricity', r`e=\frac ca,\quad 0<e<1`, ''], ['Definition', r`|PF_1|+|PF_2|=2a`, '']],
  v: [['CLGIATllbKc', 'CSCA Maths chapter 11: Conics', EDGE, 40], ['OPSCKXXvWiM', 'Ellipses in standard form', OCT, 31], ['9hyQksn80ug', 'Eccentricity of an ellipse', OCT, 7]]
});
topic('hyper', 'math', 'Hyperbolas', {
  intro: 'Same letters as the ellipse with one sign changed.',
  lesson: [
    ['Reading the equation', r`In $\dfrac{x^2}{a^2}-\dfrac{y^2}{b^2}=1$ the <b>positive term</b> tells you the direction, whatever the sizes of the numbers. The transverse (real) axis is $2a$, the conjugate axis is $2b$.`],
    ['Foci and eccentricity', r`Here $c^2=a^2+b^2$, so $c$ is the largest and $e=\dfrac ca>1$. On the curve, $\bigl||PF_1|-|PF_2|\bigr|=2a$.`],
    ['Asymptotes and conditions', r`Replace the 1 by 0 to get the asymptotes: $y=\pm\dfrac bax$ when the foci are on the $x$-axis, and $y=\pm\dfrac abx$ when they are on the $y$-axis. The equation $\dfrac{x^2}m+\dfrac{y^2}n=1$ is a hyperbola exactly when $mn<0$.`]],
  fig: () => plot({x: [-6, 6], y: [-4, 4], w: 360, gx: 2, gy: 2, curves: [{pts: Array.from({length: 41}, (_, i) => { const t = -1.6 + i * 0.08; return [2 * Math.cosh(t), 1.5 * Math.sinh(t)]; })}, {pts: Array.from({length: 41}, (_, i) => { const t = -1.6 + i * 0.08; return [-2 * Math.cosh(t), 1.5 * Math.sinh(t)]; })}, {f: x => 0.75 * x, k: 2, dash: 1}, {f: x => -0.75 * x, k: 2, dash: 1}], marks: [[2.5, 0, 'F₂', 2, 17], [-2.5, 0, 'F₁', -16, 17]], alt: 'Hyperbola with dashed asymptotes'}),
  rules: ['c² = a² + b² for a hyperbola.', 'a² sits under the positive term, even if it is smaller.', 'e > 1 always.'],
  ex: {q: r`For $\dfrac{x^2}{64}-\dfrac{y^2}{16}=1$, find the focal distance and eccentricity.`, s: [r`$a=8$, $b=4$, $c=\sqrt{80}=4\sqrt5$.`, r`Focal distance $2c=8\sqrt5$.`, r`$e=\dfrac{4\sqrt5}8=\dfrac{\sqrt5}2$.`]},
  traps: ['Using c² = a² − b² from the ellipse.', 'Choosing the bigger denominator as a².'],
  f: [['Equation', r`\frac{x^2}{a^2}-\frac{y^2}{b^2}=1`, r`foci on the $x$-axis`], ['Focal distance', r`c^2=a^2+b^2`, ''], ['Eccentricity', r`e=\frac ca>1`, ''], ['Asymptotes', r`y=\pm\frac bax`, r`foci on the $x$-axis`], ['Asymptotes, other direction', r`y=\pm\frac abx`, r`$\frac{y^2}{a^2}-\frac{x^2}{b^2}=1$, foci on the $y$-axis`]],
  v: [['CLGIATllbKc', 'CSCA Maths chapter 11: Conics', EDGE, 40], ['Iu-4-fizlD4', 'Hyperbolas', OCT, 35]]
});
topic('parab', 'math', 'Parabolas', {
  intro: 'Focus or directrix, one or two questions in most papers.',
  lesson: [
    ['Finding p', r`Write the equation as $y^2=2px$ or $x^2=2py$. The squared letter tells you the axis: $y^2$ opens sideways, $x^2$ opens up or down. Divide the coefficient by 4 to get the focus: $y^2=16x$ has focus $(4,0)$ and directrix $x=-4$.`],
    ['Equations in disguise', r`$y=2x^2$ is not in standard form. Rearrange to $x^2=\tfrac12y$, so the focus is $\left(0,\tfrac18\right)$.`],
    ['Distance to the focus', r`Every point on the parabola is as far from the focus as from the directrix. For $y^2=2px$, $|PF|=x_P+\dfrac p2$. This turns a distance question into one addition.`]],
  fig: () => plot({x: [-3, 5], y: [-4, 4], h: 240, curves: [{pts: Array.from({length: 41}, (_, i) => { const y = -4 + i * 0.2; return [y * y / 4, y]; })}, {pts: [[-1, -4], [-1, 4]], k: 2, dash: 1}, {pts: [[-1, 3.46], [3, 3.46], [1, 0]], k: 3}], marks: [[1, 0, 'F', 4, 17], [3, 3.46, 'P', 6, 14], [-1, -3, 'directrix', -62, 6, 'nodot']], alt: 'Parabola: equal distances from P to the focus and to the directrix'}),
  rules: ['Focus and directrix are on opposite sides of the vertex.', 'Coefficient ÷ 4 gives both.', 'The squared letter must stand alone.'],
  ex: {q: r`$P$ is on $y^2=4x$ with $x$-coordinate 4. Find $|PF|$.`, s: [r`Directrix $x=-1$.`, r`$|PF|=4+1=5$.`]},
  traps: ['Reading the focus of y = 2x² straight from the 2.', 'Wrong sign for the directrix.'],
  f: [['Opens right', r`y^2=2px:\ F\left(\tfrac p2,0\right),\ x=-\tfrac p2`, r`$p>0$`], ['Opens up', r`x^2=2py:\ F\left(0,\tfrac p2\right),\ y=-\tfrac p2`, r`$p>0$`], ['Focal radius', r`|PF|=x_P+\frac p2`, r`for $y^2=2px$`]],
  v: [['CLGIATllbKc', 'CSCA Maths chapter 11: Conics', EDGE, 40], ['KYgmOTLbuqE', 'Focus and directrix of a parabola', OCT, 34], ['pe8Dm_FUpdU', 'Focus and directrix, short introduction', 'Khan Academy', 4]]
});
topic('vec', 'math', 'Vectors', {
  intro: 'Usually around question 44. Some are free marks, some need a sketch.',
  lesson: [
    ['Coordinates', r`Work on each coordinate separately: $3(1,2)-2(3,-1)=(-3,8)$. Length $|\mathbf a|=\sqrt{x^2+y^2}$. Dot product $\mathbf a\cdot\mathbf b=x_1x_2+y_1y_2=|\mathbf a||\mathbf b|\cos\theta$.`],
    ['Parallel and perpendicular', r`Perpendicular: $\mathbf a\cdot\mathbf b=0$. Parallel: $x_1y_2-x_2y_1=0$, or one is a multiple of the other. Three points $A,B,D$ are on one line when $\overrightarrow{AB}$ is a multiple of $\overrightarrow{BD}$.`],
    ['In a triangle', r`If $D$ is the midpoint of $BC$, then $\overrightarrow{AD}=\tfrac12(\overrightarrow{AB}+\overrightarrow{AC})$. Subtraction: $\overrightarrow{AC}-\overrightarrow{AB}=\overrightarrow{BC}$, pointing to the first one.`],
    ['Shortest combination', r`$\mathbf c=\lambda\mathbf a+(1-\lambda)\mathbf b$ always ends on the line through the tips of $\mathbf a$ and $\mathbf b$. The minimum of $|\mathbf c|$ is the height from the origin to that line. This was question 44 in June 2026.`]],
  fig: () => svg(300, 170, arrow(40, 140, 120, 30, 'B', 2, -8) + arrow(40, 140, 250, 140, 'C', 8, 5) + '<path class="c3 dash" d="M120 30L250 140"/>' + arrow(40, 140, 183, 86, 'D', 8, -2) + '<text x="22" y="146">A</text>', 'Median AD of triangle ABC as a vector'),
  rules: ['AB = B − A: end minus start.', 'Dot product is a number, not a vector.', '|a + b|² = |a|² + 2a·b + |b|².'],
  ex: {q: r`$|\mathbf a|=2$, $|\mathbf b|=3$, angle $60^\circ$. Find $|\mathbf a+\mathbf b|$.`, s: [r`$\mathbf a\cdot\mathbf b=2\cdot3\cdot\tfrac12=3$.`, r`$|\mathbf a+\mathbf b|^2=4+6+9=19$.`, r`$|\mathbf a+\mathbf b|=\sqrt{19}$.`]},
  traps: ['Subtracting in the wrong order.', 'Adding lengths instead of vectors.'],
  f: [['Length', r`|\mathbf a|=\sqrt{x^2+y^2}`, ''], ['Dot product', r`\mathbf a\cdot\mathbf b=x_1x_2+y_1y_2=|\mathbf a||\mathbf b|\cos\theta`, ''], ['Perpendicular', r`x_1x_2+y_1y_2=0`, ''], ['Parallel', r`x_1y_2-x_2y_1=0`, ''], ['Median', r`\overrightarrow{AD}=\tfrac12(\overrightarrow{AB}+\overrightarrow{AC})`, '']],
  v: [['T0Nu32AO10k', 'CSCA Maths chapter 12: Vectors', EDGE, 36], ['VzX8KJKFhlM', 'Dot product of two vectors', OCT, 35], ['0iNrGpwZwog', 'The vector dot product', 'Professor Dave Explains', 6]]
});
topic('cplx', 'math', 'Complex numbers', {
  intro: 'Exactly one question in most papers, near the end.',
  lesson: [
    ['Arithmetic', r`$i^2=-1$ and powers repeat every four: $i,-1,-i,1$. To divide, multiply top and bottom by the conjugate of the bottom: $\dfrac{4i}{1+i}=\dfrac{4i(1-i)}2=2+2i$.`],
    ['Conjugate and modulus', r`For $z=a+bi$: $\bar z=a-bi$, $|z|=\sqrt{a^2+b^2}$ and $z\bar z=|z|^2$. $|z-z_0|$ is the distance between two points in the plane, so $|z|\le1$ is a disc.`],
    ['Roots', r`A real quadratic with negative discriminant has two conjugate roots. The roots of $z^2-2z+2=0$ are $1\pm i$, and $(1+i)^2=2i$ makes high powers easy. If $\omega^3=1$ and $\omega\ne1$, then $1+\omega+\omega^2=0$.`]],
  fig: () => plot({x: [-1, 4], y: [-3, 3], xl: 'Re', yl: 'Im', curves: [{pts: [[0, 0], [3, 2]]}, {pts: [[0, 0], [3, -2]], k: 2}], marks: [[3, 2, 'z = 3 + 2i', -66, -9], [3, -2, 'z̄ = 3 − 2i', -66, 19]], alt: 'A complex number and its conjugate'}),
  rules: ['Only the imaginary part changes sign in the conjugate.', 'i⁴ = 1: divide the exponent by 4 and use the remainder.', 'Real and imaginary parts match separately.'],
  ex: {q: r`Find the conjugate of $\dfrac{4i}{1+i}$.`, s: [r`$\dfrac{4i}{1+i}=\dfrac{4i(1-i)}{(1+i)(1-i)}=\dfrac{4i+4}2=2+2i$.`, r`Conjugate: $2-2i$.`]},
  traps: ['Stopping at z when the question asks for its conjugate.', 'Forgetting that i² = −1 turns −i² into +1.'],
  f: [['Powers of i', r`i^2=-1,\ i^3=-i,\ i^4=1`, ''], ['Modulus', r`|z|=\sqrt{a^2+b^2}`, ''], ['Conjugate product', r`z\bar z=a^2+b^2`, ''], ['Division', r`\frac{a+bi}{c+di}=\frac{(a+bi)(c-di)}{c^2+d^2}`, ''], ['Cube roots of 1', r`1+\omega+\omega^2=0`, r`$\omega^3=1,\ \omega\ne1$`]],
  v: [['MfHidGDLoFY', 'CSCA Maths chapter 13: Complex numbers', EDGE, 33], ['EfRRpVB62Ko', 'Dividing complex numbers', OCT, 6], ['BZxZ_eEuJBM', 'Complex conjugates', 'Khan Academy', 8]]
});
topic('solid', 'math', 'Solid geometry', {
  intro: 'Listed in the syllabus but rarely reported in the past papers. Know the volume formulas.',
  lesson: [
    ['Volumes', r`Prism and cylinder: base × height. Cone and pyramid: one third of that. Sphere: $\tfrac43\pi R^3$, surface $4\pi R^2$.`],
    ['Boxes and spheres', r`The diagonal of a box is $\sqrt{a^2+b^2+c^2}$, and it is the <b>diameter</b> of the sphere around the box. A sphere inside a cube has diameter equal to the edge.`],
    ['Space coordinates', r`Distance works as in the plane with one more term: $\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}$. For cones, $l^2=r^2+h^2$ and the curved surface is $\pi rl$.`]],
  fig: () => svg(280, 190, '<path class="c1" d="M50 70H180V170H50zM50 70L100 30H230L180 70M230 30V130L180 170"/><path class="c3 dash" d="M100 30V130H230M100 130L50 170"/><path class="c2" d="M50 170L230 30"/><text x="110" y="186">a</text><text x="210" y="162">b</text><text x="236" y="84">c</text><text x="118" y="98">d</text>', 'Box with edges a, b, c and space diagonal d'),
  rules: ['Cone and pyramid: divide by 3.', 'Scale lengths by k: area by k², volume by k³.', 'Halve the diagonal to get the radius.'],
  ex: {q: r`A box $1\times2\times2$ has all corners on a sphere. Find the sphere’s surface area.`, s: [r`Diagonal $=\sqrt{1+4+4}=3=2R$.`, r`$S=4\pi R^2=9\pi$.`]},
  traps: ['Using the diagonal as the radius.', 'Using the slant height as the height of a cone.'],
  f: [['Cone, pyramid', r`V=\tfrac13Sh`, ''], ['Sphere', r`V=\tfrac43\pi R^3,\quad S=4\pi R^2`, ''], ['Cone surface', r`S=\pi rl+\pi r^2,\quad l=\sqrt{r^2+h^2}`, ''], ['Box diagonal', r`d=\sqrt{a^2+b^2+c^2}`, ''], ['Distance in space', r`|AB|=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}`, '']],
  v: [['MCOizfjdO00', 'CSCA Maths chapter 14: Solid geometry', EDGE, 33], ['VYGrZZEPq5Y', 'Volume of solids', OCT, 12]]
});
topic('prob', 'math', 'Probability', {
  intro: 'The last question in most papers. The story changes, the counting does not.',
  lesson: [
    ['Counting', r`$P=\dfrac{\text{good outcomes}}{\text{all outcomes}}$ when every outcome is equally likely. Choosing without order uses $C_n^k$, with order $A_n^k$.`],
    ['Multiply or add', r`Steps that both happen: multiply. Separate cases: add. <b>Without replacement</b> the second fraction changes: from balls 1 to 5, odd then even is $\tfrac35\cdot\tfrac24=\tfrac3{10}$.`],
    ['Use the opposite', r`“At least one” is easier as $1-P(\text{none})$. “At least two share” is $1-P(\text{all different})$: three people and 12 zodiac signs give $1-\tfrac{12\cdot11\cdot10}{12^3}=\tfrac{17}{72}$.`],
    ['A series that stops', r`For a 4 : 1 result in a best-of-seven, the winner takes game five and exactly three of the first four. Fix the last game, then count the rest.`]],
  rules: ['Decide first: replacement or not.', 'At least → use the complement.', 'Independent events multiply.', 'Check that all cases add up to 1.'],
  ex: {q: r`A bag has 3 red and 2 blue balls. Two are drawn together. Find $P$(different colours).`, s: [r`All pairs: $C_5^2=10$.`, r`One of each: $3\times2=6$.`, r`$P=\tfrac6{10}=\tfrac35$.`]},
  traps: ['Counting order in the top but not in the bottom.', 'Forgetting the second order: red then blue, and blue then red.'],
  f: [['Classical', r`P(A)=\frac{m}{n}`, ''], ['Combinations', r`C_n^k=\frac{n!}{k!(n-k)!}`, ''], ['Complement', r`P(\bar A)=1-P(A)`, ''], ['Independent', r`P(AB)=P(A)P(B)`, ''], ['Repeated trials', r`P(X=k)=C_n^kp^k(1-p)^{n-k}`, '']],
  v: [['fgIJiiEdaqo', 'CSCA Maths chapter 15: Probability and statistics', EDGE, 34], ['94AmzeR9n2w', 'Multiplication and addition rules', OCT, 10], ['LS-_ihDKr2M', 'Independent and dependent events', 'Simple Learning Pro', 6]]
});
topic('stat', 'math', 'Data and normal distribution', {
  intro: 'On the syllabus and quick to learn. Seldom reported in past papers.',
  lesson: [
    ['Centre and spread', r`Mean $\bar x$ is the sum divided by the count. Median is the middle value after sorting. Variance is the average squared distance from the mean, and the standard deviation is its square root.`],
    ['Changing the data', r`If every value becomes $ax+b$, the mean becomes $a\bar x+b$, the variance becomes $a^2s^2$ and the standard deviation $|a|s$. Adding a constant never changes the spread.`],
    ['Normal curve', r`$X\sim N(\mu,\sigma^2)$ is symmetric about $\mu$. About 68.3% lies within $\sigma$, 95.4% within $2\sigma$, 99.7% within $3\sigma$. Bigger $\sigma$ means a lower, wider curve.`]],
  fig: () => plot({x: [-3.5, 3.5], y: [0, 0.45], w: 360, h: 190, grid: false, xl: '', yl: '', curves: [{f: x => 0.3989 * Math.exp(-x * x / 2)}, {pts: [[-1, 0], ...Array.from({length: 21}, (_, i) => [-1 + i / 10, 0.3989 * Math.exp(-((-1 + i / 10) ** 2) / 2)]), [1, 0]], k: 2, fill: 1}], marks: [[0, 0, 'μ', -4, 17, 'nodot'], [-1, 0, 'μ−σ', -14, 17, 'nodot'], [1, 0, 'μ+σ', -12, 17, 'nodot'], [0, 0.15, '68.3%', -17, 0, 'nodot']], alt: 'Normal curve with 68.3 percent within one standard deviation'}),
  rules: ['Sort before you find the median.', 'Variance scales by a², not a.', 'In N(μ, σ²) the second number is the variance.', 'P(X > μ) = 1/2.'],
  ex: {q: r`$X\sim N(3,\sigma^2)$ and $P(X<5)=0.8$. Find $P(1<X<3)$.`, s: [r`$P(3<X<5)=0.8-0.5=0.3$.`, r`$1$ and $5$ are the same distance from 3, so $P(1<X<3)=0.3$.`]},
  traps: ['Taking N(2, 9) to mean σ = 9.', 'Adding the constant to the variance.'],
  f: [['Mean', r`\bar x=\frac{x_1+\dots+x_n}n`, ''], ['Variance', r`s^2=\frac1n\sum(x_i-\bar x)^2`, ''], ['Linear change', r`\overline{ax+b}=a\bar x+b,\quad s^2_{ax+b}=a^2s^2`, ''], ['Normal bands', r`68.3\%,\ 95.4\%,\ 99.7\%`, r`within $\sigma,\ 2\sigma,\ 3\sigma$`]],
  v: [['fgIJiiEdaqo', 'CSCA Maths chapter 15: Probability and statistics', EDGE, 34], ['mtbJbDwqWLE', 'The normal distribution and the 68-95-99.7 rule', 'Simple Learning Pro', 8]]
});

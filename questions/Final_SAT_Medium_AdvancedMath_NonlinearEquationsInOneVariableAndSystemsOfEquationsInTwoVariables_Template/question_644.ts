import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 644
* 
* Count the points where the graphs of a parabola and a line intersect.
* The answer is 0, 1 or 2; the figure is a plain SVG drawn to equal scale.
*/

export const generator_644 = {
 metadata: {
   id: "644",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // Parabola y = s(x - h)^2 + k and a line. Before, the graphs always met
   // twice, so the answer was 2 in every draw; the stem said "above" for a
   // figure that is not above it; the curves ran past the axes; and rounded
   // points were shown as exact. Now the graphs meet 0, 1 or 2 times, every
   // point of intersection has whole number coordinates inside the grid, and
   // graphs that do not meet are at least 2 units apart vertically.
   const count = getRandomElement([0, 1, 2]);
   const MIN = -6, MAX = 6;
   let s = 1, h = 0, k = 0, m = 0, b = 0, vertical = false;
   let points: Array<[number, number]> = [];
   for (;;) {
     s = getRandomElement([1, -1]);
     h = getRandomInt(-3, 3);
     k = s > 0 ? getRandomInt(-4, 2) : getRandomInt(-2, 4);
     const parabola = (x: number) => s * (x - h) * (x - h) + k;
     vertical = false;
     if (count === 1) {
       // A horizontal line through the vertex or a vertical line: both show
       // one point clearly, unlike a slanted tangent line.
       m = 0;
       b = k;
       points = [[h, k]];
       vertical = getRandomElement([true, false]);
       if (vertical) {
         const c = getRandomInt(-5, 5);
         points = [[c, parabola(c)]];
         if (c === 0 || Math.abs(parabola(c)) > 5) continue;
       } else if (k === 0) continue; // the line would hide the x-axis
       break;
     }
     m = getRandomInt(-2, 2);
     b = getRandomInt(-5, 5);
     if (m === 0 && b === 0) continue;
     // Smallest value of s * (parabola - line); the graphs meet when it is <= 0
     const gap = s * (k - m * h - b) - (m * m) / 4;
     if (count === 0) {
       if (gap >= 2 && gap <= 6) break;
       continue;
     }
     if (gap > -2.25) continue; // keep the two points at least 3 units apart in x
     const mid = h + (s * m) / 2;
     const half = Math.sqrt(-gap);
     const xs = [mid - half, mid + half];
     points = xs.map(x => [x, m * x + b] as [number, number]);
     if (points.every(([x, y]) => Number.isInteger(x) && Math.abs(x) <= 5 && Math.abs(y) <= 4)) break;
   }

   // Figure: equal scale on both axes, a grid line at every unit, and both
   // graphs cut exactly at the edge of the grid.
   const u = 24, left = 34, top = 22;
   const width = left + (MAX - MIN) * u + 24;
   const height = top + (MAX - MIN) * u + 26;
   const sx = (x: number) => left + (x - MIN) * u;
   const sy = (y: number) => top + (MAX - y) * u;
   const num = (n: number) => (n < 0 ? `\u2212${-n}` : `${n}`);
   const seg = (x1: number, y1: number, x2: number, y2: number, style: string) =>
     `<line x1="${sx(x1).toFixed(1)}" y1="${sy(y1).toFixed(1)}" x2="${sx(x2).toFixed(1)}" y2="${sy(y2).toFixed(1)}" ${style} />`;
   const gridStyle = 'stroke="currentColor" stroke-opacity="0.18" stroke-width="1"';
   const axisStyle = 'stroke="currentColor" stroke-width="1.8"';
   const lineStyle = 'stroke="#ef4444" stroke-width="2.5"';

   const parts: string[] = [];
   for (let g = MIN; g <= MAX; g++) {
     parts.push(seg(g, MIN, g, MAX, gridStyle), seg(MIN, g, MAX, g, gridStyle));
     if (g % 2 === 0) {
       parts.push(`<text x="${sx(g)}" y="${sy(MIN) + 16}" text-anchor="middle" font-size="11" fill="currentColor">${num(g)}</text>`);
       parts.push(`<text x="${sx(MIN) - 7}" y="${sy(g) + 4}" text-anchor="end" font-size="11" fill="currentColor">${num(g)}</text>`);
     }
   }
   parts.push(seg(MIN, 0, MAX, 0, axisStyle), seg(0, MIN, 0, MAX, axisStyle));
   parts.push(`<text x="${sx(MAX) + 8}" y="${sy(0) + 4}" font-size="13" font-style="italic" fill="currentColor">x</text>`);
   parts.push(`<text x="${sx(0)}" y="${top - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`);

   const reach = Math.sqrt(s > 0 ? MAX - k : k - MIN);
   const from = Math.max(MIN, h - reach), to = Math.min(MAX, h + reach);
   const curve: string[] = [];
   for (let i = 0; i <= 80; i++) {
     const x = from + (i / 80) * (to - from);
     curve.push(`${sx(x).toFixed(1)},${sy(s * (x - h) * (x - h) + k).toFixed(1)}`);
   }
   parts.push(`<polyline points="${curve.join(' ')}" fill="none" stroke="#3b82f6" stroke-width="2.5" />`);

   if (vertical) {
     parts.push(seg(points[0][0], MIN, points[0][0], MAX, lineStyle));
   } else if (m === 0) {
     parts.push(seg(MIN, b, MAX, b, lineStyle));
   } else {
     const e1 = (MIN - b) / m, e2 = (MAX - b) / m;
     const x1 = Math.max(MIN, Math.min(e1, e2)), x2 = Math.min(MAX, Math.max(e1, e2));
     parts.push(seg(x1, m * x1 + b, x2, m * x2 + b, lineStyle));
   }

   const figureCode = `<div style="width:100%;max-width:${width}px;margin:0 auto;"><svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graphs of a parabola and a line in the xy-plane">${parts.join('')}</svg></div>`;

   // Options 0 to 3, each with the reason that fits this figure
   const pt = (p: [number, number]) => `$(${p[0]}, ${p[1]})$`;
   const work = count === 2
     ? `The line and the parabola shown intersect at exactly two points, ${pt(points[0])} and ${pt(points[1])}, so the system has 2 solutions.`
     : count === 1
       ? (vertical
         ? `The vertical line shown crosses the parabola at exactly one point, ${pt(points[0])}, so the system has 1 solution.`
         : `The horizontal line shown touches the parabola at exactly one point, its vertex ${pt(points[0])}, so the system has 1 solution.`)
       : `The line shown stays ${s > 0 ? 'below' : 'above'} the parabola, so the graphs have no point in common and the system has 0 solutions.`;
   const reasonFor = (n: number): string => {
     if (n === count) return '';
     if (n === 3) return '3 is more than the number of points a line and a parabola can have in common, which is at most 2';
     if (n === 0) return count === 2
       ? '0 would mean that the graphs never intersect, but they intersect at two points'
       : `0 would mean that the graphs never intersect, but they meet at ${pt(points[0])}`;
     if (n === 1) return count === 2
       ? '1 counts only one of the two points of intersection'
       : '1 would mean that the graphs meet at one point, but they never meet';
     return count === 1
       ? `2 is the greatest number of points a line and a parabola can have in common, but these graphs meet only at ${pt(points[0])}`
       : '2 is the greatest number of points a line and a parabola can have in common, but these graphs never meet';
   };
   const optionsData = [0, 1, 2, 3].map(n => ({ text: `$${n}$`, isCorrect: n === count, reason: reasonFor(n) }));

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(o => o.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   return {
     questionText: `A system of equations consists of a quadratic equation and a linear equation. The graphs of the equations in this system are shown in the $xy$-plane. How many solutions does this system have?`,
     figureCode,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: `Choice ${correctOption.letter} is correct. Each solution to a system of two equations corresponds to a point where the graphs of the equations intersect. ${work} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
   };
 }
};

import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1293
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius²: 7, shift: 96 units]
 * - Difficulty factors: [Translation doesn't change radius]
 * - Distractor patterns: [Thinking radius changes with translation]
 * - Constraints: [Radius constant under translation]
 * - Question type: [Figure→Fill in blank]
 * - Figure generation: [Two circles, original and translated - requires Mafs]
 */

export const generator_1293 = {
  metadata: {
    id: "1293",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate circle parameters
    const centerY = getRandomInt(4, 8);
    const rSquared = getRandomElement([5, 7, 10, 11, 13]);
    const radius = Math.sqrt(rSquared);

    // STEP 2: Translation
    const shift = getRandomInt(50, 120);

    // STEP 3: Figure for circle A only (circle B is not shown).
    // Before: the x-axis ran past its last tick label, the circle sat squeezed on
    // the left, negatives used a hyphen, the y label -1 ran into the x labels,
    // the axes had no x and y letters, and the letter A sat at the center as if
    // it named a point. Now one equal scale fills the box, ticks cover the whole
    // axis, negatives use a minus sign, and A labels the circle itself.
    const W = 460, H = 320, P = 34;
    const ymin = -1;
    const ymax = Math.ceil(centerY + radius) + 1;
    const s = (H - 2 * P) / (ymax - ymin);
    const xr = Math.floor((W - 2 * P) / s / 2);
    const xmin = -xr, xmax = xr;
    const left = W / 2 - xr * s, right = W / 2 + xr * s;
    const f = (n: number) => n.toFixed(2);
    const mx = (x: number) => W / 2 + x * s;
    const my = (y: number) => H - P - (y - ymin) * s;
    const sgn = (n: number) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);

    let out = '';
    out += `<line x1="${f(left)}" y1="${f(my(0))}" x2="${f(right)}" y2="${f(my(0))}" stroke="currentColor" stroke-width="1.5"/>`;
    out += `<line x1="${f(mx(0))}" y1="${f(my(ymax))}" x2="${f(mx(0))}" y2="${f(my(ymin))}" stroke="currentColor" stroke-width="1.5"/>`;
    for (let x = xmin; x <= xmax; x++) {
      if (x === 0) continue;
      out += `<line x1="${f(mx(x))}" y1="${f(my(0) - 3)}" x2="${f(mx(x))}" y2="${f(my(0) + 3)}" stroke="currentColor" stroke-width="1"/>`;
      out += `<text x="${f(mx(x))}" y="${f(my(0) + 15)}" text-anchor="middle" font-size="11" fill="currentColor">${sgn(x)}</text>`;
    }
    for (let y = 1; y <= ymax - 1; y++) {
      out += `<line x1="${f(mx(0) - 3)}" y1="${f(my(y))}" x2="${f(mx(0) + 3)}" y2="${f(my(y))}" stroke="currentColor" stroke-width="1"/>`;
      out += `<text x="${f(mx(0) - 7)}" y="${f(my(y) + 4)}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
    }
    out += `<text x="${f(right + 6)}" y="${f(my(0) + 4)}" font-size="13" font-style="italic" fill="currentColor">x</text>`;
    out += `<text x="${f(mx(0))}" y="${f(my(ymax) - 6)}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;
    out += `<circle cx="${f(mx(0))}" cy="${f(my(centerY))}" r="${f(radius * s)}" fill="none" stroke="#3b82f6" stroke-width="2"/>`;
    out += `<circle cx="${f(mx(0))}" cy="${f(my(centerY))}" r="2.5" fill="#3b82f6"/>`;
    // Label the circle (not its center) just outside it at the upper right.
    const lx = (radius + 0.5) * Math.SQRT1_2;
    out += `<text x="${f(mx(lx) + 4)}" y="${f(my(centerY + lx))}" font-size="14" fill="currentColor">A</text>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${out}</svg></div>`;

    const answer = 4 * rSquared;

    return {
      // Before: "Circle A shown is defined by" and "has the same radius but is
      // translated" read awkwardly, and the explanation did not start with the
      // answer or find the center of circle B.
      questionText: `Circle A, shown in the $xy$-plane, is defined by the equation $x^{2}+(y-${centerY})^{2}=${rSquared}$. Circle B (not shown) is the result of translating circle A to the right ${shift} units. The equation of circle B is $(x-h)^{2}+(y-k)^{2}=a$, where $h$, $k$, and $a$ are constants. What is the value of $4a$?`,
      figureCode,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. A circle with center $(p, q)$ and radius $r$ has the equation $(x-p)^{2}+(y-q)^{2}=r^{2}$. The equation of circle A, $x^{2}+(y-${centerY})^{2}=${rSquared}$, has this form with $p = 0$, $q = ${centerY}$, and $r^{2} = ${rSquared}$, so circle A has center $(0, ${centerY})$ and radius $\\sqrt{${rSquared}}$. Translating a circle to the right ${shift} units moves its center to $(${shift}, ${centerY})$ but does not change its radius, so circle B has the equation $(x-${shift})^{2}+(y-${centerY})^{2}=${rSquared}$. So $a = ${rSquared}$, and $4a = 4(${rSquared}) = ${answer}$.`
    };
  }
};

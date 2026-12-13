import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1464
 *
 * ANALYSIS:
 * - Context: Similar Right Triangles & Trigonometry.
 * - Given: Legs AB and BC of right triangle ABC (right angle at B).
 * - Find: sine or cosine of an angle of similar triangle DEF.
 * - Logic: corresponding angles are congruent, so the trig ratios are equal;
 *   find the hypotenuse with the Pythagorean theorem first.
 *
 * Fix (review): the stem said "as shown above"; the explanation did not start
 * with the answer, used markdown bold and bullets, and printed 3600, 3969, 7569
 * without commas; the answer was always 21/29 (fixed triple, always sin D); the
 * figure was a fixed shape that drew the longer leg shorter. Now the stem says
 * "as shown", the explanation is plain sentences opening with The correct answer
 * is, large numbers carry commas, the triple, scale, angle (D or F) and ratio
 * (sine or cosine) vary, and the figure is drawn to scale.
 */

export const generator_1464 = {
  metadata: {
    id: "1464",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Primitive triples: the ratios are already reduced and at most 5 characters.
    const triples: [number, number, number][] = [
      [8, 15, 17],
      [7, 24, 25],
      [20, 21, 29],
      [12, 35, 37],
      [28, 45, 53],
      [33, 56, 65]
    ];
    const [p, q, h] = getRandomElement(triples);
    const swap = getRandomElement([true, false]);
    const abP = swap ? q : p; // primitive AB (horizontal leg)
    const bcP = swap ? p : q; // primitive BC (vertical leg)
    const k = getRandomInt(1, 3);
    const AB = abP * k;
    const BC = bcP * k;
    const AC = h * k;

    const target = getRandomElement(['D', 'F']);
    const fn = getRandomElement(['sin', 'cos']);
    const src = target === 'D' ? 'A' : 'C';
    // Opposite and adjacent legs for the source angle in triangle ABC.
    const oppName = src === 'A' ? 'BC' : 'AB';
    const adjName = src === 'A' ? 'AB' : 'BC';
    const oppLen = src === 'A' ? BC : AB;
    const adjLen = src === 'A' ? AB : BC;
    const oppP = src === 'A' ? bcP : abP;
    const adjP = src === 'A' ? abP : bcP;
    const legName = fn === 'sin' ? oppName : adjName;
    const legLen = fn === 'sin' ? oppLen : adjLen;
    const ansN = fn === 'sin' ? oppP : adjP;
    const legWord = fn === 'sin' ? 'opposite' : 'adjacent to';
    const fnWord = fn === 'sin' ? 'sine' : 'cosine';

    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const fr = (a: number, b: number) => `\\frac{${a}}{${b}}`;
    const ratioStep = k === 1 ? fr(legLen, AC) : `${fr(legLen, AC)} = ${fr(ansN, h)}`;

    // Figure drawn to scale: A bottom left, B bottom right (right angle), C top right.
    const maxW = 280, maxH = 190;
    const sc = Math.min(maxW / AB, maxH / BC);
    const W = Math.round(AB * sc * 10) / 10;
    const V = Math.round(BC * sc * 10) / 10;
    const Ax = 40, Ay = 25 + V;
    const Bx = Ax + W, By = Ay;
    const Cx = Bx, Cy = 25;
    const mk = Math.min(14, W / 4, V / 4);
    const vbW = Math.ceil(Bx + 60);
    const vbH = Math.ceil(Ay + 35);
    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${vbW} ${vbH}" style="width:100%;max-width:${vbW + 40}px;height:auto;display:block;margin:0 auto;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
<polygon points="${Ax},${Ay} ${Bx},${By} ${Cx},${Cy}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<polyline points="${Bx},${By - mk} ${Bx - mk},${By - mk} ${Bx - mk},${By}" fill="none" stroke="currentColor" stroke-width="1.5" />
<text x="${Ax - 8}" y="${Ay + 6}" font-size="16" font-style="italic" fill="currentColor" text-anchor="end">A</text>
<text x="${Bx + 8}" y="${By + 6}" font-size="16" font-style="italic" fill="currentColor">B</text>
<text x="${Cx + 8}" y="${Cy + 4}" font-size="16" font-style="italic" fill="currentColor">C</text>
<text x="${(Ax + Bx) / 2}" y="${Ay + 22}" font-size="15" fill="currentColor" text-anchor="middle">${AB}</text>
<text x="${Bx + 8}" y="${(By + Cy) / 2 + 5}" font-size="15" fill="currentColor">${BC}</text>
</svg></div>`;

    return {
      questionText: `Triangle $ABC$ is a right triangle with the right angle at $B$, as shown. Triangle $DEF$ (not shown) is similar to triangle $ABC$, where vertex $D$ corresponds to vertex $A$, vertex $E$ corresponds to vertex $B$, and vertex $F$ corresponds to vertex $C$. What is the value of $\\${fn} ${target}$?`,
      figureCode: svgCode,
      options: [],
      correctAnswer: `${ansN}/${h}`,
      explanation: `The correct answer is $${fr(ansN, h)}$, which can be entered as ${ansN}/${h}. Since triangle $DEF$ is similar to triangle $ABC$ and vertex $${target}$ corresponds to vertex $${src}$, angle $${target}$ is congruent to angle $${src}$, so $\\${fn} ${target} = \\${fn} ${src}$. In right triangle $ABC$, the hypotenuse is $AC$, the side opposite the right angle. By the Pythagorean theorem, $AC^2 = AB^2 + BC^2 = ${AB}^2 + ${BC}^2 = ${fm(AB * AB)} + ${fm(BC * BC)} = ${fm(AC * AC)}$, so $AC = ${AC}$. The ${fnWord} of an angle is the length of the leg ${legWord} the angle divided by the length of the hypotenuse. The leg ${legWord} angle $${src}$ is $${legName} = ${legLen}$, so $\\${fn} ${src} = ${ratioStep}$. Therefore, $\\${fn} ${target} = ${fr(ansN, h)}$.`
    };
  }
};

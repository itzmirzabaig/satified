import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 888
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Hypotenuse: 8, 30° angle, opposite side: 4 (half hypotenuse)]
 * - Difficulty factors: [30-60-90 triangle properties, side opposite 30° is half hypotenuse]
 * - Distractor patterns: [Fill-in-the-blank, no multiple choice]
 * - Constraints: [Must be 30-60-90 triangle, answer is half the hypotenuse]
 * - Question type: [Figure→Fill-in-the-blank]
 * - Figure generation: [30-60-90 triangle with labeled angles]
 */

export const generator_888 = {
  metadata: {
    id: "888",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  // Fixed (Q1359): the stem said "shown above", called the unknown "side x" and used the
  // hyphenated "30-degree"; the explanation did not start with "The correct answer is N." and
  // used the hyphenated "30-60-90"; the figure used a hard coded blue that ignores dark mode;
  // and every draw gave the hypotenuse with angle P and asked for the short leg. Now the figure
  // is drawn to true proportions in currentColor, the given angle is P (30 degrees) or Q
  // (60 degrees), and the given side and asked side vary: hypotenuse to short leg, short leg to
  // hypotenuse, or long leg (a multiple of the square root of 3) to short leg or hypotenuse.
  generate: (): QuestionData => {
    // STEP 1: Side lengths. Short leg k (opposite the 30 degree angle at P), hypotenuse 2k,
    // long leg k times the square root of 3 (opposite the 60 degree angle at Q).
    const k = getRandomInt(3, 15);
    const hyp = 2 * k;
    // 0: given PQ, ask QR; 1: given QR, ask PQ; 2: given PR, ask QR; 3: given PR, ask PQ
    const mode = getRandomInt(0, 3);
    const givenAngleP = getRandomInt(0, 1) === 0; // state angle P = 30 or angle Q = 60
    const answer = mode === 0 || mode === 2 ? k : hyp;

    // STEP 2: Figure to true proportions. P (30 degrees) at lower left, R (right angle) at
    // lower right, Q (60 degrees) above R. Long leg PR : short leg QR = sqrt(3) : 1.
    const W = 420, H = 290, M = 50;
    const s = Math.min((W - 2 * M) / (k * Math.sqrt(3)), (H - 2 * M) / k);
    const L = k * Math.sqrt(3) * s, S = k * s;
    const x0 = (W - L) / 2;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const Px = r1(x0), Py = H - M;
    const Rx = r1(x0 + L), Ry = H - M;
    const Qx = Rx, Qy = r1(H - M - S);
    const box = 12;
    // Label only the given side and the asked side x, so no extra length gives the answer away.
    const lblPQ = mode === 1 || mode === 3 ? 'x' : mode === 0 ? String(hyp) : '';
    const lblQR = mode === 0 || mode === 2 ? 'x' : mode === 1 ? String(k) : '';
    const lblPR = mode >= 2 ? `${k}\u221A3` : '';
    const it = (t: string) => (t === 'x' ? ' font-style="italic"' : '');
    // Hypotenuse label: offset outward (up and left) from the midpoint of PQ.
    const hx = r1((Px + Qx) / 2 - 0.5 * 18), hy = r1((Py + Qy) / 2 - (Math.sqrt(3) / 2) * 18);
    // Angle arc and label at the given angle.
    const ar = 36;
    const angleMark = givenAngleP
      ? `<path d="M ${r1(Px + ar)} ${Py} A ${ar} ${ar} 0 0 0 ${r1(Px + ar * Math.cos(Math.PI / 6))} ${r1(Py - ar * Math.sin(Math.PI / 6))}" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
        `<text x="${r1(Px + 52 * Math.cos(Math.PI / 12))}" y="${r1(Py - 52 * Math.sin(Math.PI / 12) + 5)}" text-anchor="start" font-size="15" fill="currentColor">30°</text>`
      : `<path d="M ${Qx} ${r1(Qy + ar)} A ${ar} ${ar} 0 0 1 ${r1(Qx - ar * Math.sqrt(3) / 2)} ${r1(Qy + ar / 2)}" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
        `<text x="${r1(Qx - 52 * 0.5)}" y="${r1(Qy + 52 * Math.sqrt(3) / 2 + 5)}" text-anchor="end" font-size="15" fill="currentColor">60°</text>`;
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${Px},${Py} ${Rx},${Ry} ${Qx},${Qy}" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M ${Rx} ${Ry - box} L ${Rx - box} ${Ry - box} L ${Rx - box} ${Ry}" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      angleMark +
      `<text x="${r1(Px - 8)}" y="${r1(Py + 18)}" text-anchor="end" font-size="16" fill="currentColor">P</text>` +
      `<text x="${r1(Rx + 8)}" y="${r1(Ry + 18)}" text-anchor="start" font-size="16" fill="currentColor">R</text>` +
      `<text x="${Qx}" y="${r1(Qy - 10)}" text-anchor="middle" font-size="16" fill="currentColor">Q</text>` +
      (lblPQ ? `<text x="${hx}" y="${hy}" text-anchor="end" font-size="16" fill="currentColor"${it(lblPQ)}>${lblPQ}</text>` : '') +
      (lblQR ? `<text x="${r1(Rx + 10)}" y="${r1((Ry + Qy) / 2 + 5)}" text-anchor="start" font-size="16" fill="currentColor"${it(lblQR)}>${lblQR}</text>` : '') +
      (lblPR ? `<text x="${r1((Px + Rx) / 2)}" y="${r1(Py + 24)}" text-anchor="middle" font-size="16" fill="currentColor">${lblPR}</text>` : '') +
      `</svg></div>`;

    // STEP 3: Stem and explanation.
    const angleGiven = givenAngleP
      ? `the measure of $\\angle P$ is $30^{\\circ}$`
      : `the measure of $\\angle Q$ is $60^{\\circ}$`;
    const angleStep = givenAngleP
      ? `Since the measure of $\\angle R$ is $90^{\\circ}$ and the measure of $\\angle P$ is $30^{\\circ}$, the measure of $\\angle Q$ is $180^{\\circ} - 90^{\\circ} - 30^{\\circ} = 60^{\\circ}$.`
      : `Since the measure of $\\angle R$ is $90^{\\circ}$ and the measure of $\\angle Q$ is $60^{\\circ}$, the measure of $\\angle P$ is $180^{\\circ} - 90^{\\circ} - 60^{\\circ} = 30^{\\circ}$.`;
    const sides = `In a right triangle with acute angles of $30^{\\circ}$ and $60^{\\circ}$, the leg opposite the $30^{\\circ}$ angle is half the length of the hypotenuse, and the leg opposite the $60^{\\circ}$ angle is $\\sqrt{3}$ times the length of the leg opposite the $30^{\\circ}$ angle. Here, $QR$ is opposite $\\angle P$, $PR$ is opposite $\\angle Q$, and the hypotenuse $PQ$ is opposite the right angle.`;
    const givenSide = mode === 0 ? `$PQ = ${hyp}$` : mode === 1 ? `$QR = ${k}$` : `$PR = ${k}\\sqrt{3}$`;
    let steps: string;
    if (mode === 0) {
      steps = `Since $PQ = ${hyp}$, the length of $QR$ is $\\frac{${hyp}}{2} = ${k}$, so $x = ${k}$.`;
    } else if (mode === 1) {
      steps = `Since $QR = ${k}$, the hypotenuse is twice as long: $PQ = 2(${k}) = ${hyp}$, so $x = ${hyp}$.`;
    } else if (mode === 2) {
      steps = `So $PR = \\sqrt{3} \\cdot QR$, which gives $${k}\\sqrt{3} = \\sqrt{3} \\cdot QR$. Dividing both sides by $\\sqrt{3}$ gives $QR = ${k}$, so $x = ${k}$.`;
    } else {
      steps = `So $PR = \\sqrt{3} \\cdot QR$, which gives $${k}\\sqrt{3} = \\sqrt{3} \\cdot QR$. Dividing both sides by $\\sqrt{3}$ gives $QR = ${k}$. The hypotenuse is twice as long as $QR$, so $PQ = 2(${k}) = ${hyp}$, and $x = ${hyp}$.`;
    }

    return {
      questionText: `In the figure, triangle $PQR$ has a right angle at $R$, and ${angleGiven}. If ${givenSide}, what is the value of $x$?`,
      figureCode,
      options: [], // Fill-in-the-blank
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. ${angleStep} ${sides} ${steps}`
    };
  }
};

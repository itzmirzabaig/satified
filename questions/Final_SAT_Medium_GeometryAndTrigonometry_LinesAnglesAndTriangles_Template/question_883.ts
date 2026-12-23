import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 883
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [height1: 8-15, shadow1: 4-8, shadow2: 2-4]
 * - Difficulty factors: [Similar triangles, proportion setup, shadow word problem]
 * - Distractor patterns: [A: subtracted instead of proportion, C: multiplied instead, D: reversed ratio]
 * - Constraints: [height1/shadow1 = height2/shadow2]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Two similar right triangles representing trees and shadows]
 *
 * CURRENT VERSION (after the Q1354 fix):
 * - Height to shadow ratio p/q (above or below 1), tree heights p*m and shadows q*m.
 * - Asks for the other tree's height or the other tree's shadow length.
 * - Wrong choices (a = asked quantity, b = the other one): a1*b1/b2 (pairs in the wrong
 *   order), a1 + (b2 - b1) (keeps the difference instead of the ratio), a1*b2 (did not divide
 *   by b1). A redraw loop keeps every value a whole number and all four distinct.
 * - Figure drawn with one scale for both axes, so both sun rays have the same slope.
 */

export const generator_883 = {
  metadata: {
    id: "883",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1354): the figure was not to scale (heights and shadows used different scales, so a
  // 3 to 1 tree looked about 1 to 1) and used fixed green and blue strokes; the ratio of height to
  // shadow was always 2 or 3 and the shadow of the other tree was always shorter; it always asked
  // for the height; the wrong choice "sum of both heights" is not a real slip, and no reason named
  // its value. Now the ratio varies (including ratios below 1), the question asks for the other
  // tree's height or its shadow, the wrong choices are real slips whose reasons name their values,
  // and the figure is drawn in currentColor with one scale for both directions.
  generate: (): QuestionData => {
    const ratios: [number, number][] = [[2, 1], [3, 1], [3, 2], [5, 2], [4, 3], [5, 3], [5, 4], [3, 4], [2, 3]];
    let p = 2, q = 1, m1 = 2, m2 = 3;
    let h1 = 0, s1 = 0, h2 = 0, s2 = 0;
    let askHeight = true;
    let a1 = 0, b1 = 0, b2 = 0, answer = 0, dInv = 0, dAdd = 0, dMul = 0;
    const whole = (x: number) => Number.isInteger(x) && x > 0;
    do {
      [p, q] = getRandomElement(ratios);
      m1 = getRandomInt(2, 8);
      m2 = getRandomInt(2, 8);
      h1 = p * m1; s1 = q * m1; h2 = p * m2; s2 = q * m2;
      askHeight = getRandomInt(0, 1) === 0;
      // a = quantity asked about, b = the other quantity (the proportion is a1/b1 = a2/b2).
      a1 = askHeight ? h1 : s1;
      b1 = askHeight ? s1 : h1;
      b2 = askHeight ? s2 : h2;
      answer = askHeight ? h2 : s2;
      dInv = (a1 * b1) / b2;      // pairs the trees in the wrong order: x/a1 = b1/b2
      dAdd = a1 + (b2 - b1);      // keeps the difference the same instead of the ratio
      dMul = a1 * b2;             // multiplied by b2 but did not divide by b1
    } while (
      m1 === m2 ||
      Math.min(h1, h2) < 6 || Math.max(h1, h2) > 40 || Math.max(s1, s2) > 36 ||
      !whole(dInv) || !whole(dAdd) || dMul >= 1000 ||
      new Set([answer, dInv, dAdd, dMul]).size !== 4
    );

    const v = askHeight ? 'h' : 's';
    const aWord = askHeight ? 'height' : 'shadow length';
    const bWords = askHeight ? 'shadow lengths' : 'tree heights';
    const diff = b2 - b1;
    const addReason = diff > 0
      ? `$${dAdd}$ comes from adding the difference in ${bWords}, $${b2}-${b1}=${diff}$, to the first tree's ${aWord} of $${a1}$ feet, which keeps the difference the same instead of the ratio`
      : `$${dAdd}$ comes from subtracting the difference in ${bWords}, $${b1}-${b2}=${-diff}$, from the first tree's ${aWord} of $${a1}$ feet, which keeps the difference the same instead of the ratio`;
    const invReason = `$${dInv}$ comes from pairing the values in the wrong order, $\\frac{${v}}{${a1}}=\\frac{${b1}}{${b2}}$, which would make the tree with the longer shadow the shorter of the two trees`;
    const mulReason = `$${dMul}$ comes from multiplying the first tree's ${aWord} of $${a1}$ feet by $${b2}$ without dividing by $${b1}$`;

    // STEP 2: Figure with ONE scale for both directions, so the two sun rays are parallel.
    const W = 460, left = 44, gap = 56, right = 24, top = 16, bottom = 30;
    const scale = Math.min((W - left - gap - right) / (s1 + s2), 200 / Math.max(h1, h2));
    const H = Math.round(top + Math.max(h1, h2) * scale + bottom);
    const baseY = H - bottom;
    const x1 = left;
    const e1 = x1 + s1 * scale;
    const x2 = e1 + gap;
    const e2 = x2 + s2 * scale;
    const y1 = baseY - h1 * scale;
    const y2 = baseY - h2 * scale;
    const f = (n: number) => n.toFixed(1);
    const tri = (x: number, e: number, y: number, hLabel: string, sLabel: string, italicH: boolean, italicS: boolean) => `
      <line x1="${f(x)}" y1="${f(baseY)}" x2="${f(x)}" y2="${f(y)}" stroke="currentColor" stroke-width="3"/>
      <line x1="${f(x)}" y1="${f(baseY)}" x2="${f(e)}" y2="${f(baseY)}" stroke="currentColor" stroke-width="4"/>
      <line x1="${f(x)}" y1="${f(y)}" x2="${f(e)}" y2="${f(baseY)}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
      <polyline points="${f(x)},${f(baseY - 9)} ${f(x + 9)},${f(baseY - 9)} ${f(x + 9)},${f(baseY)}" fill="none" stroke="currentColor" stroke-width="1"/>
      <text x="${f(x - 7)}" y="${f((baseY + y) / 2 + 5)}" text-anchor="end" font-size="15" ${italicH ? 'font-style="italic" ' : ''}fill="currentColor">${hLabel}</text>
      <text x="${f((x + e) / 2)}" y="${f(baseY + 20)}" text-anchor="middle" font-size="15" ${italicS ? 'font-style="italic" ' : ''}fill="currentColor">${sLabel}</text>`;
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two trees standing on flat ground, each with its shadow and a dashed sun ray from the top of the tree to the end of its shadow">
      <line x1="10" y1="${f(baseY)}" x2="${W - 10}" y2="${f(baseY)}" stroke="currentColor" stroke-width="1"/>${tri(x1, e1, y1, String(h1), String(s1), false, false)}${tri(x2, e2, y2, askHeight ? 'h' : String(h2), askHeight ? String(s2) : 's', askHeight, !askHeight)}
    </svg></div>`;

    // STEP 3: Options.
    const optionsData = [
      { text: answer.toString(), isCorrect: true, reason: '' },
      { text: dInv.toString(), isCorrect: false, reason: invReason },
      { text: dAdd.toString(), isCorrect: false, reason: addReason },
      { text: dMul.toString(), isCorrect: false, reason: mulReason }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const questionText = askHeight
      ? `Two nearby trees are perpendicular to the ground, which is flat. One of these trees is $${h1}$ feet tall and has a shadow that is $${s1}$ feet long. At the same time, the shadow of the other tree is $${s2}$ feet long. How tall, in feet, is the other tree?`
      : `Two nearby trees are perpendicular to the ground, which is flat. One of these trees is $${h1}$ feet tall and has a shadow that is $${s1}$ feet long. At the same time, the other tree is $${h2}$ feet tall. How long, in feet, is the shadow of the other tree?`;

    const setup = askHeight
      ? `Let $h$ be the height, in feet, of the other tree.`
      : `Let $s$ be the length, in feet, of the shadow of the other tree.`;
    const ratioWords = askHeight ? 'height to shadow length' : 'shadow length to height';

    return {
      questionText,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: answer.toString(),
      explanation: `Choice ${correctOption.letter} is correct. ${setup} At the same moment, the sun's rays make the same angle with the flat ground, and each tree is perpendicular to the ground, so each tree, its shadow, and the sun's ray through the top of the tree form similar triangles. So the ratio of ${ratioWords} is the same for both trees: $\\frac{${a1}}{${b1}}=\\frac{${v}}{${b2}}$. Multiplying each side by $${b2}$ gives $${v}=\\frac{${a1} \\cdot ${b2}}{${b1}}=\\frac{${a1 * b2}}{${b1}}=${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

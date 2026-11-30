import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1191
 *
 * - Skill: Linear Equations In Two Variables (perpendicular lines, a constant to determine)
 *
 *   Math: line 1 is a1*x + b1*y = c1 with slope -a1/b1; line 2 is a2*x + k*y = c2
 *   with slope -a2/k. Perpendicular <=> (-a1/b1)(-a2/k) = -1 <=> k = -(a1*a2)/b1.
 *
 *   Distractors: {-K} (product of slopes is 1), {D} (equal slopes, parallel) and
 *   {-D} (opposite slopes, no reciprocal), where D = (a2*b1)/a1. Draws are
 *   constrained so all four values are integers and mutually distinct.
 *
 * - Review fixes: the choices and the answer carried their own letters, so the
 *   page showed "D. D. k = -4"; the -D reason ("neither the perpendicular nor a
 *   correct value") named no slip.
 */

export const generator_1191 = {
  metadata: {
    id: "1191",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Fallback values satisfy every condition in the loop below (K = -4, D = 1).
    let a1 = 6, b1 = 3, a2 = 2;
    for (let tries = 0; tries < 500; tries++) {
      const p = getRandomInt(2, 8);
      const q = getRandomInt(2, 6);
      const r = getRandomInt(2, 8);
      if ((p * r) % q !== 0 || (r * q) % p !== 0) continue; // K and D are integers
      if ((p * r) / q === (r * q) / p) continue;            // K and D differ in size
      a1 = p; b1 = q; a2 = r;
      break;
    }
    // c1 and c2 are not in the ratio a1 : a2, so k = D really gives two different
    // parallel lines rather than the same line twice.
    let c1 = 0, c2 = 0;
    do {
      c1 = getRandomInt(1, 12);
      c2 = getRandomInt(1, 12);
    } while (c1 * a2 === c2 * a1);

    const K = -(a1 * a2) / b1;
    const D = (a2 * b1) / a1;

    const optionsData = [
      { text: `$${K}$`, isCorrect: true, reason: '' },
      { text: `$${-K}$`, isCorrect: false, reason: `$${-K}$ makes the product of the slopes $1$ instead of $-1$` },
      { text: `$${D}$`, isCorrect: false, reason: `$${D}$ makes the two slopes equal, so the lines would be parallel rather than perpendicular` },
      { text: `$${-D}$`, isCorrect: false, reason: `$${-D}$ makes the two slopes opposites of each other instead of negative reciprocals` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In the $xy$-plane, the graphs of the equations $${a1}x + ${b1}y = ${c1}$ and $${a2}x + ky = ${c2}$ are perpendicular lines, where $k$ is a constant. What is the value of $k$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. In slope-intercept form, the first line $${a1}x + ${b1}y = ${c1}$ has slope $-\\frac{${a1}}{${b1}}$, and the second line $${a2}x + ky = ${c2}$ has slope $-\\frac{${a2}}{k}$. Two lines that are not vertical or horizontal are perpendicular exactly when the product of their slopes is $-1$, so $\\left(-\\frac{${a1}}{${b1}}\\right)\\left(-\\frac{${a2}}{k}\\right) = -1$, which gives $\\frac{${a1 * a2}}{${b1}k} = -1$. Multiplying both sides by $${b1}k$ gives $${a1 * a2} = -${b1}k$, so $k = -\\frac{${a1 * a2}}{${b1}} = ${K}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

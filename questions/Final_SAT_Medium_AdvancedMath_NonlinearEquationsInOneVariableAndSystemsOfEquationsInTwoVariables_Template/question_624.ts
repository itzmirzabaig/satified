import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 624
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [m: 2-6, n: 1-9, p: 2-10 building (mx + n)(x - p) = 0]
 * - Difficulty factors: [Factoring quadratic, positive solution]
 * - Constraints: [Must factor to integers; gcd(m, n) = 1 so the fraction is
 *   reduced and never a whole number]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REVIEW FIX:
 * - Two wrong choices were numbers copied from the work (the numerator n and
 *   the coefficient of x), not results of a real mistake. They are now n/m
 *   (lost the negative sign) and mp (divided by 2 instead of 2m in the
 *   quadratic formula).
 * - The fraction choice was plain text with a hyphen (-1/3); all choices are
 *   now set in math.
 * - Reasons were joined with a colon ("is incorrect: it is ..."); each one
 *   now starts with its value.
 * - The x term was always subtracted; it can now be added as well.
 */

export const generator_624 = {
  metadata: {
    id: "624",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const gcd = (u: number, v: number): number => (v === 0 ? u : gcd(v, u % v));

    // (mx + n)(x - p) = mx^2 + (n - mp)x - np, with solutions -n/m and p.
    // Redraw until n/m is reduced and the x coefficient is not -1, 0 or 1.
    // The choices p, -n/m, n/m and mp are then always different: n/m is never
    // a whole number because m >= 2 and gcd(m, n) = 1.
    let m = 2, n = 3, p = 7;
    for (let tries = 0; tries < 200; tries++) {
      const mm = getRandomInt(2, 6);
      const nn = getRandomInt(1, 9);
      const pp = getRandomInt(2, 10);
      if (gcd(mm, nn) !== 1 || Math.abs(nn - mm * pp) < 2) continue;
      m = mm; n = nn; p = pp;
      break;
    }

    const mid = n - m * p;
    const root = m * p + n;   // sqrt(b^2 - 4ac) = mp + n
    const equation = `${m}x^2 ${mid > 0 ? '+' : '-'} ${Math.abs(mid)}x - ${n * p} = 0`;
    const fraction = `\\dfrac{${n}}{${m}}`;

    const optionsData = [
      { text: `$${p}$`, isCorrect: true, reason: '' },
      { text: `$-${fraction}$`, isCorrect: false, reason: `$-${fraction}$ is the negative solution, not the positive solution` },
      { text: `$${fraction}$`, isCorrect: false, reason: `$${fraction}$ is the result of losing the negative sign when solving $${m}x + ${n} = 0$, which gives $x = -${fraction}$` },
      { text: `$${m * p}$`, isCorrect: false, reason: `$${m * p}$ is the result of using the quadratic formula but dividing $${-mid} + ${root} = ${2 * m * p}$ by $2$ instead of by $2(${m}) = ${2 * m}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The equation $${equation}$ can be factored as $(${m}x + ${n})(x - ${p}) = 0$. A product is $0$ only when one of its factors is $0$, so $${m}x + ${n} = 0$ or $x - ${p} = 0$. The first equation gives $x = -${fraction}$, and the second gives $x = ${p}$. The positive solution is $${p}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `$$${equation}$$\nWhat is the positive solution to the given equation?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

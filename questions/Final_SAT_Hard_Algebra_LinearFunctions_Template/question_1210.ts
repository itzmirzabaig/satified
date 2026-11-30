import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1210
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Concept: Function Operations (Addition) & X-intercepts.
 * - Logic: h(x) = f(x) + g(x). Find x where h(x) = 0.
 */

export const generator_1210 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: answers like -240/19 did not fit in the answer box, slopes could appear
    // unreduced (2/4) or as 1x, and the explanation did not start with the answer. Draws
    // are now kept only when the slopes are reduced, the sum of the slopes is not 1, and
    // the answer fits in 5 characters.
    const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
    const denominators = [2, 3, 4, 5];
    let n1 = 1, d1 = 2, n2 = 1, d2 = 2, c1 = -1, c2 = 11;
    let mNum = 1, mDen = 1, b = 1, finalNum = -1, finalDen = 1, correctAnswer = '';
    do {
      d1 = getRandomElement(denominators);
      d2 = getRandomElement(denominators);
      n1 = getRandomInt(1, d1 - 1);
      n2 = getRandomInt(1, d2 - 1);
      c1 = getRandomInt(-10, -1);
      c2 = getRandomInt(11, 25);
      const numSum = n1 * d2 + n2 * d1;
      const g = gcd(numSum, d1 * d2);
      mNum = numSum / g;
      mDen = d1 * d2 / g;
      b = c1 + c2;
      const h = gcd(b * mDen, mNum);
      finalNum = -b * mDen / h;
      finalDen = mNum / h;
      correctAnswer = finalDen === 1 ? `${finalNum}` : `${finalNum}/${finalDen}`;
    } while (
      gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1 || d1 === d2 ||
      mNum === mDen || correctAnswer.length > 5
    );

    // Puts a minus sign in front of the fraction, not inside the numerator.
    const frac = (n: number, d: number) => (n < 0 ? '-' : '') + (d === 1 ? `${Math.abs(n)}` : `\\frac{${Math.abs(n)}}{${d}}`);

    const fSlope = frac(n1, d1);
    const gSlope = frac(n2, d2);
    const hSlope = frac(mNum, mDen);
    const common = d1 * d2 / gcd(d1, d2);
    const a1 = n1 * common / d1;
    const a2 = n2 * common / d2;
    // Multiplying by the reciprocal gives -b * mDen / mNum; show the reduced form only if it differs.
    const unreduced = frac(-b * mDen, mNum);
    const reduced = frac(finalNum, finalDen);
    const lastStep = unreduced === reduced ? reduced : `${unreduced} = ${reduced}`;
    const solveStep = mDen === 1
      ? `Dividing both sides by $${mNum}$`
      : `Multiplying both sides by $${frac(mDen, mNum)}$`;

    return {
      questionText: `The functions $f$ and $g$ are defined as $f(x)=${fSlope}x - ${Math.abs(c1)}$ and $g(x)=${gSlope}x + ${c2}$. If the function $h$ is defined as $h(x)=f(x)+g(x)$, what is the $x$-coordinate of the $x$-intercept of the graph of $y=h(x)$ in the $xy$-plane?`,
      figureCode: null,
      options: [],
      correctAnswer,
      explanation: `The correct answer is $${reduced}$. Since $h(x)=f(x)+g(x)$, it follows that $h(x) = ${fSlope}x - ${Math.abs(c1)} + ${gSlope}x + ${c2}$. The coefficient of $x$ is $${fSlope} + ${gSlope} = \\frac{${a1}}{${common}} + \\frac{${a2}}{${common}} = ${hSlope}$, and the constant term is $-${Math.abs(c1)} + ${c2} = ${b}$, so $h(x) = ${hSlope}x + ${b}$. The $x$-intercept is the point where $h(x) = 0$. Setting $${hSlope}x + ${b} = 0$ and subtracting ${b} from both sides gives $${hSlope}x = -${b}$. ${solveStep} gives $x = ${lastStep}$.`
    };
  }
};

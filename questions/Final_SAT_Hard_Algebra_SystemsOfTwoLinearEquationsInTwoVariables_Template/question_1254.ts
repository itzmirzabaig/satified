import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1254
 *
 * ANALYSIS:
 * - Skill: Systems of Linear Equations (Parametric Solutions)
 * - Review fix: the old "swapped coordinate" distractor (r, C/B - (A/B)r) also lies on
 *   the line Ax + By = C for every r, so every draw had TWO correct answers. It is now
 *   (r, C/A - (B/A)r): the x expression placed in the y-coordinate, which is not on the
 *   line because A != B.
 * - Review fix: the explanation said y = r was "implied by the correct answer choice",
 *   repeated an unchanged "simplifying" step, and gave no reason for any wrong choice.
 */

// Helper to compute GCD
const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);

// Positive fraction num/den (reduced) with an optional variable, as TeX: 3r, r, \frac{6r}{5}, \frac{r}{2}
const fracTex = (num: number, den: number, v: string = ''): string => {
  const g = gcd(num, den);
  num /= g;
  den /= g;
  const top = v && num === 1 ? v : `${num}${v}`;
  return den === 1 ? top : `\\frac{${top}}{${den}}`;
};

export const generator_1254 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Equation: Ax + By = C, second equation is mult times the first
    const A = getRandomInt(2, 6);
    let B = getRandomInt(2, 6);
    // A must not equal B, otherwise the reversed point (r, x expression) would also lie on the line
    while (A === B) {
      B = getRandomInt(2, 6);
    }
    const C = getRandomInt(5, 15);
    const mult = getRandomInt(2, 4);

    // y = r: Ax = C - Br, x = C/A - (B/A)r
    const constT = fracTex(C, A);
    const xExpr = `${constT} - ${fracTex(B, A, 'r')}`;
    const correctPoint = `(${xExpr}, r)`;

    // Slip 1: put the x expression in the y-coordinate (coordinates reversed)
    const distSwap = `(r, ${xExpr})`;
    // Slip 2: added Br to the right side instead of subtracting it
    const signExpr = `${constT} + ${fracTex(B, A, 'r')}`;
    const distSign = `(${signExpr}, r)`;
    // Slip 3: inverted the ratio, using A/B as the coefficient of r
    const mixExpr = `${constT} - ${fracTex(A, B, 'r')}`;
    const distMix = `(${mixExpr}, r)`;

    const optionsData = [
      { text: correctPoint, isCorrect: true, reason: '' },
      { text: distSwap, isCorrect: false, reason: `$${distSwap}$ reverses the coordinates by putting the expression found for $x$ in the $y$-coordinate` },
      { text: distSign, isCorrect: false, reason: `$${distSign}$ results from adding $${B}r$ to the right side instead of subtracting it when isolating $${A}x$` },
      { text: distMix, isCorrect: false, reason: `$${distMix}$ results from dividing $${A}$ by $${B}$ instead of dividing $${B}$ by $${A}$ to get the coefficient of $r$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Multiplying each side of the first equation by $${mult}$ gives $${mult * A}x + ${mult * B}y = ${mult * C}$, which is the second equation. So the two equations are equivalent and their graphs are the same line, which means a point lies on the graph of each equation exactly when it satisfies $${A}x + ${B}y = ${C}$. Let $y = r$. Substituting gives $${A}x + ${B}r = ${C}$. Subtracting $${B}r$ from each side gives $${A}x = ${C} - ${B}r$, and dividing each side by $${A}$ gives $x = \\frac{${C} - ${B}r}{${A}} = ${xExpr}$. Therefore, for each real number $r$, the point $${correctPoint}$ lies on the graph of each equation. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `For each real number $r$, which of the following points lies on the graph of each equation in the $xy$-plane for the given system?
      $$${A}x + ${B}y = ${C}$$
      $$${mult * A}x + ${mult * B}y = ${mult * C}$$`,
      figureCode: null,
      // Every choice is wrapped in $...$ so a choice with no fraction is typeset like the others
      options: shuffledOptions.map(o => ({ text: `$${o.text}$` })),
      correctAnswer: `$${correctOption.text}$`,
      explanation: explanation
    };
  }
};

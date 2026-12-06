import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1256
 *
 * ANALYSIS:
 * - Skill: Systems of Linear Equations (Parametric Solutions)
 * - a must not equal b: if a = b the equation is symmetric, so the reversed point
 *   (r, x expression) would also be on the line and there would be two correct answers.
 * - Review fix: the explanation was a column of display equations with a "simplifying"
 *   step that often repeated the line before it, and it gave no reason for any wrong
 *   choice. It is now plain sentences with a reason naming each slip.
 * - Review fix: a choice with no fraction, such as (3 - 2r, r), showed as plain text
 *   beside typeset choices; every choice is now wrapped in $...$.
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

export const generator_1256 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Base equation (second equation): ax + by = c
    const a = getRandomInt(2, 6);
    let b = getRandomInt(2, 6);
    while (a === b) {
      b = getRandomInt(2, 6);
    }
    const c = getRandomInt(5, 15);

    // First equation is mult times the base equation
    const mult = getRandomInt(2, 4);
    const A = a * mult;
    const B = b * mult;
    const C = c * mult;

    // y = r: ax = c - br, x = c/a - (b/a)r
    const correctExpr = `${fracTex(c, a)} - ${fracTex(b, a, 'r')}`;
    const correctOpt = `(${correctExpr}, r)`;

    // Slip 1: added br to the right side instead of subtracting it
    const distSign = `(${fracTex(c, a)} + ${fracTex(b, a, 'r')}, r)`;
    // Slip 2: solved for y instead of x (y = c/b - (a/b)x) and used that expression as the x-coordinate
    const distSwap = `(${fracTex(c, b)} - ${fracTex(a, b, 'r')}, r)`;
    // Slip 3: put the x expression in the y-coordinate (coordinates reversed)
    const distCoord = `(r, ${correctExpr})`;

    const optionsData = [
      { text: correctOpt, isCorrect: true, reason: '' },
      { text: distSign, isCorrect: false, reason: `$${distSign}$ results from adding $${b}r$ to the right side instead of subtracting it when isolating $${a}x$` },
      { text: distSwap, isCorrect: false, reason: `$${distSwap}$ results from solving the equation for $y$ instead of $x$, which gives $y = ${fracTex(c, b)} - ${fracTex(a, b, 'x')}$, and then using that expression, with $r$ in place of $x$, as the $x$-coordinate` },
      { text: distCoord, isCorrect: false, reason: `$${distCoord}$ reverses the coordinates by putting the expression found for $x$ in the $y$-coordinate` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Dividing each side of the first equation, $${A}x + ${B}y = ${C}$, by $${mult}$ gives $${a}x + ${b}y = ${c}$, which is the second equation. So the two equations are equivalent and their graphs are the same line, which means a point lies on the graph of each equation exactly when it satisfies $${a}x + ${b}y = ${c}$. Let $y = r$. Substituting gives $${a}x + ${b}r = ${c}$. Subtracting $${b}r$ from each side gives $${a}x = ${c} - ${b}r$, and dividing each side by $${a}$ gives $x = \\frac{${c} - ${b}r}{${a}} = ${correctExpr}$. Therefore, for each real number $r$, the point $${correctOpt}$ lies on the graph of each equation. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `For each real number $r$, which of the following points lies on the graph of each equation in the $xy$-plane for the given system?
      $$${A}x + ${B}y = ${C}$$
      $$${a}x + ${b}y = ${c}$$`,
      figureCode: null,
      // Every choice is wrapped in $...$ so a choice with no fraction is typeset like the others
      options: shuffledOptions.map(o => ({ text: `$${o.text}$` })),
      correctAnswer: `$${correctOpt}$`,
      explanation
    };
  }
};

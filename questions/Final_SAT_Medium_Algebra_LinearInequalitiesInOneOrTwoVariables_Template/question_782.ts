import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 782
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: -4, intercept: 4]
 * - Difficulty factors: [Point testing in strict inequality y < -4x + 4]
 * - Distractor patterns: [Points where calculation error leads to wrong conclusion]
 * - Constraints: [Strict inequality <, not ≤]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_782 = {
  metadata: {
    id: "782",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1253): the inequality was always y < (negative slope)x + (positive intercept); two
  // of the three wrong points were just random points above the line, which is no student slip;
  // the reasons did not use "Choice X is incorrect because"; and the stem used a bare "<" in
  // display math. Now the symbol, the slope sign and the intercept sign vary, \lt and \gt are
  // used in math, and each wrong point is a real slip: a point on the boundary line (treating
  // the strict symbol as allowing equality), a point that works only with its coordinates
  // swapped, and a point that works only after a sign error in the product of the slope and x.
  // Each reason names its tested values.
  generate: (): QuestionData => {
    type Pt = { x: number; y: number };

    let m = 0, b = 0, less = true;
    let correct: Pt = { x: 0, y: 0 }, onLine: Pt = { x: 0, y: 0 };
    let swapped: Pt = { x: 0, y: 0 }, signSlip: Pt = { x: 0, y: 0 };
    let ok = false;
    for (let tries = 0; tries < 500 && !ok; tries++) {
      m = getRandomElement([-1, 1]) * getRandomInt(2, 6);
      b = getRandomElement([-1, 1]) * getRandomInt(2, 8);
      less = getRandomInt(0, 1) === 1;

      const T = (x: number) => m * x + b;
      // Strictly true and strictly false tests of y (sym) value.
      const holds = (y: number, v: number) => (less ? y < v : y > v);
      const fails = (y: number, v: number) => (less ? y > v : y < v);

      // Correct: a small point strictly on the solution side.
      const cx = getRandomInt(-3, 4);
      correct = { x: cx, y: T(cx) + (less ? -1 : 1) * getRandomInt(1, 5) };

      // On the boundary line: works only if the symbol allowed equality.
      const lx = getRandomInt(-3, 4);
      onLine = { x: lx, y: T(lx) };

      // Swapped coordinates: (p, q) fails, but taking x = q and y = p makes it hold.
      const swapCands: Pt[] = [];
      for (let p = -6; p <= 6; p++) {
        for (let q = -15; q <= 15; q++) {
          if (p === q) continue;
          if (fails(q, T(p)) && holds(p, T(q))) swapCands.push({ x: p, y: q });
        }
      }
      // Sign error: (x, y) fails, but holds when m*x is taken with the opposite sign.
      const signCands: Pt[] = [];
      // Only products with a negative factor (such as -3(2) or 3(-4)), where a sign slip is natural.
      for (let x = -4; x <= 4; x++) {
        if (x === 0 || (x > 0 && m > 0)) continue;
        for (let y = -20; y <= 20; y++) {
          if (fails(y, T(x)) && holds(y, -m * x + b)) signCands.push({ x, y });
        }
      }
      if (!swapCands.length || !signCands.length) continue;
      swapped = getRandomElement(swapCands);
      signSlip = getRandomElement(signCands);

      // All four points distinct (onLine is on the line, the others are off it).
      const keys = new Set([correct, onLine, swapped, signSlip].map(p => `${p.x},${p.y}`));
      ok = keys.size === 4 && Math.abs(correct.y) <= 30 && Math.abs(onLine.y) <= 30;
    }

    const sym = less ? '\\lt' : '\\gt';
    const nonStrict = less ? '\\leq' : '\\geq';
    const bTex = b > 0 ? ` + ${b}` : ` - ${-b}`;
    const rhsTex = `${m}x${bTex}`;
    const ineqTex = `y ${sym} ${rhsTex}`;
    const T = (x: number) => m * x + b;
    const pt = (p: Pt) => `(${p.x}, ${p.y})`;
    // Substitution of a point, e.g. "-2 \\lt -3(1) + 6, or -2 \\lt 3".
    const sub = (p: Pt) => `$${p.y} ${sym} ${m}(${p.x})${bTex}$, or $${p.y} ${sym} ${T(p.x)}$`;

    const optionsData = [
      { text: `$${pt(correct)}$`, isCorrect: true, reason: '' },
      { text: `$${pt(onLine)}$`, isCorrect: false,
        reason: `substituting $${pt(onLine)}$ gives ${sub(onLine)}, which is false because the point lies on the boundary line; this choice comes from treating the strict symbol as if the inequality were $y ${nonStrict} ${rhsTex}$` },
      { text: `$${pt(swapped)}$`, isCorrect: false,
        reason: `substituting $${pt(swapped)}$ gives ${sub(swapped)}, which is false; this choice comes from substituting the coordinates in the wrong order, since $x = ${swapped.y}$ and $y = ${swapped.x}$ give $${swapped.x} ${sym} ${T(swapped.y)}$, which is true` },
      { text: `$${pt(signSlip)}$`, isCorrect: false,
        reason: `substituting $${pt(signSlip)}$ gives ${sub(signSlip)}, which is false; this choice comes from a sign error, taking $${m}(${signSlip.x})$ as $${-m * signSlip.x}$ instead of $${m * signSlip.x}$, which gives $${signSlip.y} ${sym} ${-m * signSlip.x + b}$, a true statement` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation =
      `Choice ${correctOption.letter} is correct. A point $(x, y)$ is a solution when substituting its coordinates makes the inequality true. ` +
      `Substituting $x = ${correct.x}$ and $y = ${correct.y}$ into $${ineqTex}$ gives ${sub(correct)}, which is true. So $${pt(correct)}$ is a solution. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Which point $(x, y)$ is a solution to the given inequality in the $xy$-plane?\n\n$${ineqTex}$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

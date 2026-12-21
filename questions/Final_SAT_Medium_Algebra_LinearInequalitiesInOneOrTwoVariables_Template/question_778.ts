import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 778
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Simple inequalities y ≤ x and y ≤ -x]
 * - Difficulty factors: [System of inequalities, intersection region identification]
 * - Distractor patterns: [Points satisfying only one inequality, points satisfying neither]
 * - Constraints: [Must satisfy both y ≤ x AND y ≤ -x]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_778 = {
  metadata: {
    id: "778",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1249): the system was always y <= x and y <= -x with the same three wrong
  // points, (1, 0), (-1, 0) and (0, 1), and the answer was always (0, a negative number);
  // the stem said "system of inequalities below"; the explanation was a list of lines rather
  // than sentences, never said which inequality each test belonged to, and had no "Choice X
  // is incorrect because" reasons. Now the slopes, intercepts and symbols vary, the four
  // points are drawn from a grid (one satisfies both, one only the first, one only the
  // second, one neither), the stem says "given", and each reason names its tested values.
  generate: (): QuestionData => {
    type Ineq = { m: number; b: number; ge: boolean };

    // Right side of y = mx + b as TeX, e.g. "2x - 3", "-x + 4", "x".
    const lineTex = (q: Ineq) => {
      const mx = q.m === 1 ? 'x' : q.m === -1 ? '-x' : `${q.m}x`;
      const bb = q.b === 0 ? '' : q.b > 0 ? ` + ${q.b}` : ` - ${-q.b}`;
      return `${mx}${bb}`;
    };
    // The right side after substituting x = a, e.g. "2(-1) - 3".
    const subTex = (q: Ineq, a: number) => {
      const ma = q.m === 1 ? `${a}` : q.m === -1 ? `-(${a})` : `${q.m}(${a})`;
      const bb = q.b === 0 ? '' : q.b > 0 ? ` + ${q.b}` : ` - ${-q.b}`;
      return `${ma}${bb}`;
    };
    const symTex = (q: Ineq) => (q.ge ? '\\geq' : '\\leq');
    const ineqTex = (q: Ineq) => `y ${symTex(q)} ${lineTex(q)}`;
    const rhs = (q: Ineq, a: number) => q.m * a + q.b;
    // Strictly true (off the boundary line) and strictly false tests.
    const strictTrue = (q: Ineq, a: number, c: number) => (q.ge ? c > rhs(q, a) : c < rhs(q, a));
    const strictFalse = (q: Ineq, a: number, c: number) => (q.ge ? c < rhs(q, a) : c > rhs(q, a));

    // STEP 1: System and points.
    type Pt = { x: number; y: number };
    let first: Ineq = { m: 1, b: 0, ge: false }, second: Ineq = { m: -1, b: 0, ge: false };
    let both: Pt[] = [], onlyFirst: Pt[] = [], onlySecond: Pt[] = [], neither: Pt[] = [];
    do {
      // One line rises and one falls, so they always cross and all four regions exist.
      const up: Ineq = { m: getRandomElement([1, 2, 3]), b: getRandomInt(-4, 4), ge: getRandomInt(0, 1) === 1 };
      const down: Ineq = { m: -getRandomElement([1, 2, 3]), b: getRandomInt(-4, 4), ge: getRandomInt(0, 1) === 1 };
      [first, second] = getRandomInt(0, 1) === 1 ? [up, down] : [down, up];
      both = []; onlyFirst = []; onlySecond = []; neither = [];
      // Points stay off both boundary lines so every test is clearly true or false.
      for (let x = -5; x <= 5; x++) {
        for (let y = -5; y <= 5; y++) {
          const t1 = strictTrue(first, x, y), f1 = strictFalse(first, x, y);
          const t2 = strictTrue(second, x, y), f2 = strictFalse(second, x, y);
          if (t1 && t2) both.push({ x, y });
          else if (t1 && f2) onlyFirst.push({ x, y });
          else if (f1 && t2) onlySecond.push({ x, y });
          else if (f1 && f2) neither.push({ x, y });
        }
      }
    } while (!both.length || !onlyFirst.length || !onlySecond.length || !neither.length);

    const pC = getRandomElement(both);
    const p1 = getRandomElement(onlyFirst);
    const p2 = getRandomElement(onlySecond);
    const pN = getRandomElement(neither);

    const pt = (p: Pt) => `(${p.x}, ${p.y})`;
    // The test of inequality q at point p after simplifying, e.g. "4 \\leq -5".
    const test = (q: Ineq, p: Pt) => `${p.y} ${symTex(q)} ${rhs(q, p.x)}`;
    const I1 = ineqTex(first), I2 = ineqTex(second);

    // STEP 2: Options. The four points come from four separate regions, so they are distinct.
    const optionsData = [
      { text: `$${pt(pC)}$`, isCorrect: true, reason: '' },
      { text: `$${pt(p1)}$`, isCorrect: false,
        reason: `$${pt(p1)}$ satisfies only the first inequality: $${test(first, p1)}$ is true, but $${test(second, p1)}$ is false` },
      { text: `$${pt(p2)}$`, isCorrect: false,
        reason: `$${pt(p2)}$ satisfies only the second inequality: $${test(second, p2)}$ is true, but $${test(first, p2)}$ is false` },
      { text: `$${pt(pN)}$`, isCorrect: false,
        reason: `$${pt(pN)}$ satisfies neither inequality, since $${test(first, pN)}$ and $${test(second, pN)}$ are both false` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation. Show the substitution, then its value when the two differ.
    const step = (q: Ineq, p: Pt) => {
      const sub = subTex(q, p.x);
      const val = `${rhs(q, p.x)}`;
      return sub === val
        ? `$${test(q, p)}$`
        : `$${p.y} ${symTex(q)} ${sub}$, or $${test(q, p)}$`;
    };
    const explanation =
      `Choice ${correctOption.letter} is correct. A solution to the system must make both inequalities true. ` +
      `Substituting $x = ${pC.x}$ and $y = ${pC.y}$ into $${I1}$ gives ${step(first, pC)}, which is true. ` +
      `Substituting the same values into $${I2}$ gives ${step(second, pC)}, which is also true. ` +
      `So $${pt(pC)}$ is a solution to the system. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `Which of the following ordered pairs $(x, y)$ is a solution to the given system of inequalities?\n\n$${I1}$\n$${I2}$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

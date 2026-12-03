import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1240
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [two-line system + third equation x+4y=c, answer: A (zero)]
 * - Difficulty factors: [Three equations, checking consistency]
 * - Distractor patterns: [One solution, two solutions, infinite]
 * - Constraints: [First two must intersect at a single point not on the third line]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: null
 */

export const generator_1240 = {
  metadata: {
    id: "1240",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the answer was "Zero" on every draw, the intersection point was
    // stated with no work, a number sat outside math, and the reasons named no
    // values. Now the third line passes through the intersection point about
    // half the time (answer "Exactly one"), the point is found step by step,
    // and every reason names the values. Choices stay in their natural order
    // (zero, one, two, infinitely many), as the SAT prints them.
    let attempts = 0;
    const maxAttempts = 100;
    let result: QuestionData | null = null;

    while (attempts < maxAttempts && !result) {
      attempts++;

      // Two lines with different slopes meet at the single integer point (px, py).
      const px = getRandomInt(-4, 4);
      const py = getRandomInt(-4, 4);
      const m1 = getRandomInt(-3, -1);
      const m2 = getRandomInt(1, 3);
      const b1 = py - m1 * px;
      const b2 = py - m2 * px;
      if (b1 === b2) continue; // keeps the equation for x readable (not 0 = 0)

      // Third line x + 4y = c. Its slope, -1/4, differs from m1 and m2.
      const onThird = px + 4 * py;
      const throughPoint = Math.random() < 0.5;
      const c_third = throughPoint ? onThird : getRandomInt(-20, 20);
      if (!throughPoint && c_third === onThird) continue;

      const fmtRhs = (m: number, b: number) => {
        const slopeTerm = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
        if (b === 0) return slopeTerm;
        return `${slopeTerm} ${b > 0 ? '+' : '-'} ${Math.abs(b)}`;
      };
      const eq1 = `y = ${fmtRhs(m1, b1)}`;
      const eq2 = `y = ${fmtRhs(m2, b2)}`;
      const thirdEq = `x + 4y = ${c_third}`;
      const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

      // Solving m1 x + b1 = m2 x + b2: (m1 - m2) x = b2 - b1.
      const dm = m1 - m2;            // always negative, never 0
      const db = b2 - b1;
      const xStep = `Setting the right sides equal gives $${fmtRhs(m1, b1)} = ${fmtRhs(m2, b2)}$, so $${dm}x = ${db}$ and $x = ${px}$. Substituting $${px}$ for $x$ in the first equation gives $y = ${m1 === -1 ? '-' : m1}(${px})${b1 === 0 ? '' : ` ${b1 > 0 ? '+' : '-'} ${Math.abs(b1)}`} = ${py}$`;
      const check = `${par(px)} + 4(${py}) = ${onThird}`;

      const reasons = {
        zero: `the point $(${px}, ${py})$ satisfies the third equation, since $${check}$, so the three equations share that solution`,
        one: `the only point on both of the first two lines, $(${px}, ${py})$, does not satisfy the third equation, since $${check}$, not $${c_third}$`,
        two: `two different lines intersect in at most one point, so a system of linear equations cannot have exactly two solutions`,
        many: `infinitely many solutions would require the equations to describe the same line, but the first two lines have different slopes, $${m1}$ and $${m2}$`
      };

      const optionsData = [
        { text: 'Zero', isCorrect: !throughPoint, reason: reasons.zero },
        { text: 'Exactly one', isCorrect: throughPoint, reason: reasons.one },
        { text: 'Exactly two', isCorrect: false, reason: reasons.two },
        { text: 'Infinitely many', isCorrect: false, reason: reasons.many }
      ].map((opt, index) => ({ ...opt, letter: String.fromCharCode(65 + index) }));

      const correctOption = optionsData.find(opt => opt.isCorrect)!;
      const incorrectOptions = optionsData.filter(opt => !opt.isCorrect);

      const conclusion = throughPoint
        ? `Substituting $(${px}, ${py})$ into the third equation gives $${check}$, so the point also lies on the line $${thirdEq}$. Since $(${px}, ${py})$ is the only point on both of the first two lines and it satisfies the third equation, the system of three equations has exactly one solution.`
        : `Substituting $(${px}, ${py})$ into the third equation gives $${check}$, which is not equal to $${c_third}$, so the point does not lie on the line $${thirdEq}$. Since $(${px}, ${py})$ is the only point on both of the first two lines and it does not satisfy the third equation, the system of three equations has no solution.`;

      result = {
        questionText: `A system of two linear equations is given. $$${eq1}$$ $$${eq2}$$ If a new system of three linear equations is created using the system shown and the equation $${thirdEq}$, how many solutions $(x, y)$ will the resulting system of three equations have?`,
        figureCode: null,
        options: optionsData.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The first two equations have different slopes, $${m1}$ and $${m2}$, so their lines intersect at exactly one point. ${xStep}, so the lines intersect at $(${px}, ${py})$. ${conclusion} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }

    if (!result) {
      throw new Error('Failed to generate valid question after max attempts');
    }

    return result;
  }
};

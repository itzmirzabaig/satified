import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 793
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [system: y > 14 and 4x + y < 18, y: 53]
 * - Difficulty factors: [System solving with one known coordinate]
 * - Distractor patterns: [B/C/D = do not satisfy the second inequality]
 * - Constraints: [Must satisfy y > minY AND slope*x + y < intercept with y = targetY]
 * - Question type: [System -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Rebuilt: the original question text never stated the system, so it was
 * unanswerable, and its distractors could collide. This version presents the
 * system explicitly and constructs an exact integer boundary so exactly one
 * choice satisfies both inequalities.
 */

export const generator_793 = {
  metadata: {
    id: "793",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1264): no wrong choice had a reason (the explanation lumped them together as
    // "greater than or equal to" the bound, which is not a student slip), numbers sat outside
    // math in the explanation, the system used a bare < inside a cases block, and every draw
    // asked for x. Now the system sits on its own lines with \lt and \gt (as in question_778),
    // the draw asks for either x or y, and each wrong choice is one real slip (treating a
    // strict symbol as including equality, reversing the symbol when dividing by a positive
    // number, using the bound of the first inequality as y, checking only one inequality, or
    // adding instead of subtracting) whose reason names its values.
    const askX = getRandomInt(0, 1) === 1;
    const s = getRandomInt(2, 5);
    const neg = (v: number) => (v < 0 ? `(${v})` : `${v}`);

    let m = 0, c = 0, pointText = '', correct = 0, explanationBody = '';
    let wrongs: { value: number; reason: string }[] = [];

    if (askX) {
      // Point (x, t). Answer-first: pick the negative integer bound b of x < b, then t.
      c = getRandomInt(12, 24);
      const b = -getRandomInt(2, 6);
      const t = c - s * b;              // t >= c + 4 >= 16
      m = getRandomInt(8, 13);          // m < t, so y > m always holds
      const rhs = c - t;                // = s*b
      correct = b - getRandomInt(1, 3);
      pointText = `(x, ${t})`;

      // Slip 3: substitutes m (the bound in y > m) for y, so it accepts w with s*w + m < c.
      // w is negative and above b, so it fails the real inequality and differs from -b.
      const maxW = Math.ceil((c - m) / s) - 1;      // largest integer below (c - m)/s, >= -1
      const w = getRandomInt(b + 1, Math.min(maxW, -1));

      wrongs = [
        { value: b,
          reason: `$${b}$ gives $${s}${neg(b)} + ${t} = ${c}$, which is equal to $${c}$, not less than it; choosing it treats $\\lt$ as if it included equality` },
        { value: -b,
          reason: `$${-b}$ satisfies $x \\gt ${b}$, which comes from reversing the inequality symbol when dividing both sides by $${s}$, but dividing by a positive number keeps the symbol; in fact $${s}(${-b}) + ${t} = ${s * -b + t}$, which is not less than $${c}$` },
        { value: w,
          reason: `$${w}$ satisfies $${s}x + ${m} \\lt ${c}$, which uses $${m}$ from the first inequality as the value of $y$ instead of $${t}$; with $y = ${t}$, $${s}${neg(w)} + ${t} = ${s * w + t}$, which is not less than $${c}$` }
      ];

      explanationBody =
        `The point $(x, ${t})$ must satisfy both inequalities. Since $${t} \\gt ${m}$, the first inequality, $y \\gt ${m}$, is true for every value of $x$. ` +
        `Substituting $y = ${t}$ into $${s}x + y \\lt ${c}$ gives $${s}x + ${t} \\lt ${c}$. Subtracting $${t}$ from both sides gives $${s}x \\lt ${rhs}$, and dividing both sides by $${s}$ gives $x \\lt ${b}$. ` +
        `Of the choices, only $${correct}$ is less than $${b}$. Check: $${s}${neg(correct)} + ${t} = ${s * correct + t}$, and $${s * correct + t} \\lt ${c}$.`;
    } else {
      // Point (x0, y). Answer-first: pick m and the upper bound U of y, then c.
      const x0 = getRandomInt(1, 4);
      m = getRandomInt(4, 15);                           // m >= 4 keeps low >= 1 (no "+ 0")
      const U = m + getRandomInt(3, 8);
      c = U + s * x0;
      correct = getRandomInt(m + 1, U - 1);
      pointText = `(${x0}, y)`;
      const low = m - getRandomInt(1, 3);                  // fails y > m only
      const added = U + getRandomInt(1, 2 * s * x0 - 1);   // below c + s*x0, at or above U

      wrongs = [
        { value: U,
          reason: `$${U}$ gives $${s}(${x0}) + ${U} = ${c}$, which is equal to $${c}$, not less than it; choosing it treats $\\lt$ as if it included equality` },
        { value: low,
          reason: `$${low}$ satisfies the second inequality, since $${s}(${x0}) + ${low} =${s * x0 + low}$, which is less than $${c}$, but it is not greater than $${m}$, so it fails $y \\gt ${m}$; choosing it comes from checking only the second inequality` },
        { value: added,
          reason: `$${added}$ satisfies $y \\lt ${c + s * x0}$, which comes from adding $${s * x0}$ to both sides of $${s * x0} + y \\lt ${c}$ instead of subtracting it; in fact $${s}(${x0}) + ${added} = ${s * x0 + added}$, which is not less than $${c}$` }
      ];

      explanationBody =
        `The point $(${x0}, y)$ must satisfy both inequalities. Substituting $x = ${x0}$ into $${s}x + y \\lt ${c}$ gives $${s * x0} + y \\lt ${c}$, and subtracting $${s * x0}$ from both sides gives $y \\lt ${U}$. ` +
        `Together with $y \\gt ${m}$, this means $${m} \\lt y \\lt ${U}$. Of the choices, only $${correct}$ is between $${m}$ and $${U}$. ` +
        `Check: $${correct} \\gt ${m}$, and $${s}(${x0}) + ${correct} = ${s * x0 + correct}$, which is less than $${c}$.`;
    }

    // STEP 2: Options (all values distinct by construction: in the x draw, correct < b < w < 0 < -b;
    // in the y draw, low <= m < correct < U < added).
    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      ...wrongs.map(o => ({ text: `$${o.value}$`, isCorrect: false, reason: o.reason }))
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation =
      `Choice ${correctOption.letter} is correct. ${explanationBody} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 4: Return question data. The system sits on its own lines, as in question_778.
    return {
      questionText: `$y \\gt ${m}$\n$${s}x + y \\lt ${c}$\n\nIn the $xy$-plane, the point $${pointText}$ is a solution to the given system of inequalities. Which of the following could be the value of $${askX ? 'x' : 'y'}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

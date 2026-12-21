import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 763
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 7, intercept: -84]
 * - Difficulty factors: [Finding x-intercept]
 * - Distractor patterns: [A = negative of correct, B = slope as intercept, C = slope value]
 * - Constraints: [Intercept must be divisible by slope for integer answer]
 * - Question type: [Text→Multiple Choice Text with coordinate answers]
 * - Figure generation: [None]
 */

export const generator_763 = {
  metadata: {
    id: "763",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed (Q1234): choices were plain text, not typeset; reasons named no values and started with
  // "it" ("results from a sign error", "confuses the slope with the intercept"); two wrong choices,
  // (-m, 0) and (m, 0), were the slope written as a point, which is no real slip; and the slope was
  // always positive, the constant always negative, the x-intercept always positive and the
  // function always f. Now the function name and the signs of the slope and the x-intercept vary,
  // choices are typeset, the explanation shows each step, and each wrong choice is a real slip
  // (constant moved without changing its sign, the y-intercept, coordinates reversed) whose reason
  // names its value.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${-c}` : ` + ${c}`);
    const fn = getRandomElement(['f', 'g', 'h']);
    // Slope: |m| in 2..9 with either sign (|m| > 1 keeps (0, b) and (0, r) distinct, since b = -m*r).
    const m = getRandomElement([1, -1]) * getRandomInt(2, 9);
    // x-intercept r: a nonzero integer with |r| in 2..12, either sign; b = -m*r makes it exact.
    const r = getRandomElement([1, -1]) * getRandomInt(2, 12);
    const b = -m * r; // constant term; never 0 since m and r are nonzero

    const pt = (x: number, y: number) => `$(${x}, ${y})$`;
    // Distinct by construction: (r, 0) vs (-r, 0) since r != 0; (0, b) vs (0, r) since m != -1;
    // points with x-coordinate 0 vs points with y-coordinate 0 differ since r != 0 and b != 0.
    const optionsData = [
      { text: pt(r, 0), isCorrect: true, reason: '' },
      { text: pt(-r, 0), isCorrect: false,
        reason: `${pt(-r, 0)} results from moving the constant term $${b}$ to the other side of the equation without changing its sign, which gives $${m}x = ${b}$ instead of $${m}x = ${-b}$` },
      { text: pt(0, b), isCorrect: false,
        reason: `${pt(0, b)} is the $y$-intercept of the graph, which is found by substituting $0$ for $x$, not by setting $${fn}(x)$ equal to $0$` },
      { text: pt(0, r), isCorrect: false,
        reason: `${pt(0, r)} has the coordinates reversed; $${r}$ is the $x$-coordinate of the $x$-intercept, and the $y$-coordinate of any point on the $x$-axis is $0$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const rule = `${m}x${term(b)}`;
    // Undo the constant term: subtract a positive constant, add the absolute value of a negative one.
    const undo = b > 0 ? `Subtracting $${b}$ from both sides` : `Adding $${-b}$ to both sides`;
    const solution = `The $x$-intercept is the point where the graph crosses the $x$-axis, so its $y$-coordinate is $0$. Setting $${fn}(x) = 0$ gives $0 = ${rule}$. ` +
      `${undo} gives $${-b} = ${m}x$. Dividing both sides by $${m}$ gives $x = ${r}$. So the $x$-intercept is $(${r}, 0)$.`;

    return {
      questionText: `The function $${fn}$ is defined by $${fn}(x) = ${rule}$. What is the $x$-intercept of the graph of $y = ${fn}(x)$ in the $xy$-plane?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

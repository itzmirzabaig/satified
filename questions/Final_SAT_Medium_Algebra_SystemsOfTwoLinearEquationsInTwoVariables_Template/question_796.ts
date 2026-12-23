import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 796
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slopes: 1 and 8 (single digit), intercepts: 20 and 0]
 * - Difficulty factors: [Slope-intercept form recognition, intersection counting]
 * - Distractor patterns: [0, 1, 2, 8 - common misconception counts]
 * - Constraints: [Different slopes guarantee one intersection]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 */

export const generator_796 = {
  metadata: {
    id: "796",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1267): the answer was always 1 (always y = x + c and y = kx with k from 2 to 6),
    // the reasons used "is incorrect:" instead of the standard format and named no values,
    // the explanation wrapped numbers in stray parentheses like $(1)$ and used "\n\n" breaks.
    // Now the answer can be zero, exactly one or infinitely many points: slopes can be negative,
    // the second equation is often a multiple that must be rewritten as y = mx + b, and each
    // wrong choice's reason names the slopes or y-intercepts that rule it out.

    // Linear expression mx + b with no 1x, +0 or + -n.
    const lin = (m: number, b: number) => {
      const mx = m === 1 ? 'x' : m === -1 ? '-x' : `${m}x`;
      if (b === 0) return mx;
      return b > 0 ? `${mx} + ${b}` : `${mx} - ${-b}`;
    };
    const nonZero = (lo: number, hi: number) => {
      let v = 0;
      while (v === 0) v = getRandomInt(lo, hi);
      return v;
    };

    // STEP 1: Pick the case (0 = zero points, 1 = exactly one, 2 = infinitely many).
    const kind = getRandomInt(0, 2);
    const m1 = nonZero(-6, 6);
    const b1 = nonZero(-12, 12);
    let m2 = m1;
    let b2 = b1;
    let k = getRandomInt(2, 4);                 // second equation is k*y = k*(m2 x + b2)
    if (kind === 0) {
      while (b2 === b1) b2 = getRandomInt(-12, 12);
    } else if (kind === 1) {
      while (m2 === m1) m2 = nonZero(-8, 8);
      b2 = getRandomInt(-12, 12);
      if (getRandomInt(0, 1) === 0) k = 1;      // sometimes already in y = mx + b form
    }

    const eq1 = `y = ${lin(m1, b1)}`;
    const eq2 = k === 1 ? `y = ${lin(m2, b2)}` : `${k}y = ${lin(k * m2, k * b2)}`;
    const eq2Rewritten = `y = ${lin(m2, b2)}`;

    const questionText = `At how many points do the graphs of the equations $${eq1}$ and $${eq2}$ intersect in the $xy$-plane?`;

    // STEP 2: Options with reasons (the correct one gets reason '').
    const slopes = `$${m1}$ and $${m2}$`;
    const zeroReason = kind === 1
      ? `two lines have zero points of intersection only when they are parallel, with equal slopes and different $y$-intercepts, but these lines have different slopes, ${slopes}`
      : `two lines with the same slope have zero points of intersection only when their $y$-intercepts are different, but both lines have a $y$-intercept of $${b1}$, so they are the same line`;
    const oneReason = `two lines intersect at exactly one point only when their slopes are different, but both lines have a slope of $${m1}$`;
    const twoReason = `two different lines can intersect at most once, and two copies of the same line share every point, so two lines never intersect at exactly two points`;
    const infReason = kind === 1
      ? `two lines have infinitely many points of intersection only when they are the same line, but these lines have different slopes, ${slopes}`
      : `two lines have infinitely many points of intersection only when they are the same line, but these lines have different $y$-intercepts, $${b1}$ and $${b2}$`;

    const optionsData = [
      { text: 'Zero', isCorrect: kind === 0, reason: kind === 0 ? '' : zeroReason },
      { text: 'Exactly one', isCorrect: kind === 1, reason: kind === 1 ? '' : oneReason },
      { text: 'Exactly two', isCorrect: false, reason: twoReason },
      { text: 'Infinitely many', isCorrect: kind === 2, reason: kind === 2 ? '' : infReason }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation with every step shown.
    const step2 = k === 1
      ? `The second equation, $${eq2}$, is also in this form, so its slope is $${m2}$ and its $y$-intercept is $${b2}$.`
      : `Dividing both sides of the second equation, $${eq2}$, by $${k}$ gives $${eq2Rewritten}$, so its slope is $${m2}$ and its $y$-intercept is $${b2}$.`;
    const conclusion = kind === 0
      ? `The two lines have the same slope and different $y$-intercepts, so they are parallel and never meet. So the graphs have zero points of intersection.`
      : kind === 1
        ? `The two lines have different slopes, so they are not parallel and cross at exactly one point. So the graphs intersect at exactly one point.`
        : `The two equations have the same slope and the same $y$-intercept, so they describe the same line, and every point on it is on both graphs. So the graphs have infinitely many points of intersection.`;

    const explanation =
      `Choice ${correctOption.letter} is correct. Write each equation in the form $y = mx + b$, where $m$ is the slope and $b$ is the $y$-intercept. ` +
      `The first equation, $${eq1}$, is already in this form, so its slope is $${m1}$ and its $y$-intercept is $${b1}$. ` +
      `${step2} ${conclusion} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

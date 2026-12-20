import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 753
 *
 * The graph of y = f(x), f linear, contains (0, b) and (x2, y2). Which equation defines f?
 * Answer: f(x) = m x + b with m = (y2 - b) / x2.
 *
 * Wrong choices are real slips:
 * - f(x) = b x + m: swapped the slope and the y-intercept
 * - f(x) = m x + y2: used the y-coordinate of the other point as the y-intercept
 * - f(x) = (y2 - b) x + b: used the change in y as the slope without dividing by the change in x
 */
export const generator_753 = {
  metadata: {
    id: "753",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: two wrong choices were the slope minus or plus 2 with made up intercepts and the
  // third used the x-coordinate as the slope (no real slips), all reasons were generic and
  // named no values, choices were plain text and could show "1x", the explanation had the
  // intercept outside math and "- 0" in the fraction, and the slope, intercept and point were
  // always positive with (0, b) listed first. Now signs, the function name and point order
  // vary, choices are typeset, each wrong choice is a real slip whose reason names its value,
  // and the explanation shows each step.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${-c}` : ` + ${c}`);
    const paren = (c: number) => (c < 0 ? `(${c})` : `${c}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      const f = getRandomElement(['f', 'g', 'h']);
      const m = getRandomElement([1, 1, -1]) * getRandomInt(2, 6);
      const b = getRandomElement([1, 1, -1]) * getRandomInt(2, 12);
      const x2 = getRandomElement([1, 1, -1]) * getRandomInt(2, 9);
      const dy = m * x2;               // change in y from (0, b) to (x2, y2)
      const y2 = b + dy;
      if (y2 === 0 || Math.abs(y2) > 60) continue;
      if (b === m || b === dy) continue;   // keep all four slopes/choices distinct

      const eq = (slope: number, c: number) => `$${f}(x) = ${slope}x${term(c)}$`;
      const choices = [eq(m, b), eq(b, m), eq(m, y2), eq(dy, b)];
      if (new Set(choices).size < 4) continue;

      const optionsData = [
        { text: eq(m, b), isCorrect: true, reason: '' },
        { text: eq(b, m), isCorrect: false,
          reason: `it swaps the slope and the $y$-intercept, using $${b}$ as the slope and $${m}$ as the constant term` },
        { text: eq(m, y2), isCorrect: false,
          reason: `its constant term, $${y2}$, is the $y$-coordinate of $(${x2}, ${y2})$, but the $y$-intercept is the $y$-coordinate of the point whose $x$-coordinate is $0$, which is $${b}$` },
        { text: eq(dy, b), isCorrect: false,
          reason: `its slope, $${dy}$, is only the change in $y$; dividing it by the change in $x$, $${x2}$, gives the slope $${m}$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const pts = getRandomElement([true, false])
        ? `$(0, ${b})$ and $(${x2}, ${y2})$`
        : `$(${x2}, ${y2})$ and $(0, ${b})$`;

      const solution = `Since the graph contains $(0, ${b})$, the $y$-intercept is $${b}$. From $(0, ${b})$ to $(${x2}, ${y2})$, the change in $y$ is $${y2} - ${paren(b)} = ${dy}$ and the change in $x$ is $${x2}$, so the slope is $\\frac{${dy}}{${x2}} = ${m}$. Therefore, $${f}(x) = ${m}x${term(b)}$.`;

      return {
        questionText: `In the $xy$-plane, the graph of $y = ${f}(x)$, where $${f}$ is a linear function, contains the points ${pts}. Which equation defines $${f}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_753: no valid draw');
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 741
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [points: (7,21) and (9,25), slope: 2, intercept: 7]
 * - Difficulty factors: [Finding equation from two points]
 * - Distractor patterns: [A = wrong slope, C = using point as slope/intercept, D = using point as slope/intercept]
 * - Constraints: [Points must give clean integer slope and intercept]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_741 = {
  metadata: {
    id: "741",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1212): the choices were plain text instead of $...$ math and could show "+ -17",
  // "+ 0" and "-17/4"; one wrong choice (reciprocal slope with the intercept divided by m) was
  // no real slip; no reason named a value; the steps sat outside $...$; and the slope was always
  // positive. Now the slope and intercept can be negative (never 0, 1 or -1), every choice is
  // typeset, and each wrong choice is a real slip whose reason names its values: subtracting the
  // x-coordinates in the opposite order (slope -m), using the y-coordinate of the first point as
  // the constant term, or adding m times x1 instead of subtracting it. A redraw loop keeps the
  // four choices distinct and avoids zero constants.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const sign = () => (Math.random() < 0.5 ? 1 : -1);

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: h(x) = m x + b through (x1, y1) and (x2, y2).
      const fn = ['f', 'g', 'h'][getRandomInt(0, 2)];
      const m = sign() * getRandomInt(2, 6);
      const b = sign() * getRandomInt(1, 20);
      const x1 = getRandomInt(1, 8);
      const x2 = x1 + getRandomInt(1, 4);
      const y1 = m * x1 + b;
      const y2 = m * x2 + b;
      const bAdded = y1 + m * x1;   // adds m*x1 instead of subtracting it
      if (y1 === 0 || y2 === 0 || bAdded === 0) continue;
      if (Math.abs(y1) > 60 || Math.abs(y2) > 60) continue;

      const eq = (slope: number, c: number) => `$${fn}(x) = ${slope}x${term(c)}$`;

      // STEP 2: options. Each wrong choice is a real slip.
      // The reversed slope -m through (x1, y1) has constant y1 + m*x1 = bAdded.
      const optionsData = [
        { text: eq(m, b), isCorrect: true, reason: '' },
        { text: eq(-m, bAdded), isCorrect: false,
          reason: `its slope, $${-m}$, comes from $\\frac{${y2} - ${par(y1)}}{${x1} - ${x2}}$, which subtracts the $x$-coordinates in the opposite order from the $y$-coordinates` },
        { text: eq(m, y1), isCorrect: false,
          reason: `it uses $${y1}$, the value of $${fn}(x)$ when $x = ${x1}$, as the constant term, but the constant term is the value of $${fn}(x)$ when $x = 0$` },
        { text: eq(m, bAdded), isCorrect: false,
          reason: `its constant term, $${bAdded}$, comes from adding $${m}(${x1}) = ${m * x1}$ to $${y1}$ instead of subtracting it` }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 3: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 4: Return question data.
      return {
        questionText: `For the linear function $${fn}$, the graph of $y = ${fn}(x)$ in the $xy$-plane passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$. Which equation defines $${fn}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. A linear function can be written as $${fn}(x) = mx + b$, where $m$ is the slope and $b$ is the value of $${fn}(x)$ when $x = 0$. The slope of the line through $(${x1}, ${y1})$ and $(${x2}, ${y2})$ is $m = \\frac{${y2} - ${par(y1)}}{${x2} - ${x1}} ${x2 - x1 === 1 ? '' : `= \\frac{${y2 - y1}}{${x2 - x1}} `}= ${m}$. Substituting the point $(${x1}, ${y1})$ into $${fn}(x) = ${m}x + b$ gives $${y1} = ${m}(${x1}) + b$, so $b = ${y1} - ${par(m * x1)} = ${b}$. Therefore, ${eq(m, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_741: no valid draw');
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 737
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope m: 4-12, point x: 2-4, intercept b: 1-5, y = m*x + b]
 * - Difficulty factors: [Finding equation from rate of change and a point]
 * - Distractor patterns: [uses coordinates directly as slope/intercept; swaps
 *   x with slope; wrong slope and intercept]
 * - Constraints: [all four option strings must be pairwise distinct — guarded]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_737 = {
  metadata: {
    id: "737",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: the choices were plain text instead of $...$ math, no reason named a value, one
  // wrong choice (slope + 5, intercept + 10) was no real slip, another (x-coordinate as the
  // slope, slope as the constant) was not a likely slip, and every draw had y increasing by
  // a step of 1 with a positive intercept. Now the slope and constant can be negative, x can
  // step by 1, 2 or 3, and each wrong choice is a real slip whose reason names its values:
  // using the point's coordinates (or, for steps of 2 or 3, not dividing by the step), using
  // the y-value of the point as the constant, or adding m times x instead of subtracting.
  // Values avoid 0 and slopes of 1 or -1 so no choice shows +0 or 1x, and a redraw loop keeps
  // the four choices distinct.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const eq = (slope: number, c: number) => `$y = ${slope}x${term(c)}$`;

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: y = m x + b, with x stepping by `step` and y changing by m * step.
      const m = getRandomElement([1, -1]) * getRandomInt(2, 9);
      const b = getRandomElement([1, -1]) * getRandomInt(1, 15);
      const step = getRandomElement([1, 1, 2, 3]);
      const x0 = getRandomInt(2, 6);
      const y0 = m * x0 + b;
      const change = m * step;
      const bAdded = y0 + m * x0;           // adds m*x0 instead of subtracting it
      const bNoDivide = y0 - change * x0;   // constant that fits slope m*step through the point
      if (y0 === 0 || Math.abs(y0) > 60 || bAdded === 0) continue;
      if (step > 1 && bNoDivide === 0) continue;

      // STEP 2: options. Each wrong choice is a real slip.
      const firstSlip = step === 1
        ? { text: eq(x0, y0), isCorrect: false,
            reason: `it uses the coordinates of the given point, $${x0}$ and $${y0}$, as the slope and the constant term` }
        : { text: eq(change, bNoDivide), isCorrect: false,
            reason: `its slope, $${change}$, is the change in $y$ when $x$ increases by $${step}$, which still has to be divided by $${step}$ to give the change when $x$ increases by $1$` };
      const optionsData = [
        { text: eq(m, b), isCorrect: true, reason: '' },
        firstSlip,
        { text: eq(m, y0), isCorrect: false,
          reason: `it uses $${y0}$, the value of $y$ when $x = ${x0}$, as the constant term, but the constant term is the value of $y$ when $x = 0$` },
        { text: eq(m, bAdded), isCorrect: false,
          reason: `its constant term, $${bAdded}$, comes from adding $${m}(${x0}) = ${m * x0}$ to $${y0}$ instead of subtracting it` }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 3: Shuffle and assign letters (letters only known after shuffling).
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const verb = m > 0 ? 'increases' : 'decreases';
      const slopeStep = step === 1
        ? `Since $y$ ${verb} by $${Math.abs(m)}$ each time $x$ increases by $1$, the slope is $m = ${m}$.`
        : `Since $y$ ${verb} by $${Math.abs(change)}$ each time $x$ increases by $${step}$, the slope is $m = \\frac{${change}}{${step}} = ${m}$.`;

      // STEP 4: Return question data.
      return {
        questionText: `The relationship between two variables, $x$ and $y$, is linear. For every increase of $${step}$ in the value of $x$, the value of $y$ ${verb} by $${Math.abs(change)}$. When the value of $x$ is $${x0}$, the value of $y$ is $${y0}$. Which equation represents this relationship?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. A linear relationship can be written as $y = mx + b$, where $m$ is the slope and $b$ is the value of $y$ when $x = 0$. ${slopeStep} Substituting the point $(${x0}, ${y0})$ into $y = ${m}x + b$ gives $${y0} = ${m}(${x0}) + b$, so $b = ${y0} - ${par(m * x0)} = ${b}$. Therefore, the relationship is ${eq(m, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_737: no valid draw');
  }
};

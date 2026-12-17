import { getRandomInt, getRandomNonZeroInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 569
 *
 * ANALYSIS:
 * - Context: Quadratic model for stock price.
 * - Task: Interpret a specific point (x, y).
 * - Logic: y = ax^2 + bx + c.
 * - Generate random a, b, c such that for a small integer x (1 to 5), y is a
 *   clean positive dollar amount (a is limited to binary-exact decimals, so
 *   y is always an integer or an exact .25/.5/.75 value).
 */
export const generator_569 = {
  metadata: {
    id: "569",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // 1. Math Setup: y = ax^2 + bx + c evaluated at a small integer x.
    // Bounded retry keeps the price positive and distinct from x, so the
    // swapped-variables distractor can never duplicate the correct option.
    let xVal = 2;
    let a: number = 1;
    let b = 2;
    let c = 50;
    let yVal = 58;
    let tries = 0;
    let allPositive = true;
    do {
      xVal = getRandomInt(1, 5);
      // a: binary-exact values only, so a*x^2 never produces float artifacts
      // Fixed: a = -1 (and some -0.5 draws) gave negative stock prices before
      // x = 20, inside the stated domain. Now every price from x = 0 to 20 is positive.
      a = getRandomElement([0.25, 0.5, 1, 2, -0.5]);
      b = getRandomNonZeroInt(-10, 10);
      c = getRandomInt(50, 150);
      yVal = a * xVal * xVal + b * xVal + c;
      const aa = a, bb = b, cc = c;
      allPositive = Array.from({ length: 21 }, (_, t) => aa * t * t + bb * t + cc).every(v => v > 0);
    } while ((yVal <= 0 || yVal === xVal || !allPositive) && ++tries < 50);
    if (yVal <= 0 || yVal === xVal || !allPositive) {
      // Deterministic safe fallback
      xVal = 2; a = 1; b = 2; c = 50;
      yVal = a * xVal * xVal + b * xVal + c; // 58
    }

    // Money display: integer as-is, otherwise exactly two decimals
    const yDisplay = Number.isInteger(yVal) ? yVal.toString() : yVal.toFixed(2);
    // Plain number for coordinates and math (176.5, not 176.50); yDisplay is only for dollar amounts.
    const yPlain = String(yVal);

    // Construct equation string with clean signs/coefficients
    const termA = a === 1 ? 'x^2' : a === -1 ? '-x^2' : `${a}x^2`;
    const bAbs = Math.abs(b);
    const termB = `${b > 0 ? '+' : '-'} ${bAbs === 1 ? '' : bAbs}x`;
    const termC = `+ ${c}`;
    const equation = `y = ${termA} ${termB} ${termC}`;

    const questionText = `The equation $${equation}$ gives the estimated stock price $y$, in dollars, for a certain company $x$ days after a new product launched, for values of $x$ from 0 to 20. Which statement is the best interpretation of $(x, y) = (${xVal}, ${yPlain})$ in this context?`;

    const dayWordX = xVal === 1 ? 'day' : 'days';
    const pair = `$(${xVal}, ${yPlain})$`;
    // Fixed: the explanation was a markdown list (bold headings, bullets, line
    // breaks) and the reasons did not name values; the "increased every day"
    // reason claimed a quadratic cannot increase every day, which is false for
    // many draws (y = x^2 + 8x + 94 does increase on 0 to 20). Each reason now
    // names its values and the explanation is plain sentences with a check.
    const optionsData = [
      {
        text: `The company's estimated stock price increased every day after the new product launched.`,
        isCorrect: false,
        reason: `this statement describes how the price changes over time, but the pair ${pair} gives only one price at one time, so it cannot show that the price increased every day`
      },
      {
        text: `The company's estimated stock price increased by \\$${yDisplay} every ${xVal === 1 ? 'day' : `${xVal} days`} after the new product launched.`,
        isCorrect: false,
        reason: `\\$${yDisplay} is the estimated price ${xVal} ${dayWordX} after the launch, not an amount the price increased by; the pair ${pair} gives a single value of $y$, not a rate of change`
      },
      {
        text: `${xVal} ${dayWordX} after the new product launched, the company's estimated stock price is \\$${yDisplay}.`,
        isCorrect: true,
        reason: ""
      },
      {
        text: `${yPlain} ${yVal === 1 ? 'day' : 'days'} after the new product launched, the company's estimated stock price is \\$${xVal}.`,
        isCorrect: false,
        reason: `${yPlain} is the value of $y$, the price in dollars, and ${xVal} is the value of $x$, the number of days; this choice swaps the two coordinates`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const distractorLines = incorrectOptions
      .map(opt => `Choice ${opt.letter} is incorrect because ${opt.reason}.`)
      .join(' ');

    // Substitution check, e.g. y=(2)^2+8(2)+94=114
    const subA = a === 1 ? `(${xVal})^2` : a === -1 ? `-(${xVal})^2` : `${a}(${xVal})^2`;
    const subB = `${b > 0 ? '+' : '-'}${bAbs === 1 ? '' : bAbs}(${xVal})`;
    const check = `y=${subA}${subB}+${c}=${yPlain}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. In the equation, $x$ is the number of days after the new product launched and $y$ is the estimated stock price, in dollars. The pair $(x, y)=(${xVal}, ${yPlain})$ means that when $x=${xVal}$, the value of $y$ is ${yPlain}. Checking with the equation: $${check}$. So ${xVal} ${dayWordX} after the new product launched, the company's estimated stock price is \\$${yDisplay}. ${distractorLines}`
    };
  }
};

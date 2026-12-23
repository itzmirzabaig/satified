import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 811
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients in y = 6x + 3 form]
 * - Difficulty factors: [Infinitely many solutions, equivalent equations]
 * - Distractor patterns: [Various distribution patterns]
 * - Constraints: [Must multiply entire equation by 2]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_811 = {
  metadata: {
    id: "811",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1282): the choices and the explanation used $$...$$, so every choice was drawn as
    // oversized display math; the explanation was a markdown list ending in **bold** with no
    // "Choice X is correct." opening and no "incorrect because" reasons; the partial choice could
    // show a decimal intercept such as 1.5; and it always multiplied by 2 with positive slope and
    // intercept in factored form. Now choices are inline math, the multiplier (2 to 5), the signs
    // of the slope and intercept, and the choice style (factored or expanded) vary, the explanation
    // follows the standard format, and each reason names its equation and the slip behind it.
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const pick = (lo: number, hi: number) => getRandomInt(lo, hi) * (getRandomInt(0, 1) === 1 ? 1 : -1);

    const m = pick(2, 9);           // slope, never 0 or 1 in size
    const b = pick(1, 9);           // y-intercept, never 0
    const k = getRandomInt(2, 5);   // multiplier
    const factored = getRandomInt(0, 1) === 1;

    // "+ 5" or "- 5" for a constant term that follows another term.
    const cTerm = (c: number) => (c < 0 ? `- ${-c}` : `+ ${c}`);
    // b/k as a signed constant term, reduced ("+ \\frac{5}{2}" or "- 3").
    const bOverK = (() => {
      if (b % k === 0) return cTerm(b / k);
      const g = gcd(Math.abs(b), k);
      return `${b < 0 ? '-' : '+'} \\frac{${Math.abs(b) / g}}{${k / g}}`;
    })();

    const lin = `${m}x ${cTerm(b)}`;                 // mx + b
    const given = `y = ${lin}`;
    const km = k * m, kb = k * b;
    const fullExpanded = `${k}y = ${km}x ${cTerm(kb)}`;
    const xOnlyLine = `y = ${km}x ${cTerm(b)}`;
    const rightLine = `y = ${km}x ${cTerm(kb)}`;

    const correctEq = factored ? `${k}y = ${k}(${lin})` : fullExpanded;
    const xOnlyEq = factored ? `y = ${k}(${m}x) ${cTerm(b)}` : xOnlyLine;
    const rightEq = factored ? `y = ${k}(${lin})` : rightLine;
    const partialEq = factored ? `${k}y = ${k}(${m}x) ${cTerm(b)}` : `${k}y = ${km}x ${cTerm(b)}`;

    const xOnlyWhy = `$${xOnlyEq}$ comes from multiplying only the $x$ term by $${k}$${factored ? `; it simplifies to $${xOnlyLine}$, which` : ', so it'} has slope $${km}$ instead of $${m}$, and the system would have exactly one solution`;
    const rightWhy = `$${rightEq}$ comes from multiplying $${lin}$ by $${k}$ but not $y$${factored ? `; it simplifies to $${rightLine}$, which` : ', so it'} has slope $${km}$ instead of $${m}$, and the system would have exactly one solution`;
    const partialWhy = `$${partialEq}$ comes from multiplying $y$ and the $x$ term by $${k}$ but not the constant $${b}$; dividing both sides by $${k}$ gives $y = ${m}x ${bOverK}$, which has the same slope but a different $y$-intercept, so the lines are parallel and the system would have no solution`;

    const optionsData = [
      { text: `$${correctEq}$`, isCorrect: true, reason: '' },
      { text: `$${xOnlyEq}$`, isCorrect: false, reason: xOnlyWhy },
      { text: `$${rightEq}$`, isCorrect: false, reason: rightWhy },
      { text: `$${partialEq}$`, isCorrect: false, reason: partialWhy },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = factored
      ? `Multiplying both sides of $${given}$ by $${k}$ gives $${correctEq}$, which distributes to $${fullExpanded}$.`
      : `Multiplying both sides of $${given}$ by $${k}$ gives $${k}y = ${k}(${lin})$, which distributes to $${fullExpanded}$.`;

    const explanation = `Choice ${correctOption.letter} is correct. A system of two linear equations has infinitely many solutions when both equations represent the same line, so the second equation must be equivalent to $${given}$. ${solution} Multiplying both sides of an equation by the same nonzero number does not change its solutions, so $${correctEq}$ represents the same line and the system has infinitely many solutions. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `One of the two equations in a system of linear equations is given. The system has infinitely many solutions. Which equation could be the second equation in this system?\n\n$${given}$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

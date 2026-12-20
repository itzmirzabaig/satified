import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 686
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 7, y-intercept: 1/8]
 * - Difficulty factors: [Finding perpendicular slope from fraction intercept]
 * - Distractor patterns: [A: negative reciprocal of intercept, B: correct, C: intercept, D: original slope]
 * - Constraints: [Clean negative reciprocal]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_686 = {
  metadata: {
    id: "686",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  // Fixed: the slope of line k was always positive and the y-intercept always a positive unit
  // fraction, so every draw looked alike; the wrong-choice reasons named no values, wrote
  // "line k" and "y-intercept" without math, and one read "it is negative reciprocal" (missing
  // "the"). Now the slope and the y-intercept can each be negative, the intercept numerator
  // varies, a redraw loop keeps the four choices distinct by value, and each reason names its
  // value and the slip behind it.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    // Writes p/q (q > 0, already reduced) as TeX with the sign in front.
    const fracTex = (p: number, q: number) => {
      if (q === 1) return `${p}`;
      return `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
    };
    // Reduced value p/q with q > 0, as a key for comparing choices by value.
    const key = (p: number, q: number) => {
      const g = gcd(Math.abs(p), Math.abs(q));
      const sgn = q < 0 ? -1 : 1;
      return `${(sgn * p) / g}/${(sgn * q) / g}`;
    };

    // STEP 1: Generate parameters (redraw until all four choices differ in value)
    let slope = 2, bNum = 1, bDen = 2;
    let choices: { p: number; q: number }[] = [];
    do {
      slope = getRandomInt(2, 10) * (getRandomInt(0, 1) === 1 ? 1 : -1);
      bDen = getRandomInt(2, 10);
      do {
        bNum = getRandomInt(1, 3);
      } while (bNum >= bDen || gcd(bNum, bDen) !== 1);
      bNum *= getRandomInt(0, 1) === 1 ? 1 : -1;
      choices = [
        { p: -1, q: slope },          // correct: negative reciprocal of the slope
        { p: slope, q: 1 },           // slope of line k itself
        { p: bNum, q: bDen },         // y-intercept
        { p: -bDen, q: bNum }         // negative reciprocal of the y-intercept
      ];
    } while (new Set(choices.map(c => key(c.p, c.q))).size < 4);

    // Normalize each choice so the denominator is positive
    const norm = (c: { p: number; q: number }) => (c.q < 0 ? { p: -c.p, q: -c.q } : c);
    const [ans, par, icpt, wrongRecip] = choices.map(norm).map(c => fracTex(c.p, c.q));
    const interceptTex = fracTex(bNum, bDen);
    const equation = `y=${slope}x${bNum < 0 ? '-' : '+'}${fracTex(Math.abs(bNum), bDen)}`;

    // STEP 2: Create options
    const optionsData = [
      { text: `$${ans}$`, isCorrect: true, reason: '' },
      { text: `$${par}$`, isCorrect: false, reason: `$${par}$ is the slope of line $k$ itself, which is the slope of a line parallel to line $k$, not perpendicular to it` },
      { text: `$${icpt}$`, isCorrect: false, reason: `$${icpt}$ is the $y$-intercept of line $k$, not a slope` },
      { text: `$${wrongRecip}$`, isCorrect: false, reason: `$${wrongRecip}$ is the negative reciprocal of the $y$-intercept, $${interceptTex}$, instead of the negative reciprocal of the slope, $${slope}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `Line $k$ is defined by $${equation}$. Line $j$ is perpendicular to line $k$ in the $xy$-plane. What is the slope of line $j$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The equation of line $k$ is in slope-intercept form, $y=mx+b$, where $m$ is the slope and $b$ is the $y$-intercept. Comparing $${equation}$ to this form, the slope of line $k$ is $${slope}$. When two lines are perpendicular in the $xy$-plane, the product of their slopes is $-1$. Let $m_j$ be the slope of line $j$, so $${slope}m_j = -1$. Dividing both sides by $${slope}$ gives $m_j = ${ans}$. ${incorrectOptions.map(opt => `Choice ${opt.letter} is incorrect because ${opt.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 825
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 2/7, intercept: 3]
 * - Difficulty factors: [Infinitely many solutions, identify y-intercept]
 * - Distractor patterns: [-3, -1/3, 1/3, 3]
 * - Constraints: [Same line requires same intercept]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

// Greatest common divisor.
function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) { const t = y; y = x % y; x = t; }
  return x || 1;
}

// Reduced fraction num/den as TeX (sign out front, whole numbers plain).
function fracTex(num: number, den: number): string {
  const sign = (num < 0) !== (den < 0) ? '-' : '';
  const n = Math.abs(num);
  const d = Math.abs(den);
  const g = gcd(n, d);
  return d / g === 1 ? `${sign}${n / g}` : `${sign}\\frac{${n / g}}{${d / g}}`;
}

export const generator_825 = {
  metadata: {
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1296): the slope could be an unreduced fraction (4/6), the slope and intercept
    // were always positive, it always asked for b, the choices were not typeset ("-3"), the
    // wrong choices -1/b and 1/b were not real slips and every reason said only "may result
    // from conceptual errors", the explanation said lines "have infinitely many solutions",
    // wrote y-intercept and xy-plane as plain text and used literal blank lines. Now the
    // slope is a reduced fraction of either sign, the intercept can be negative, it asks for
    // m or b, the choices are typeset and checked distinct by value, and each wrong choice is
    // a real slip (sign change, slope and intercept swapped, x-intercept, or the slope of a
    // perpendicular line) whose reason names its value.
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: Random values. Slope p/q is reduced with q >= 2, so it is never a whole number.
      const q = getRandomInt(2, 9);
      const pAbs = getRandomInt(1, 8);
      if (gcd(pAbs, q) !== 1) continue;
      const p = Math.random() < 0.5 ? -pAbs : pAbs;
      const bAbs = getRandomInt(1, 9);
      const b = Math.random() < 0.5 ? -bAbs : bAbs;
      const askB = Math.random() < 0.5;

      const mTex = fracTex(p, q);
      const lineTex = `y=${mTex}x${b < 0 ? '-' : '+'}${Math.abs(b)}`;

      type Opt = { num: number; den: number; isCorrect: boolean; reason: string };
      let optionsData: Opt[];
      if (askB) {
        // x-intercept: 0 = (p/q)x + b gives x = -bq/p.
        const xi = fracTex(-b * q, p);
        optionsData = [
          { num: b, den: 1, isCorrect: true, reason: '' },
          { num: -b, den: 1, isCorrect: false,
            reason: `$${-b}$ is the opposite of the constant term $${b}$ in the given equation, but the second equation must match the given equation exactly, so $b$ is $${b}$, not its opposite` },
          { num: p, den: q, isCorrect: false,
            reason: `$${mTex}$ is the slope of the given line, which is the value of $m$, not $b$` },
          { num: -b * q, den: p, isCorrect: false,
            reason: `$${xi}$ is the $x$-coordinate of the $x$-intercept of the given line, found by setting $y=0$, not the $y$-coordinate of its $y$-intercept` }
        ];
      } else {
        const negM = fracTex(-p, q);
        const perp = fracTex(-q, p);
        optionsData = [
          { num: p, den: q, isCorrect: true, reason: '' },
          { num: b, den: 1, isCorrect: false,
            reason: `$${b}$ is the $y$-coordinate of the $y$-intercept of the given line, which is the value of $b$, not $m$` },
          { num: -p, den: q, isCorrect: false,
            reason: `$${negM}$ is the opposite of the slope $${mTex}$, and a line with slope $${negM}$ and the same $y$-intercept crosses the given line at exactly one point, so that system would have exactly one solution` },
          { num: -q, den: p, isCorrect: false,
            reason: `$${perp}$ is the slope of a line perpendicular to the given line, and perpendicular lines meet at exactly one point, so that system would have exactly one solution, not infinitely many` }
        ];
      }

      // STEP 2: All four choices must be distinct by value (compare num/den by cross products).
      let distinct = true;
      for (let i = 0; i < 4; i++) {
        for (let j = i + 1; j < 4; j++) {
          if (optionsData[i].num * optionsData[j].den === optionsData[j].num * optionsData[i].den) distinct = false;
        }
      }
      if (!distinct) continue;

      // STEP 3: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: `$${fracTex(opt.num, opt.den)}$`,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const asked = askB ? 'b' : 'm';
      const questionText = `$${lineTex}$\n\nOne of the two equations in a system of linear equations is given. The system has infinitely many solutions. If the second equation in the system is $y = mx + b$, where $m$ and $b$ are constants, what is the value of $${asked}$?`;

      const explanation =
        `Choice ${correctOption.letter} is correct. A system of two linear equations has infinitely many solutions only when both equations represent the same line in the $xy$-plane. ` +
        `Two equations written in the form $y=mx+b$ represent the same line only when they have the same slope, $m$, and the same $y$-coordinate of the $y$-intercept, $b$. ` +
        `The given equation, $${lineTex}$, has slope $${mTex}$, and its graph crosses the $y$-axis at $(0, ${b})$. ` +
        `So the second equation must also be $${lineTex}$, which means $m=${mTex}$ and $b=${b}$. ` +
        `Therefore, the value of $${asked}$ is $${askB ? b : mTex}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText: questionText,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_825: no valid draw');
  }
};

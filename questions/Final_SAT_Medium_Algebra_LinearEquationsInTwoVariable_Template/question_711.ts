import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 711
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: num/den with num<den, intercept negative]
 * - Difficulty factors: [Identifying slope from slope-intercept form]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [Fractional slope shown as the coefficient of x]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_711 = {
  metadata: {
    id: "711",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: num and den were drawn independently, so the answer key was often an
    // unreduced fraction such as 7/14 or 10/15; the decimal hint printed 0.5000 for
    // terminating values and 0.6667, which is six characters and does not fit the
    // SAT answer box; the explanation repeated the same fraction twice; and every
    // draw had a positive proper fraction slope and a negative intercept. Now the
    // fraction is in lowest terms, the slope can be negative or greater than 1, the
    // intercept can have either sign, and the entry note lists the forms that fit
    // the answer box (exact decimal, or the decimal truncated and rounded).
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));

    // STEP 1: Parameters. The line is y = (sign*num*x)/den + intercept, with the
    // slope written as one fraction whose numerator holds x.
    let num: number, den: number;
    do {
      if (Math.random() < 0.6) {
        num = getRandomInt(2, 12);           // proper fraction
        den = getRandomInt(num + 1, 20);
      } else {
        den = getRandomInt(2, 9);            // improper fraction
        num = getRandomInt(den + 1, 25);
      }
    } while (gcd(num, den) !== 1);
    const negSlope = Math.random() < 0.35;
    const sign = negSlope ? '-' : '';
    const interMag = getRandomInt(2, 30);
    const intercept = Math.random() < 0.5 ? -interMag : interMag;
    const interStr = intercept < 0 ? `-${interMag}` : `+${interMag}`;

    // Fill-in answer: plain a/b text, which is what the student types.
    const answer = `${sign}${num}/${den}`;
    const slopeTex = `${sign}\\frac{${num}}{${den}}`;

    // STEP 2: Decimal entry forms that fit the SAT answer box (5 characters for
    // a positive answer, 6 for a negative one; a leading 0 is dropped).
    const value = num / den;
    const intPart = Math.floor(value);
    const head = `${sign}${intPart === 0 ? '' : intPart}.`;
    const places = (negSlope ? 6 : 5) - head.length;
    const f = Math.pow(10, places);
    const digits = (v: number) => String(v).padStart(places, '0');
    let d2 = den;
    while (d2 % 2 === 0) d2 /= 2;
    while (d2 % 5 === 0) d2 /= 5;
    const exactFits = d2 === 1 && Math.abs(Math.round(value * f) - value * f) < 1e-9;
    let decimals: string[];
    if (exactFits) {
      const frac = Math.round((value - intPart) * f);
      decimals = [`${head}${digits(frac).replace(/0+$/, '')}`];
    } else {
      const t = Math.floor(value * f) - intPart * f;
      const r = Math.round(value * f) - intPart * f;
      decimals = t === r ? [`${head}${digits(t)}`] : [`${head}${digits(t)}`, `${head}${digits(r)}`];
    }
    const forms = [`${sign}${num}/${den}`, ...decimals].map(x => `$${x}$`);
    const formsText = forms.length === 2 ? `${forms[0]} and ${forms[1]}` : `${forms[0]}, ${forms[1]}, and ${forms[2]}`;

    return {
      questionText: `What is the slope of the graph of $y=${sign}\\frac{${num}x}{${den}}${interStr}$ in the $xy$-plane? (Enter your answer as a fraction or a decimal.)`,
      figureCode: null,
      options: [],
      correctAnswer: answer,
      explanation: `The correct answer is $${slopeTex}$. A line in the $xy$-plane can be written as $y=mx+b$, where $m$ is the slope and $b$ is the $y$-coordinate of the $y$-intercept. Since $${sign}\\frac{${num}x}{${den}}=${slopeTex}x$, the given equation can be written as $y=${slopeTex}x${interStr}$. The coefficient of $x$ is $${slopeTex}$, so the slope is $${slopeTex}$. Note that ${formsText} are examples of ways to enter a correct answer.`
    };
  }
};

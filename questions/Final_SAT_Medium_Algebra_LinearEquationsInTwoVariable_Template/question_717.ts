import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 717
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [points: (4,6), (15,24), slope: 18/11]
 * - Difficulty factors: [Calculating slope from two points]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [Non-integer slope result]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_717 = {
  metadata: {
    id: "717",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: the explanation did not start with "The correct answer is", it
    // repeated the fraction when it was already in lowest terms (23/9 = 23/9),
    // the slope was always positive, the points were always listed left to right
    // with positive coordinates, and there was no note on how a decimal fits the
    // answer box. Now the slope can be negative, coordinates can be negative, the
    // points come in either order, each step is shown once, and the note lists
    // the entry forms that fit the answer box.
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

    // STEP 1: Two points. run = horizontal distance, rise = vertical distance.
    const run = getRandomInt(2, 12);
    const rise = getRandomInt(2, 30);
    const negSlope = Math.random() < 0.4;
    // No coordinate is 0, so the substitution never shows a term like 15-0.
    let ax: number, ay: number, bx: number, by: number;
    do {
      ax = getRandomInt(-9, 12);
      ay = getRandomInt(-12, 15);
      bx = ax + run;
      by = ay + (negSlope ? -rise : rise);
    } while (ax === 0 || ay === 0 || bx === 0 || by === 0);
    // List the points in either order so x2 - x1 can be negative.
    const swap = Math.random() < 0.4;
    const [x1, y1, x2, y2] = swap ? [bx, by, ax, ay] : [ax, ay, bx, by];

    const dy = y2 - y1;
    const dx = x2 - x1;
    const g = gcd(rise, run);
    const finalNum = rise / g;
    const finalDen = run / g;
    const sign = negSlope ? '-' : '';

    // Fill-in answer: plain integer or "a/b" text, which is what the student types.
    const correctAnswer = finalDen === 1 ? `${sign}${finalNum}` : `${sign}${finalNum}/${finalDen}`;
    const answerTex = finalDen === 1 ? `${sign}${finalNum}` : `${sign}\\frac{${finalNum}}{${finalDen}}`;

    // STEP 2: Substitution steps, each shown once.
    const sub = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const steps: string[] = [`\\frac{${y2}-${sub(y1)}}{${x2}-${sub(x1)}}`, `\\frac{${dy}}{${dx}}`];
    // When a difference is negative, rewrite the fraction with its sign in front.
    if (dx < 0 || dy < 0) steps.push(`${sign}\\frac{${Math.abs(dy)}}{${Math.abs(dx)}}`);
    if (g !== 1) steps.push(answerTex);
    const chain = steps.join('=');

    // STEP 3: Decimal entry forms that fit the SAT answer box (5 characters for
    // a positive answer, 6 for a negative one; a leading 0 is dropped).
    let note = '';
    if (finalDen !== 1) {
      const value = finalNum / finalDen;
      const intPart = Math.floor(value);
      const head = `${sign}${intPart === 0 ? '' : intPart}.`;
      const places = (negSlope ? 6 : 5) - head.length;
      const f = Math.pow(10, places);
      const digits = (v: number) => String(v).padStart(places, '0');
      let d2 = finalDen;
      while (d2 % 2 === 0) d2 /= 2;
      while (d2 % 5 === 0) d2 /= 5;
      let decimals: string[];
      if (d2 === 1 && Math.abs(Math.round(value * f) - value * f) < 1e-9) {
        decimals = [`${head}${digits(Math.round((value - intPart) * f)).replace(/0+$/, '')}`];
      } else {
        const t = Math.floor(value * f) - intPart * f;
        const r = Math.round(value * f) - intPart * f;
        decimals = t === r ? [`${head}${digits(t)}`] : [`${head}${digits(t)}`, `${head}${digits(r)}`];
      }
      const forms = [correctAnswer, ...decimals].map(x => `$${x}$`);
      const formsText = forms.length === 2 ? `${forms[0]} and ${forms[1]}` : `${forms[0]}, ${forms[1]}, and ${forms[2]}`;
      note = ` Note that ${formsText} are examples of ways to enter a correct answer.`;
    }

    return {
      questionText: `A line passes through the points $(${x1}, ${y1})$ and $(${x2}, ${y2})$ in the $xy$-plane. What is the slope of the line? (Enter your answer as a fraction or a decimal.)`,
      figureCode: null,
      options: [], // Empty array for fill-in-the-blank, not null
      correctAnswer: correctAnswer,
      explanation: `The correct answer is $${answerTex}$. The slope $m$ of a line that passes through the points $(x_{1}, y_{1})$ and $(x_{2}, y_{2})$ is $m=\\frac{y_{2}-y_{1}}{x_{2}-x_{1}}$. Substituting $(${x1}, ${y1})$ for $(x_{1}, y_{1})$ and $(${x2}, ${y2})$ for $(x_{2}, y_{2})$ yields $m=${chain}$. Therefore, the slope of the line is $${answerTex}$.${note}`
    };
  }
};

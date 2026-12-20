import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 715
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 1/3, 29, 10, 5]
 * - Difficulty factors: [Distributing fraction, combining like terms]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [Final slope should be clean fraction]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_715 = {
  metadata: {
    id: "715",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation did not start with "The correct answer is", printed the
  // same fraction twice (\frac{46}{3}=\frac{46}{3}) and used the hyphenated
  // "right-hand side"; every draw asked for the slope, and the slope, the x term
  // and the constant were always positive. Now it asks for either the slope or the
  // y-coordinate of the y-intercept, the x term and the constant can be negative
  // (so the slope can be negative), a reduction step shows only when it changes
  // the fraction, and the explanation lists entry forms that fit the answer box.
  generate: (): QuestionData => {
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    type Frac = { neg: boolean; num: number; den: number };

    // Reduced fraction pieces: sign, numerator magnitude, denominator.
    const reduce = (n: number, den: number): Frac => {
      const g = gcd(Math.abs(n), den);
      return { neg: n < 0, num: Math.abs(n) / g, den: den / g };
    };
    const tex = (f: Frac) => `${f.neg ? '-' : ''}${f.den === 1 ? f.num : `\\frac{${f.num}}{${f.den}}`}`;
    const plain = (f: Frac) => `${f.neg ? '-' : ''}${f.den === 1 ? f.num : `${f.num}/${f.den}`}`;
    // Unreduced fraction with the sign in front, e.g. -\frac{7}{3}.
    const rawTex = (n: number, den: number) => `${n < 0 ? '-' : ''}\\frac{${Math.abs(n)}}{${den}}`;
    // A signed term after another term: " + 9x", " - \frac{7}{3}".
    const signed = (n: number, body: string) => ` ${n < 0 ? '-' : '+'} ${body}`;

    for (let attempt = 0; attempt < 500; attempt++) {
      // Equation: y = (1/d)(a x + b) + c x = ((a + c d)/d) x + b/d.
      const d = getRandomInt(2, 6);
      const a = getRandomInt(10, 40);
      const b = getRandomElement([1, 1, -1]) * getRandomInt(5, 30);
      const c = getRandomElement([1, 1, -1]) * getRandomInt(2, 10);
      const slopeNum = a + c * d;
      if (slopeNum === 0) continue;
      const askSlope = Math.random() < 0.6;

      const slopeF = reduce(slopeNum, d);
      const interF = reduce(b, d);
      const ansF = askSlope ? slopeF : interF;
      const answerTex = tex(ansF);
      const correctAnswer = plain(ansF);

      // Decimal entry forms that fit the SAT answer box (5 characters for a
      // positive answer, 6 for a negative one; a leading 0 is dropped).
      let entryNote = '';
      if (ansF.den !== 1) {
        const sign = ansF.neg ? '-' : '';
        const value = ansF.num / ansF.den;
        const intPart = Math.floor(value);
        const head = `${sign}${intPart === 0 ? '' : intPart}.`;
        const places = (ansF.neg ? 6 : 5) - head.length;
        const f = Math.pow(10, places);
        const digits = (v: number) => String(v).padStart(places, '0');
        let d2 = ansF.den;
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
        const forms = [plain(ansF), ...decimals].map(x => `$${x}$`);
        const formsText = forms.length === 2 ? `${forms[0]} and ${forms[1]}` : `${forms[0]}, ${forms[1]}, and ${forms[2]}`;
        entryNote = ` Note that ${formsText} are examples of ways to enter a correct answer.`;
      }

      const eq = `y=\\frac{1}{${d}}(${a}x${signed(b, `${Math.abs(b)}`)})${signed(c, `${Math.abs(c)}x`)}`;
      const constTerm = signed(b, `\\frac{${Math.abs(b)}}{${d}}`);
      const distributed = `y=\\frac{${a}}{${d}}x${constTerm}${signed(c, `${Math.abs(c)}x`)}`;
      const slopeSteps = `\\frac{${a}}{${d}}${signed(c, `${Math.abs(c)}`)}=\\frac{${a}}{${d}}${signed(c, `\\frac{${Math.abs(c * d)}}{${d}}`)}=${rawTex(slopeNum, d)}`
        + (slopeF.den === d ? '' : `=${tex(slopeF)}`);
      // A slope of 1 or -1 is written as x or -x, never 1x.
      const slopeCoef = slopeF.num === 1 && slopeF.den === 1 ? (slopeF.neg ? '-' : '') : tex(slopeF);
      const interValue =rawTex(b, d) + (interF.den === d ? '' : `=${tex(interF)}`);
      const intro = `A line in the $xy$-plane can be written as $y=mx+b$, where $m$ is the slope and $b$ is the $y$-coordinate of the $y$-intercept. Distributing $\\frac{1}{${d}}$ in the given equation yields $${distributed}$.`;

      const questionText = askSlope
        ? `What is the slope of the graph of $${eq}$ in the $xy$-plane?`
        : `What is the $y$-coordinate of the $y$-intercept of the graph of $${eq}$ in the $xy$-plane?`;
      const body = askSlope
        ? `${intro} The slope is the sum of the coefficients of $x$, so $m=${slopeSteps}$.`
        : `${intro} Combining the terms with $x$ gives $y=${slopeCoef}x${constTerm}$. The constant term is $${interValue}$, so the $y$-intercept is $(0, ${answerTex})$.`;

      return {
        questionText,
        figureCode: null,
        options: [],
        correctAnswer,
        explanation: `The correct answer is $${answerTex}$. ${body}${entryNote}`
      };
    }
    throw new Error('generator_715: no valid draw');
  }
};

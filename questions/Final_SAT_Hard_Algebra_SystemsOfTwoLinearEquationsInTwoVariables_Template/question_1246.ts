import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1246
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 3, 36, 45, fractions with 12, 4]
 * - Difficulty factors: [Parallel lines condition, slope comparison from different forms]
 * - Distractor patterns: [Wrong slope, same line (infinite solutions), wrong manipulation]
 * - Constraints: [Slope must equal 1/slopeBase, y-intercept must differ]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: null
 *
 * FIXED (WRONG_ANSWER + BAD_EXPLANATION):
 * - The given line a_base*x = b_base*y - c_base rewrites as
 *   x = slopeBase*y - c_base/a_base. c_base is forced to be an exact multiple
 *   of a_base so the "same line" distractor really is the same line.
 *
 * REVIEW FIX (site question 770):
 * - The given equation in the stem was plain text instead of math.
 * - The explanation printed unreduced fractions (y = 4/16 x + 32/16).
 * - Two wrong choices were random slopes (x = 5y) with the generic reason
 *   "has a different slope". They are now real slips: the reciprocal slope
 *   (mixing up x and y) and ignoring the 1/d factor on x. Each reason names
 *   the slope the choice actually has.
 * - slopeBase could only ever be 4 or 6 (the factor search failed otherwise);
 *   it is now built as factor1*factor2 so more slopes appear.
 */

export const generator_1246 = {
  metadata: {
    id: "1246",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const frac = (p: number, q: number): string => {
      const g = gcd(p, q);
      const P = p / g, Q = q / g;
      return Q === 1 ? `${P}` : `\\frac{${P}}{${Q}}`;
    };

    // Correct choice: (1/factor1)x = factor2 y, slope 1/(factor1*factor2).
    const factor1 = getRandomInt(2, 4);
    const factor2 = getRandomInt(2, 4);
    const s = factor1 * factor2;                 // given slope is 1/s

    const a_base = getRandomInt(2, 5);
    const b_base = a_base * s;
    const q = getRandomInt(4, 10);               // given line: x = s y - q
    const c_base = a_base * q;
    const givenInt = frac(q, s);                 // y-intercept of given line, q/s > 0

    // Correct: parallel and distinct (y-intercept 0).
    const optB_text = `\\frac{1}{${factor1}}x = ${factor2}y`;

    // Slip 1: same line as the given equation (infinitely many solutions).
    const optC_text = `x = ${s}y - ${q}`;

    // Slip 2: reciprocal slope (x and y swapped): x = (1/s) y  ->  y = s x.
    const optA_text = `x = \\frac{1}{${s}}y`;

    // Slip 3: ignores the 1/d factor on x: (1/d)x = s y +/- k has slope 1/(d s).
    const d = getRandomInt(2, 4);
    const dSign = getRandomElement(['-', '+']);
    const k = getRandomInt(10, 30);
    const optD_text = `\\frac{1}{${d}}x = ${s}y ${dSign} ${k}`;
    const dInt = frac(k, s);

    const questionText = `One of the two equations in a system of linear equations is $${a_base}x = ${b_base}y - ${c_base}$. The system has no solution. Which equation could be the second equation in this system?`;

    const optionsData = [
      { text: optA_text, isCorrect: false, reason: `multiplying both sides by $${s}$ gives $${s}x = y$, so its slope is $${s}$, the reciprocal of the given slope $\\frac{1}{${s}}$; this comes from mixing up $x$ and $y$, and since the slopes differ, the system would have exactly one solution` },
      { text: optB_text, isCorrect: true, reason: '' },
      { text: optC_text, isCorrect: false, reason: `dividing both sides of the given equation by $${a_base}$ gives exactly $x = ${s}y - ${q}$, so this is the same line and the system would have infinitely many solutions` },
      { text: optD_text, isCorrect: false, reason: `solving it for $y$ gives $y = \\frac{1}{${d * s}}x ${dSign === '-' ? '+' : '-'} ${dInt}$, so its slope is $\\frac{1}{${d * s}}$, not $\\frac{1}{${s}}$; this comes from ignoring the factor $\\frac{1}{${d}}$ on $x$, and since the slopes differ, the system would have exactly one solution` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. A system of two linear equations has no solution when the lines are parallel and distinct, which means they have the same slope and different $y$-intercepts. Adding $${c_base}$ to both sides of the given equation gives $${a_base}x + ${c_base} = ${b_base}y$, and dividing both sides by $${b_base}$ gives $y = \\frac{1}{${s}}x + ${givenInt}$. So the given line has slope $\\frac{1}{${s}}$ and $y$-intercept $${givenInt}$. Dividing both sides of $${optB_text}$ by $${factor2}$ gives $y = \\frac{1}{${s}}x$, which has the same slope $\\frac{1}{${s}}$ and $y$-intercept $0$. Since $0 \\ne ${givenInt}$, the lines are parallel and distinct, so the system has no solution. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: optB_text,
      explanation
    };
  }
};

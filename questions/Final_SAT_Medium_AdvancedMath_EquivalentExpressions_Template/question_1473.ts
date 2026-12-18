import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1473
 * 
 * ANALYSIS:
 * - Context: Binomial Multiplication.
 * - Task: Expand (ax + b)(cx + d).
 * - Result: acx^2 + (ad + bc)x + bd.
 *
 * FIXED (options displayed as plain text — same as Q1470/Q1455/Q1472/Q586):
 * the four option texts came from formatPolynomial() with no $...$  * delimiters, so they rendered raw with a caret. Options are now wrapped in
 * $...$ at construction; the plain unwrapped strings are kept for the
 * explanation, which embeds them inside its own $...$ segments (that's why
 * the explanation already rendered correctly). letterFor() now receives the
 * wrapped texts so it still matches the shuffled options. Nothing else
 * changed.
 */
export const generator_1473 = {
  metadata: {
    id: "1473",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Equivalent Expressions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // 1. Math Setup — bounded retry so every option is distinct and no
    //    x-coefficient is 0 (avoids "0x" terms and duplicate options).
    //    Middles used by the options: correct = ad+bc, d1 = ad-bc, d2 = a+c.
    //    d3 flips the constant's sign (bd is never 0 since b, d are nonzero).
    let a = 2, c = 3, b = 1, d = 5; // safe fallback: middles 13, 7, 5 all distinct & nonzero
    let tries = 0;
    while (tries++ < 50) {
      const aa = getRandomInt(2, 5);
      const cc = getRandomInt(2, 5);
      const bb = getRandomInt(1, 9) * (getRandomInt(0, 1) === 0 ? 1 : -1);
      const dd = getRandomInt(1, 9) * (getRandomInt(0, 1) === 0 ? 1 : -1);
      const mid = aa * dd + bb * cc;
      const altMid = aa * dd - bb * cc;
      const sumMid = aa + cc;
      // Review fix: a middle coefficient of 1 or -1 printed "1x" / "-1x", so
      // those draws are now rejected along with 0.
      if (Math.abs(mid) <= 1 || Math.abs(altMid) <= 1) continue;
      if (altMid === mid || sumMid === mid || altMid === sumMid) continue;
      a = aa; c = cc; b = bb; d = dd;
      break;
    }

    // (ax + b)(cx + d)
    const term1 = a * c; // x^2 coeff
    const term2 = a * d + b * c; // x coeff
    const term3 = b * d; // constant
    
    // Format binomials
    const bin1 = formatBinomial(a, b);
    const bin2 = formatBinomial(c, d);
    
    // 2. Options
    // Correct: ac x^2 + (ad+bc)x + bd
    const correctPoly = formatPolynomial(term1, term2, term3);
    
    // Distractors
    // 1. Wrong middle term (ad - bc)
    const d1 = formatPolynomial(term1, a * d - b * c, term3);
    // 2. Wrong middle term (just sum of constants? or just product of x coeffs?)
    // Let's use (a+c)x for middle
    const d2 = formatPolynomial(term1, a + c, term3);
    // 3. Sign error on constant
    const d3 = formatPolynomial(term1, term2, -term3);

    // Display forms (math-delimited) for the options. The plain strings above
    // stay unwrapped for the explanation, which embeds them inside its own
    // $...$ segments.
    const correctText = `$${correctPoly}$`;
    const d1Text = `$${d1}$`;
    const d2Text = `$${d2}$`;
    const d3Text = `$${d3}$`;

    const optionsData = [
      { text: correctText, isCorrect: true },
      { text: d1Text, isCorrect: false },
      { text: d2Text, isCorrect: false },
      { text: d3Text, isCorrect: false }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;

    // Review fix: the explanation used a markdown list (**First terms:** ...)
    // and its reasons did not name their values; it is now plain sentences in
    // the standard format, and each reason starts with its expression.
    const reasonFor: Record<string, string> = {
      [d1Text]: `$${d1}$ is the result of subtracting the inner product $${b * c}x$ from the outer product $${a * d}x$ instead of adding them`,
      [d2Text]: `$${d2}$ uses the sum of the leading coefficients, $${a} + ${c} = ${a + c}$, as the coefficient of $x$ instead of adding the outer and inner products`,
      [d3Text]: `$${d3}$ has the wrong sign on the constant term, since $(${b})(${d}) = ${term3}$, not $${-term3}$`
    };
    const incorrectOptions = shuffledOptions
      .filter(o => !o.isCorrect)
      .map(o => ({ letter: o.letter, reason: reasonFor[o.text] }));

    return {
      questionText: `Which of the following is equivalent to the expression $(${bin1})(${bin2})$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Multiply each term of $${bin1}$ by each term of $${bin2}$. The first terms give $(${a}x)(${c}x) = ${term1}x^2$, the outer terms give $(${a}x)(${d}) = ${a * d}x$, the inner terms give $(${b})(${c}x) = ${b * c}x$, and the last terms give $(${b})(${d}) = ${term3}$. Combining the like terms gives $${a * d}x ${b * c >= 0 ? '+' : '-'} ${Math.abs(b * c)}x = ${term2}x$, so the product is $${correctPoly}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

// Helpers
function formatBinomial(a: number, b: number): string {
  const sign = b >= 0 ? '+' : '-';
  return `${a}x ${sign} ${Math.abs(b)}`;
}

function formatPolynomial(a: number, b: number, c: number): string {
  // Handle signs
  const signB = b >= 0 ? '+' : '-';
  const signC = c >= 0 ? '+' : '-';
  // If b is 0, omit middle term. If c is 0, omit constant. (Unlikely with current random ranges but good practice)
  return `${a}x^2 ${signB} ${Math.abs(b)}x ${signC} ${Math.abs(c)}`;
}
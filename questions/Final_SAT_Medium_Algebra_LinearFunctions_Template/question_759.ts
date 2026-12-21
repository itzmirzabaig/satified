import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 759
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = 45x + 600, x = 50]
 * - Difficulty factors: [Function evaluation with larger numbers]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward evaluation]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_759 = {
  metadata: {
    id: "759",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1230): the explanation did not start with "The correct answer is N.", totals of
  // 1,000 or more were written inside math with no comma, and every draw asked for the fee for a
  // given number of crates. Now the explanation starts with the answer, large numbers get {,} in
  // math and a comma in plain text, and it asks either for the fee f(x) or, given the fee, for the
  // number of crates x.
  generate: (): QuestionData => {
    // Rate: 30-60 dollars per crate
    const rate = getRandomInt(30, 60);
    // Fixed fee: 400-800 dollars
    const fixedFee = getRandomInt(400, 800);
    // Number of crates: 30-70
    const crates = getRandomInt(30, 70);
    const ask = getRandomElement(['fee', 'crates']);

    const product = rate * crates;
    const totalFee = product + fixedFee;
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}'); // number inside math
    const t = (n: number) => n.toLocaleString('en-US');                        // number in plain text

    const intro = `The function $f$ gives the monthly fee $f(x)$, in dollars, a facility charges to keep $x$ crates in storage. The function is defined by $f(x) = ${rate}x + ${fixedFee}$.`;

    if (ask === 'fee') {
      return {
        questionText: `${intro} What is the monthly fee, in dollars, the facility charges to keep ${crates} crates in storage?`,
        figureCode: null,
        options: [],
        correctAnswer: totalFee.toString(),
        explanation: `The correct answer is ${t(totalFee)}. Substituting $${crates}$ for $x$ in $f(x) = ${rate}x + ${fixedFee}$ gives $f(${crates}) = ${rate}(${crates}) + ${fixedFee} = ${m(product)} + ${fixedFee} = ${m(totalFee)}$. So the facility charges $${m(totalFee)}$ dollars to keep $${crates}$ crates in storage for a month.`
      };
    }

    return {
      questionText: `${intro} For one month, the facility charges a fee of \\$${t(totalFee)}. How many crates does the facility keep in storage that month?`,
      figureCode: null,
      options: [],
      correctAnswer: crates.toString(),
      explanation: `The correct answer is ${crates}. The fee is $f(x)$, so $${m(totalFee)} = ${rate}x + ${fixedFee}$. Subtracting $${fixedFee}$ from both sides gives $${m(product)} = ${rate}x$. Dividing both sides by $${rate}$ gives $x = ${crates}$. So the facility keeps $${crates}$ crates in storage that month.`
    };
  }
};

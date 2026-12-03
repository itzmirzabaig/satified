import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1233
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 * 
 * Description: Modeling consecutive odd integers with an inequality.
 * Fixes:
 * - Cleaned up option LaTeX rendering.
 * - Added proper spacing in algebraic expressions.
 */
export const generator_1233 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the wrong choices had no reasons and two of them mixed several errors, every
    // draw used the same three positions, and the solution was a bold numbered outline.
    // The positions are now drawn at random and each wrong choice is one real slip.
    const coefficient = getRandomInt(10, 15);
    const less = getRandomInt(20, 30);
    const parity = getRandomElement(['odd', 'even']);
    const names = ['first', 'second', 'third', 'fourth'];

    // Position of the integer in the product, and the two positions in the sum.
    const p = getRandomInt(1, 3);
    const [q, r] = shuffle([0, 1, 2, 3].filter(i => i !== p)).slice(0, 2).sort((a, b) => a - b);

    const term = (add: number) => (add === 0 ? 'x' : `(x + ${add})`);
    const sumOf = (gap: number) => `(${term(gap * q)} + ${term(gap * r)})`;
    const product = `${coefficient}(x + ${2 * p})`;
    const sum = sumOf(2);

    const correctText = `$${product} \\le ${sum} - ${less}$`;

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: `$${product} \\le ${less} - ${sum}$`, isCorrect: false, reason: `it subtracts the sum from ${less}, but ${less} less than the sum means that ${less} is subtracted from the sum` },
      { text: `$${coefficient}(x + ${p}) \\le ${sumOf(1)} - ${less}$`, isCorrect: false, reason: `it adds 1 to get from each integer to the next, but consecutive ${parity} integers are 2 apart` },
      { text: `$${coefficient}x + ${2 * p} \\le ${sum} - ${less}$`, isCorrect: false, reason: `it multiplies only $x$ by ${coefficient} instead of multiplying the entire ${names[p]} integer, $x + ${2 * p}$, by ${coefficient}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In a set of four consecutive ${parity} integers, where the integers are ordered from least to greatest, the first integer is represented by $x$. The product of $${coefficient}$ and the ${names[p]} ${parity} integer is at most $${less}$ less than the sum of the ${names[q]} and ${names[r]} ${parity} integers. Which inequality represents this situation?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Consecutive ${parity} integers are 2 apart, so the four integers, in order, are $x$, $x + 2$, $x + 4$, and $x + 6$. The product of ${coefficient} and the ${names[p]} integer is $${product}$. The sum of the ${names[q]} and ${names[r]} integers is $${term(2 * q)} + ${term(2 * r)}$, and ${less} less than this sum is $${sum} - ${less}$. The product is at most this value, which means it is less than or equal to this value, so ${correctText}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

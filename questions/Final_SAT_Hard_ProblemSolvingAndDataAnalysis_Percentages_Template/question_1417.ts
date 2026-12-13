import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1417
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [large percentage increase (multiple of 100%), mid-range result]
 * - Difficulty factors: [Very large percentage increase, careful algebraic setup]
 * - Distractor patterns: [Dividing by (P/100) instead of (1 + P/100), multiplying
 *   instead of dividing, giving the amount of increase instead of the original]
 * - Constraints: [x·(1 + P/100) = result, solve for x]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - algebraic percentage problem]
 *
 * NUMBER CONSTRUCTION (answer-first, exact integers):
 *   Draw d = P/100 as an integer in [10, 25], so the increase P is a multiple of
 *   100% in [1000%, 2500%] and the multiplier is m = d + 1. Draw x = d·j with
 *   j in {2, 3, 4} and set result = x·m. Every option is then an exact integer:
 *   x, result·m (multiplied instead of divided), result/d = j·m (divided by P/100
 *   instead of by 1 + P/100) and result − x = x·d (the amount of the increase).
 *
 * FIXED: the "divided by P/100" choice used Math.round, so it was usually a rounded
 *   value presented as the exact result of a slip; reasons used letters P and r that
 *   never appear in the question and named no values; numbers of 1,000 or more had
 *   no commas. Now every choice is exact, every reason names its numbers, and large
 *   numbers carry commas.
 */

export const generator_1417 = {
  metadata: {
    id: "1417",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const d = getRandomInt(10, 25);           // P/100
    const multiplier = d + 1;                 // 1 + P/100
    const increasePct = d * 100;              // 1000 .. 2500
    const j = getRandomInt(2, 4);             // j = 1 would make x equal P/100, a giveaway
    const x = d * j;                          // the answer
    const result = x * multiplier;            // exact integer

    const wrongMultiply = result * multiplier;   // multiplied by 1 + P/100 instead of dividing
    const wrongDivideDecimal = result / d;       // = j * multiplier, exact
    const increaseAmount = result - x;           // = x * d

    // Plain text numbers get commas; inside math use {,}.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(wrongMultiply), isCorrect: false, reason: `${fmt(wrongMultiply)} is the result of multiplying ${fmt(result)} by ${multiplier} instead of dividing ${fmt(result)} by ${multiplier}` },
      { text: fmt(wrongDivideDecimal), isCorrect: false, reason: `${fmt(wrongDivideDecimal)} is the result of treating an increase of ${fmt(increasePct)}% as multiplying $x$ by $\\frac{${tex(increasePct)}}{100} = ${d}$ and then dividing ${fmt(result)} by ${d} instead of by ${multiplier}` },
      { text: fmt(increaseAmount), isCorrect: false, reason: `${fmt(increaseAmount)} is the amount of the increase, $${tex(result)} - ${x}$, rather than the original value $x$` },
      { text: fmt(x), isCorrect: true, reason: "" }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The result of increasing the quantity $x$ by ${fmt(increasePct)}% is ${fmt(result)}. What is the value of $x$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: fmt(x),
      explanation: `Choice ${correctOption.letter} is correct. Increasing $x$ by ${fmt(increasePct)}% gives $x + \\frac{${tex(increasePct)}}{100}x = ${tex(result)}$. Since $\\frac{${tex(increasePct)}}{100} = ${d}$, this becomes $x + ${d}x = ${multiplier}x = ${tex(result)}$. Solving gives $x = \\frac{${tex(result)}}{${multiplier}} = ${x}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

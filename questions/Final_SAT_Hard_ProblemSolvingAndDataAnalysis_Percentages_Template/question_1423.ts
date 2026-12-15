import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1423
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [14%, 4% (small percentages)]
 * - Difficulty factors: [Compound percentage growth, multiplicative vs additive thinking]
 * - Distractor patterns: [Adding percentages, multiplying percentages incorrectly]
 * - Constraints: [Must compound correctly: 1.14 * 1.04]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - compound percentage problem]
 */

export const generator_1423 = {
  metadata: {
    id: "1423",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Two successive percent increases compound multiplicatively:
    //   y = (1 + P1/100)(1 + P2/100).
    // FIXED (Q957): one wrong choice was 1 + P1*P2/100 ("multiplying the whole
    // number percentages"), which no student would get from this setup; reasons named
    // no values. Now that choice is the compounded increase without the original
    // earnings (y - 1), and every reason gives its numbers. All values are built from
    // integers over 10,000, so they are exact.
    const P1 = getRandomInt(8, 20); // first-year increase
    const P2 = getRandomInt(3, 12); // second-year increase

    const num = (n: number) => Number((n / 10000).toFixed(4)).toString(); // n in ten-thousandths
    const m1 = 10000 + 100 * P1;                      // 1 + P1/100
    const m2 = 10000 + 100 * P2;                      // 1 + P2/100
    const total = (100 + P1) * (100 + P2);            // y, in ten-thousandths (exact)
    const additive = 10000 + 100 * (P1 + P2);         // added the percents
    const multiplyPcts = 10000 + P1 * P2;             // multiplied the percent decimals
    const increaseOnly = total - 10000;               // left out the original earnings
    // Distinct: total - additive = P1*P2 > 0, total - multiplyPcts = 100(P1 + P2) > 0,
    // and increaseOnly < 1 while the other three are greater than 1.

    const optionsData = [
      { text: num(increaseOnly), isCorrect: false, reason: `${num(increaseOnly)} is the combined increase as a fraction of the 2007 earnings, $${num(total)} - 1$; the 2009 earnings also include the original 2007 amount` },
      { text: num(multiplyPcts), isCorrect: false, reason: `${num(multiplyPcts)} comes from multiplying the two increases, $1 + (${num(100 * P1)})(${num(100 * P2)})$, instead of multiplying the two growth factors` },
      { text: num(additive), isCorrect: false, reason: `${num(additive)} comes from adding the percents, $1 + ${num(100 * P1)} + ${num(100 * P2)}$, which ignores that the ${P2}% increase applies to the larger 2008 earnings` },
      { text: num(total), isCorrect: true, reason: "" }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In 2008, an employee earned ${P1}% more than in 2007, and in 2009 the employee earned ${P2}% more than in 2008. If the employee earned $y$ times as much in 2009 as in 2007, what is the value of $y$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: num(total),
      explanation: `Choice ${correctOption.letter} is correct. Let the 2007 earnings be $x$. Increasing by ${P1}% makes the 2008 earnings $${num(m1)}x$, and increasing that by a further ${P2}% makes the 2009 earnings $(${num(m2)})(${num(m1)})x = ${num(total)}x$. So $y = ${num(total)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

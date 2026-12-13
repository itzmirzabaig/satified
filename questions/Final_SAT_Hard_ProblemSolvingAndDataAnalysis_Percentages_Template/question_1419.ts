import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1419
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [230%, 60% (medium percentages)]
 * - Difficulty factors: [Chained percentage relationships, algebraic manipulation]
 * - Distractor patterns: [Multiplying percentages directly, wrong variable relationship]
 * - Constraints: [Must chain a→b→c relationships correctly]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - algebraic percentage problem]
 */

export const generator_1419 = {
  metadata: {
    id: "1419",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // a = (P1/100)*b  and  a = (P2/100)*c
    // => c = (P1/P2)*b, so c is (P1/P2)*100 percent of b.
    let P1 = getRandomInt(180, 280);
    let P2 = getRandomInt(50, 80);

    // correct answer, as a percent of b (question asks "closest to")
    let roundedResult = Math.round((P1 / P2) * 100);
    // Distractors (each derived from a specific misconception)
    let multipliedPcts = Math.round((P1 / 100) * (P2 / 100) * 100); // multiply decimals: ~P1*P2/100
    let wrongOrder = Math.round((P2 / P1) * 100);                   // inverted ratio
    let sumPcts = P1 + P2;                                          // simple addition

    // Guarantee all four values are distinct across the full range. The only
    // realistic collision (verified over the whole grid) is roundedResult ==
    // sumPcts; a bounded resample keeps the distractors clean without changing
    // intent.
    // Also keep the sum choice at least 10 away from the true value: before, draws
    // such as 239% and 76% gave choices 314 (correct, true value 314.47) and 315,
    // so "closest to" hinged on half a unit.
    let tries = 0;
    while (
      tries++ < 200 &&
      (new Set([roundedResult, multipliedPcts, wrongOrder, sumPcts]).size < 4 ||
        Math.abs(sumPcts - (P1 / P2) * 100) < 10)
    ) {
      P1 = getRandomInt(180, 280);
      P2 = getRandomInt(50, 80);
      roundedResult = Math.round((P1 / P2) * 100);
      multipliedPcts = Math.round((P1 / 100) * (P2 / 100) * 100);
      wrongOrder = Math.round((P2 / P1) * 100);
      sumPcts = P1 + P2;
    }

    // Before: reasons named no values ("results from inverting the ratio"), and the
    // explanation used \approx even when the percent came out exact. Now each reason
    // gives its numbers and the explanation writes = when the division is exact.
    const exact = (P1 * 100) % P2 === 0;
    const rel = exact ? '=' : '\\approx';
    const optionsData = [
      { text: multipliedPcts.toString(), isCorrect: false, reason: `${multipliedPcts} comes from multiplying the two percents, $${P1 / 100} \\times ${P2 / 100} \\times 100 ${(P1 * P2) % 100 === 0 ? '=' : '\\approx'} ${multipliedPcts}$, instead of dividing them` },
      { text: wrongOrder.toString(), isCorrect: false, reason: `${wrongOrder} is $b$ as a percent of $c$, $\\frac{${P2}}{${P1}} \\times 100 ${(P2 * 100) % P1 === 0 ? '=' : '\\approx'} ${wrongOrder}$, which inverts the ratio` },
      { text: roundedResult.toString(), isCorrect: true, reason: "" },
      { text: sumPcts.toString(), isCorrect: false, reason: `${sumPcts} is the sum of the two percents, $${P1} + ${P2}$, which does not relate $c$ to $b$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption?.letter || 'C';
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The positive number $a$ is ${P1}% of the number $b$, and $a$ is ${P2}% of the number $c$. If $c$ is $p$% of $b$, which of the following is closest to the value of $p$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: roundedResult.toString(),
      explanation: `Choice ${correctLetter} is correct. From the given information, $a = \\frac{${P1}}{100}\\,b$ and $a = \\frac{${P2}}{100}\\,c$. Setting these equal gives $\\frac{${P1}}{100}\\,b = \\frac{${P2}}{100}\\,c$, so $c = \\frac{${P1}}{${P2}}\\,b$. Writing $c$ as a percent of $b$: $\\frac{${P1}}{${P2}} \\times 100 ${rel} ${roundedResult}$, so $p ${rel} ${roundedResult}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

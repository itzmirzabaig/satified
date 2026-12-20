import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 670
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 2, initial height: 6, final height: 14 (small integers)]
 * - Difficulty factors: [Contextual interpretation of linear equation coefficients]
 * - Distractor patterns: [A confuses doubling with rate, C confuses coefficient with initial+rate, D confuses time per growth]
 * - Constraints: [Equation form: rate*years + initial = final]
 * - Question type: [Contextual interpretation - Multiple Choice Text]
 */

export const generator_670 = {
  metadata: {
    id: "670",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // Fixed: a growth rate of 1 printed "1n", the rate could equal the starting height so
  // "the number 3" was ambiguous, the wrong choices were not parts of the equation
  // (similar trees, doubling), and every draw asked about the same number. Now it asks
  // about the rate or about the whole term with n, and each wrong choice is another
  // quantity in the equation.
  // Fixed: a growth rate of 1 printed "1n", the rate could equal the starting height so
  // "the number 3" was ambiguous, the wrong choices were not parts of the equation
  // (similar trees, doubling), and every draw asked about the same number. Now it asks
  // about the rate or about the whole term with n, and each wrong choice is another
  // quantity in the equation.
  generate: (): QuestionData => {
    let rate = 2, initial = 7, years = 5, final = 17;
    do {
      rate = getRandomInt(2, 4);       // feet per year, never 1 so "1n" cannot appear
      initial = getRandomInt(3, 12);
      years = getRandomInt(3, 9);
      final = initial + rate * years;
    } while (new Set([rate, initial, years, rate * years]).size !== 4);

    const equation = `${rate}n + ${initial} = ${final}`;

    const rateText = 'The average number of feet that the tree grew per year';
    const grownText = 'The total number of feet that the tree grew in $n$ years';
    const plantedText = 'The height, in feet, of the tree when it was planted';
    const reachedText = 'The height, in feet, of the tree after $n$ years';
    const yearsText = `The number of years it took the tree to reach a height of ${final} feet`;
    const reasons: Record<string, string> = {
      [rateText]: `the average number of feet that the tree grew per year is $${rate}$, not $${rate}n$`,
      [grownText]: `the total number of feet that the tree grew in $n$ years is $${rate}n$, not $${rate}$`,
      [plantedText]: `the height of the tree when it was planted is ${initial} feet, the number that is added in the equation`,
      [reachedText]: `the height of the tree after $n$ years is $${rate}n + ${initial}$, which includes the ${initial} feet the tree had when it was planted`,
      [yearsText]: `the number of years it took the tree to reach a height of ${final} feet is $n$`
    };

    const target = getRandomElement([
      {
        ask: `the number $${rate}$`,
        text: rateText,
        wrong: [grownText, plantedText, yearsText],
        step: `Since $n$ is the number of years, $${rate}$ is the average number of feet that the tree grew per year`
      },
      {
        ask: `the term $${rate}n$`,
        text: grownText,
        wrong: [rateText, reachedText, getRandomElement([plantedText, yearsText])],
        step: `The tree took $n$ years to grow that much, so $${rate}n$ is the total number of feet that the tree grew in $n$ years`
      }
    ]);

    const optionsData = [
      { text: target.text, isCorrect: true, reason: '' },
      ...target.wrong.map(text => ({ text, isCorrect: false, reason: reasons[text] }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `A tree had a height of ${initial} feet when it was planted. The equation $${equation}$ can be used to find how many years, $n$, it took the tree to reach a height of ${final} feet. Which of the following is the best interpretation of ${target.ask} in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The height of the tree equals its height when it was planted plus the number of feet that it grew. In the equation $${equation}$, the height when the tree was planted is $${initial}$ and the height it reached is $${final}$, so the number of feet that it grew is $${rate}n$. ${target.step}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

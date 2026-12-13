import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1407
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [37%, 37%, 42%]
 * - Difficulty factors: [Sequential conditional probabilities, complement calculation]
 * - Distractor patterns: [Stopping early, wrong complement, multiplying all wrong]
 * - Constraints: [Final = 0.37 * 0.37 * 0.42 = 0.057498, complement = 94.25%]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None - probability/percentage problem]
 */

export const generator_1407 = {
  metadata: {
    id: "1407",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate three percentages
    const pct1 = getRandomInt(25, 45); // First characteristic
    const pct2 = getRandomInt(25, 45); // Of the first, this % also has the second
    const pct3 = getRandomInt(30, 50); // Of first+second, this % also has the third

    // STEP 2: Everything is computed from the integer N = pct1 * pct2 * pct3, so the
    // fraction that are all three is exactly N / 1,000,000.
    // Before, the explanation called a percent a "fraction", subtracted an already rounded
    // value (100 - 7.20) as if exact, said items "pass steps", and one wrong choice (0.07%,
    // from 41 x 45 x 39 = 71955 divided by 10000 and again by 100) was not a real slip; the
    // reasons named no values. Now the explanation shows the exact products and rounds only
    // at the end, and the wrong choices are real slips: forgetting the complement, stopping
    // after two characteristics, and taking the complement of the last percent only.
    const exactDecimal = (numerator: number, scale: number): string => {
      const digits = String(numerator).padStart(scale + 1, '0');
      const intPart = digits.slice(0, digits.length - scale);
      const frac = digits.slice(digits.length - scale).replace(/0+$/, '');
      return frac.length ? `${intPart}.${frac}` : intPart;
    };
    const N = pct1 * pct2 * pct3;                                  // all three, as a fraction times 1,000,000
    const twoStepsNum = pct1 * pct2;                               // green and rectangular, times 10,000
    const complement = (Math.round((1000000 - N) / 100) / 100).toFixed(2); // answer, to the hundredth
    const allThree = (Math.round(N / 100) / 100).toFixed(2);       // forgot to take the complement
    const earlyStop = exactDecimal(1000000 - twoStepsNum * 100, 4); // complement after two steps (exact)
    const earlyStopText = (Number(earlyStop)).toFixed(2);
    const justThird = (100 - pct3).toFixed(2);                     // complement of the last percent only

    const optionsData = [
      { text: allThree + "%", isCorrect: false, reason: `${allThree}% is about the percentage of the items that are green rectangular metal items, but the question asks for the percentage that are NOT green rectangular metal items` },
      { text: earlyStopText + "%", isCorrect: false, reason: `${earlyStopText}% is $100 - ${exactDecimal(twoStepsNum, 2)}$, the percentage of the items that are not both green and rectangular, which leaves out that only ${pct3}% of the green rectangular items are metal` },
      { text: complement + "%", isCorrect: true, reason: "" },
      { text: justThird + "%", isCorrect: false, reason: `${justThird}% is $100 - ${pct3}$, the percentage of the green rectangular items that are not metal, which ignores the items that are not green or not rectangular` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption?.letter || 'C';
    const correctText = correctOption?.text ?? complement + "%";
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In a box, ${pct1}% of the items are green. Of the green items, ${pct2}% are also rectangular. Of the green rectangular items, ${pct3}% are also metal. Which of the following is closest to the percentage of the items in the box that are NOT green rectangular metal items?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. Since ${pct1}% of the items are green and ${pct2}% of those are rectangular, $${exactDecimal(pct2, 2)} \\times ${pct1}\\% = ${exactDecimal(twoStepsNum, 2)}\\%$ of the items are green and rectangular. Since ${pct3}% of those are metal, $${exactDecimal(pct3, 2)} \\times ${exactDecimal(twoStepsNum, 2)}\\% = ${exactDecimal(N, 4)}\\%$ of the items are green rectangular metal items. So the percentage of the items that are NOT green rectangular metal items is $100\\% - ${exactDecimal(N, 4)}\\% = ${exactDecimal(1000000 - N, 4)}\\%$, which is closest to ${complement}%. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

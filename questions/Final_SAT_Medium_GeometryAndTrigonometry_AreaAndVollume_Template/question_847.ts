import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 847
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base area: 75, height: 10, syrup: 110]
 * - Difficulty factors: [Volume subtraction, total vs partial volume]
 * - Distractor patterns: [A: base/10, B: syrup×something, D: total volume]
 * - Constraints: [Numbers should produce clean integer fruit volume]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_847 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },
  
  // Fixed (Q1318): choices were TeX with no $...$ around them, so they did not typeset; the
  // explanation used "is incorrect;" instead of "because" and its reasons named no values;
  // base area / 10 and syrup + base area were no real slips; values of 1,000+ had no comma;
  // and every draw asked for the fruit. Now it asks for the fruit volume (given the syrup) or
  // the syrup volume (given the fruit), and the wrong choices are real slips: forgetting to
  // subtract, adding instead of subtracting, and giving the other given volume.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES). Exact by construction.
    const baseArea = getRandomInt(60, 90);
    const height = getRandomInt(8, 12);
    const totalVolume = baseArea * height; // 480 to 1,080
    const syrupVolume = getRandomInt(100, 150);
    const fruitVolume = totalVolume - syrupVolume; // at least 330, so all choices differ
    const askFruit = getRandomInt(0, 1) === 1;

    // Commas inside math are written {,}
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const cc = (n: number) => `$${fmt(n)}\\text{ cm}^3$`;

    const answer = askFruit ? fruitVolume : syrupVolume;
    const given = askFruit ? syrupVolume : fruitVolume;
    const askedName = askFruit ? 'the pieces of fruit' : 'the syrup';
    const givenName = askFruit ? 'the syrup' : 'the pieces of fruit';

    // STEP 2: Options. Each reason is bound to its value so it stays right after shuffling.
    const optionsData = [
      { text: cc(answer), isCorrect: true, reason: '' },
      { text: cc(totalVolume), isCorrect: false,
        reason: `$${fmt(totalVolume)}$ is the volume of the whole can, $${baseArea} \\times ${height}$, before the volume of ${givenName} is subtracted` },
      { text: cc(totalVolume + given), isCorrect: false,
        reason: `$${fmt(totalVolume + given)}$ adds the volume of ${givenName} to the volume of the can instead of subtracting it` },
      { text: cc(given), isCorrect: false,
        reason: `$${fmt(given)}$ is the volume of ${givenName}, not the volume of ${askedName}` }
    ];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation
    const explanation = `Choice ${correctOption.letter} is correct. The volume of a cylinder is the area of its base multiplied by its height, so the can holds $${baseArea} \\times ${height} = ${fmt(totalVolume)}$ cm³. The fruit and the syrup together fill the can, so the volume of ${askedName} is the volume of the can minus the volume of ${givenName}: $${fmt(totalVolume)} - ${fmt(given)} = ${fmt(answer)}$ cm³. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    const setup = `A cylindrical can containing pieces of fruit is filled to the top with syrup before being sealed. The base of the can has an area of $${baseArea}\\text{ cm}^2$, and the height of the can is $${height}\\text{ cm}$.`;
    const questionText = askFruit
      ? `${setup} If $${syrupVolume}\\text{ cm}^3$ of syrup is needed to fill the can to the top, which of the following is closest to the total volume of the pieces of fruit in the can?`
      : `${setup} If the pieces of fruit in the can have a total volume of $${fmt(fruitVolume)}\\text{ cm}^3$, which of the following is the volume of syrup needed to fill the can to the top?`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: cc(answer),
      explanation: explanation
    };
  }
};

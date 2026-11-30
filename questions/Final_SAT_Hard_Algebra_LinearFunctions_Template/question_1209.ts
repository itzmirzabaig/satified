import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1209
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base price: 2.74 (decimal), rate: 0.19 (decimal), months: 3]
 * - Difficulty factors: [Interpreting linear model in point-slope form, understanding what constant represents]
 * - Constraints: [F(x) = 2.74 - 0.19(x-3), interpret 2.74 or 0.19]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1209 = {
  metadata: {
    id: "1209",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: random prices were presented as real US Department of Energy data, and
    // January and February ends kept the starting year ("from September 1, 2016, to
    // January 1, 2016"). It also always asked about the same constant.
    const basePriceCents = getRandomInt(200, 399);
    const rateCents = getRandomInt(10, 30);
    const refMonth = getRandomInt(2, 5);
    const dollars = (cents: number) => (cents / 100).toFixed(2);
    const basePrice = dollars(basePriceCents);
    const rate = dollars(rateCents);
    const drop = dollars(rateCents * refMonth);
    const priceAtStart = dollars(basePriceCents + rateCents * refMonth);

    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const startIndex = getRandomInt(0, 11);
    const startYear = getRandomInt(2014, 2019);
    const startDate = `${months[startIndex]} 1, ${startYear}`;
    const endDate = `${months[(startIndex + refMonth) % 12]} 1, ${startYear + (startIndex + refMonth > 11 ? 1 : 0)}`;

    const askRate = getRandomInt(0, 1) === 1;
    const asked = askRate ? rate : basePrice;

    const optionsData = [
      {
        text: `The average monthly decrease in the price per gallon`,
        isCorrect: askRate,
        reason: askRate ? '' : `the average monthly decrease is \\$${rate}, the number multiplied by $(x-${refMonth})$, not \\$${basePrice}`
      },
      {
        text: `The difference in the average price per gallon from ${startDate}, to ${endDate}`,
        isCorrect: false,
        reason: `the price decreased by $${refMonth}(${rate})=${drop}$ dollars over those ${refMonth} months, so this difference is \\$${drop}, not \\$${asked}`
      },
      {
        text: `The average price per gallon on ${startDate}`,
        isCorrect: false,
        reason: `the average price on ${startDate}, is $F(0)=${basePrice}-${rate}(0-${refMonth})=${priceAtStart}$ dollars, not \\$${asked}`
      },
      {
        text: `The average price per gallon on ${endDate}`,
        isCorrect: !askRate,
        reason: askRate ? `the average price on ${endDate}, is $F(${refMonth})=${basePrice}-${rate}(${refMonth}-${refMonth})=${basePrice}$ dollars, not \\$${rate}` : ''
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const solution = askRate
      ? `In the function $F(x)=${basePrice}-${rate}(x-${refMonth})$, each time $x$ increases by 1, the value of $F(x)$ decreases by ${rate}. Since $x$ is the number of months after ${startDate}, and $F(x)$ is the average price per gallon in dollars, the model estimates that the average price per gallon decreased by \\$${rate} each month. Therefore, ${rate} estimates the average monthly decrease in the price per gallon.`
      : `In the function $F(x)=${basePrice}-${rate}(x-${refMonth})$, the value of $F(x)$ is ${basePrice} when $x-${refMonth}=0$, which is when $x=${refMonth}$. Since $x$ is the number of months after ${startDate}, the value $x=${refMonth}$ represents ${endDate}. Therefore, ${basePrice} estimates the average price per gallon, in dollars, on ${endDate}.`;

    return {
      questionText: `The average price per gallon of regular gasoline in a certain region from ${startDate}, to ${endDate}, is modeled by the function $F$ defined by the given equation, where $F(x)$ is the average price per gallon, in dollars, $x$ months after ${startDate}. $$F(x)=${basePrice}-${rate}(x-${refMonth})$$ The constant $${asked}$ in this function estimates which of the following?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

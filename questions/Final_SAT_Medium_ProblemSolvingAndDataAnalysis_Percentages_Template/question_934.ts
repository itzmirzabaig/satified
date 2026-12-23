import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 934
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: $800, depreciation: 20% per year, years: 2, result: $512]
 * - Difficulty factors: [Compound depreciation over multiple years, successive percentage decrease]
 * - Distractor patterns: [A: $480 (linear depreciation), C: $556 (random), D: $640 (after 1 year only)]
 * - Constraints: [value = initial * (1 - rate)^years]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (random backslashes — same as Q932/Q933): the stem and explanation
 * wrote ${...}\\% in PLAIN PROSE (the depreciation rate and the two retention
 * mentions), a literal backslash+percent at runtime with nothing consuming
 * it, so "20\%" displayed. All three are now plain % per the house rule
 * (Q454/Q1225/Q1229/Q1239/Q1400/Q1410/Q1416/Q1421/Q932/Q933). The money()
 * helper's \\$ currency escape is the correct house form and is unchanged.
 * No question logic changed.
 *
 * FIXED (site Q1405 review): the explanation wrote \times in plain text
 * (TeX outside math), each year's value was rounded to whole dollars but
 * shown with "=" as if exact ($730 x 0.73 = $533), so the answer itself was
 * a rounded value, and one wrong choice was just the midpoint of two other
 * values with a vague reason. Now the values are drawn so every year's value
 * is exact to the cent, the chain is typeset, and the wrong choices are real
 * slips: flat (linear) depreciation, stopping one year early, and the total
 * amount lost instead of the value left.
 */

// Money from a whole number of cents. When any value in a draw has cents,
// every amount in that draw is shown with two decimals so the choices match.
let showCents = false;
const money = (cents: number): string => {
  const d = cents / 100;
  return showCents
    ? d.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    : d.toLocaleString('en-US');
};
const textMoney = (cents: number) => `\\$${money(cents)}`;
const mathMoney = (cents: number) => `\\$${money(cents).replace(/,/g, '{,}')}`;

export const generator_934 = {
  metadata: {
    id: "934",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const item = getRandomElement([
      { owner: 'A restaurant owner', thing: 'stove', verb: 'installed', when: 'installed' },
      { owner: 'A bakery owner', thing: 'mixer', verb: 'bought', when: 'bought' },
      { owner: 'A print shop owner', thing: 'printer', verb: 'bought', when: 'bought' },
      { owner: 'A café owner', thing: 'espresso machine', verb: 'installed', when: 'installed' },
    ]);

    // Draw until every year's value is an exact number of cents and all four
    // choices are distinct.
    let initial = 0, rate = 0, years = 0;
    let values: number[] = [];
    let linear = 0, early = 0, loss = 0;
    for (let tries = 0; tries < 500; tries++) {
      initial = getRandomInt(6, 15) * 100;
      rate = getRandomInt(10, 30);
      years = getRandomInt(2, 3);
      values = [initial * 100];
      let exact = true;
      for (let k = 1; k <= years; k++) {
        const c = (initial * 100 * Math.pow(100 - rate, k)) / Math.pow(100, k);
        if (Math.abs(c - Math.round(c)) > 1e-6) exact = false;
        values.push(Math.round(c));
      }
      if (!exact) continue;
      linear = initial * 100 - years * initial * rate; // flat r% of the original every year, in cents
      early = values[years - 1];                       // one year too few
      loss = initial * 100 - values[years];            // total amount lost
      const set = new Set([values[years], linear, early, loss]);
      if (set.size === 4 && loss > 0) break;
    }
    const finalCents = values[years];
    showCents = [...values, linear, early, loss, initial * rate].some(c => c % 100 !== 0);
    const keep = 100 - rate;
    const keepStr = (keep / 100).toFixed(2);

    const optionsData = [
      { text: textMoney(finalCents), isCorrect: true, reason: '' },
      { text: textMoney(linear), isCorrect: false, reason: `${textMoney(linear)} results from subtracting the same ${rate}% of the original value, ${textMoney(initial * rate)}, every year, instead of ${rate}% of the previous year's value` },
      { text: textMoney(early), isCorrect: false, reason: `${textMoney(early)} is the estimated value after only ${years - 1} ${years - 1 === 1 ? 'year' : 'years'}, not ${years} years` },
      { text: textMoney(loss), isCorrect: false, reason: `${textMoney(loss)} is the total amount the value decreased over ${years} years, not the value that remains` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const ordinals = ['first', 'second', 'third'];
    const chain = [];
    for (let k = 1; k <= years; k++) {
      chain.push(`After the ${ordinals[k - 1]} year, the value is $${mathMoney(values[k - 1])} \\times ${keepStr} = ${mathMoney(values[k])}$.`);
    }

    return {
      questionText: `${item.owner} ${item.verb} a new ${item.thing}. At the time it was ${item.when}, the ${item.thing} had a value of \\$${initial.toLocaleString('en-US')}. The owner estimates that each year the value of the ${item.thing} will depreciate by ${rate}% of the previous year's estimated value. What is the estimated value of the ${item.thing} exactly ${years} years after it was ${item.when}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: textMoney(finalCents),
      explanation: `Choice ${correctOption.letter} is correct. Losing ${rate}% each year means the ${item.thing} keeps ${keep}% of the previous year's value, so each year the value is multiplied by ${keepStr}. ${chain.join(' ')} This is the same as $${mathMoney(initial * 100)}(${keepStr})^{${years}} = ${mathMoney(finalCents)}$, so the estimated value after ${years} years is ${textMoney(finalCents)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

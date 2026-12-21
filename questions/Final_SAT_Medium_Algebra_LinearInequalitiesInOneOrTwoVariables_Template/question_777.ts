import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 777
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [current cost: 4334, new cost: 2712, install: 25000]
 * - Difficulty factors: [Savings calculation, inequality setup for payback]
 * - Distractor patterns: [A=wrong direction, C=wrong operation, D=ratio error]
 * - Constraints: [25000 < (4334-2712)*t]
 * - Question type: [Word Problem→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_777 = {
  metadata: {
    id: "777",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1248): money was written as "4334 dollars" with no dollar sign and no commas on
  // 1,000+, the wrong choices' reasons named no values and did not use the "Choice X is
  // incorrect because" form, two wrong choices (subtracting the current cost from the
  // installation cost, and a ratio of the two yearly costs) were not real slips, and every
  // draw was a geothermal system asking when savings exceed the cost. Now money shows with a
  // dollar sign and commas in the stem and as 4{,}334 in math, the wrong choices are the real
  // slips of reversing the symbol, using the new yearly cost as the savings, and using the
  // current yearly cost as the savings, each reason names its values, and the system and the
  // question's direction vary.
  generate: (): QuestionData => {
    // STEP 1: Values. Redraw until the yearly savings differs from the new yearly cost, so
    // the "new cost as savings" choice never equals the correct choice.
    let currentCost = 0, newCost = 0, annualSavings = 0;
    do {
      currentCost = getRandomInt(3500, 5500);
      annualSavings = getRandomInt(1000, 2500);
      newCost = currentCost - annualSavings;
    } while (newCost === annualSavings);
    const installCost = getRandomInt(20000, 30000);

    const system = getRandomElement(['a geothermal heating system', 'solar panels']);
    // exceed: the savings are more than the cost, installCost < annualSavings*t (\\lt in math,
    // since a bare < can be read as an HTML tag).
    // not exceed: the savings are still less than the cost, installCost > annualSavings*t.
    const exceed = getRandomInt(0, 1) === 1;
    const sym = exceed ? '\\lt' : '\\gt';
    const wrongSym = exceed ? '\\gt' : '\\lt';
    const askPhrase = exceed
      ? 'will exceed the installation cost'
      : 'will still be less than the installation cost';
    const otherPhrase = exceed ? 'less than' : 'more than';
    const thisPhrase = exceed ? 'more than' : 'less than';

    // Plain text keeps commas; math writes {,} so the comma is not read as a separator.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');
    const I = fm(installCost), C = fm(currentCost), N = fm(newCost), S = fm(annualSavings);

    // STEP 2: Options. All four differ by value: the symbol or the coefficient differs, and
    // currentCost > annualSavings, currentCost > newCost, newCost !== annualSavings.
    const optionsData = [
      { text: `$${I} ${sym} ${S}t$`, isCorrect: true, reason: '' },
      { text: `$${I} ${wrongSym} ${S}t$`, isCorrect: false,
        reason: `$${I} ${wrongSym} ${S}t$ reverses the inequality symbol, so it describes the years when the total savings is ${otherPhrase} the installation cost` },
      { text: `$${I} ${sym} ${N}t$`, isCorrect: false,
        reason: `$${I} ${sym} ${N}t$ uses the new yearly energy cost of $${N}$ dollars as the yearly savings instead of the difference $${C} - ${N} = ${S}$` },
      { text: `$${I} ${sym} ${C}t$`, isCorrect: false,
        reason: `$${I} ${sym} ${C}t$ uses the current yearly energy cost of $${C}$ dollars as the yearly savings without subtracting the new yearly cost of $${N}$ dollars` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. Each year the homeowner saves the difference between the current and the new yearly energy costs, which is $${C} - ${N} = ${S}$ dollars. ` +
      `After $t$ years, the total savings is $${S}t$ dollars. The total savings is ${thisPhrase} the installation cost of $${I}$ dollars when $${I} ${sym} ${S}t$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `The average annual energy cost for a certain home is \\$${fmt(currentCost)}. The homeowner plans to spend \\$${fmt(installCost)} to install ${system}. The homeowner estimates that the average annual energy cost will then be \\$${fmt(newCost)}. Which of the following inequalities can be solved to find $t$, the number of years after installation at which the total amount of energy cost savings ${askPhrase}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

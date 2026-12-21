import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 791
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [max weight: 4600, trailer: 500, box: 120]
 * - Difficulty factors: [Maximization with constraint, integer solution]
 * - Distractor patterns: [B/C/D=values exceeding weight limit]
 * - Constraints: [500 + 120b ≤ 4600, b ≤ 34.166... → 34]
 * - Question type: [Word Problem→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_791 = {
  metadata: {
    id: "791",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1262): the wrong choices were the answer plus random offsets with no reasons
    // (only "exceed the limit by even more"), the bound was a decimal cut to two places shown
    // as exact ("b \le 46.15"), weights of 1,000 or more had no commas, numbers in the
    // explanation sat outside math, and every draw was the same moving truck. Now the setting
    // varies (truck and trailer, freight elevator, pickup truck), the bound is shown as a
    // fraction and the two whole numbers around it are checked exactly, numbers are typeset
    // with {,} commas, and each wrong choice is one real slip (rounding up, leaving out the
    // fixed weight, adding the fixed weight instead of subtracting it) whose reason names it.
    const settings = [
      { minMax: 4000, maxMax: 6000, fixedMin: 300, fixedMax: 700, items: () => getRandomInt(80, 150),
        thing: 'boxes', fixedName: 'the trailer',
        stem: (M: string, T: number, B: number) => `A moving truck can tow a trailer if the combined weight of the trailer and the boxes it contains is no more than ${M} pounds. What is the maximum number of boxes this truck can tow in a trailer that weighs ${T} pounds if each box weighs ${B} pounds?` },
      { minMax: 2500, maxMax: 4000, fixedMin: 250, fixedMax: 400, items: () => getRandomInt(60, 120),
        thing: 'crates', fixedName: 'the worker and the hand truck',
        stem: (M: string, T: number, B: number) => `A freight elevator can carry a total weight of no more than ${M} pounds. On one trip, a worker and a hand truck that together weigh ${T} pounds will ride in the elevator with a load of crates. If each crate weighs ${B} pounds, what is the maximum number of crates the elevator can carry on this trip?` },
      { minMax: 1500, maxMax: 2400, fixedMin: 180, fixedMax: 320, // Concrete mix is sold in bags of these sizes.
        items: () => [50, 60, 80, 90][getRandomInt(0, 3)],
        thing: 'bags', fixedName: 'the driver and the toolbox',
        stem: (M: string, T: number, B: number) => `A pickup truck can carry a load of no more than ${M} pounds. The driver and a toolbox, which together weigh ${T} pounds, are part of this load. If each bag of concrete mix weighs ${B} pounds, what is the maximum number of bags of concrete mix the truck can carry along with the driver and the toolbox?` }
    ];

    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');

    for (let attempt = 0; attempt < 500; attempt++) {
      const s = settings[getRandomInt(0, settings.length - 1)];
      // STEP 1: Values. The remaining capacity is never an exact multiple of the item weight,
      // so rounding up is a real slip that gives a different value.
      const maxWeight = getRandomInt(s.minMax, s.maxMax);
      const fixedWeight = getRandomInt(s.fixedMin, s.fixedMax);
      const itemWeight = s.items();
      const remaining = maxWeight - fixedWeight;
      if (remaining % itemWeight === 0) continue;

      // STEP 2: Answer and slips.
      const maxItems = Math.floor(remaining / itemWeight);          // correct
      const roundedUp = maxItems + 1;                                // rounds the bound up
      const noFixed = Math.floor(maxWeight / itemWeight);            // leaves out the fixed weight
      const added = Math.floor((maxWeight + fixedWeight) / itemWeight); // adds instead of subtracting
      if (new Set([maxItems, roundedUp, noFixed, added]).size < 4) continue;

      const optionsData = [
        { text: `$${maxItems}$`, isCorrect: true, reason: '' },
        { text: `$${roundedUp}$`, isCorrect: false,
          reason: `$${roundedUp}$ comes from rounding $\\frac{${fm(remaining)}}{${itemWeight}}$ up instead of down, and $${roundedUp}$ ${s.thing} would make the total weight $${fixedWeight} + ${itemWeight}(${roundedUp}) = ${fm(fixedWeight + itemWeight * roundedUp)}$ pounds, which is more than $${fm(maxWeight)}$` },
        { text: `$${noFixed}$`, isCorrect: false,
          reason: `$${noFixed}$ is the greatest whole number less than or equal to $\\frac{${fm(maxWeight)}}{${itemWeight}}$, which leaves out the $${fixedWeight}$ pounds of ${s.fixedName}` },
        { text: `$${added}$`, isCorrect: false,
          reason: `$${added}$ is the greatest whole number less than or equal to $\\frac{${fm(maxWeight + fixedWeight)}}{${itemWeight}}$, which adds the $${fixedWeight}$ pounds of ${s.fixedName} to $${fm(maxWeight)}$ instead of subtracting them` }
      ];

      // STEP 3: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 4: Explanation. The bound stays a fraction; the whole numbers around it are
      // checked exactly instead of showing a cut decimal.
      const explanation =
        `Choice ${correctOption.letter} is correct. Let $n$ be the number of ${s.thing}. The total weight is $${fixedWeight} + ${itemWeight}n$ pounds, and it can be no more than $${fm(maxWeight)}$ pounds, so $${fixedWeight} + ${itemWeight}n \\le ${fm(maxWeight)}$. ` +
        `Subtracting $${fixedWeight}$ from both sides gives $${itemWeight}n \\le ${fm(remaining)}$, and dividing both sides by $${itemWeight}$ gives $n \\le \\frac{${fm(remaining)}}{${itemWeight}}$. ` +
        `Since $${itemWeight}(${maxItems}) = ${fm(itemWeight * maxItems)}$, which is not more than $${fm(remaining)}$, and $${itemWeight}(${roundedUp}) = ${fm(itemWeight * roundedUp)}$, which is more than $${fm(remaining)}$, the maximum whole number of ${s.thing} is $${maxItems}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText: s.stem(fmt(maxWeight), fixedWeight, itemWeight),
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_791: no valid draw');
  }
};

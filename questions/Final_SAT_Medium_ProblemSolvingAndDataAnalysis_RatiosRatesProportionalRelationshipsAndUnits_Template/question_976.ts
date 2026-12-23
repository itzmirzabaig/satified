import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 976
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Egg: 6g protein, $0.36 | Milk: 8g protein, $0.24]
 * - Difficulty factors: [Cost per unit calculation, ratio of ratios]
 * - Distractor patterns: [A: 1:2, B: 2:3, C: 3:4 (various ratio miscalculations)]
 * - Constraints: [Must calculate cost per gram first]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 *
 * REPAIR NOTES:
 * - The stem said "The table above" and described "two foods and the cost of each
 *   food" awkwardly; it now says "The table shows" and names the egg and the milk.
 * - The explanation mixed \\$ signs with $...$ math, so the dollar signs paired up
 *   wrongly and most of the explanation rendered as one italic math line. It now
 *   works in cents with every expression inside $...$.
 * - Distractors came from a pool that could collapse into a filler "n:1" choice with
 *   the reason "an incorrect calculation", the "grams of protein" reason did not say
 *   which order it used, and no reason named its value. Now there are exactly three
 *   real slips (reversed order, total costs, grams of protein) and values are redrawn
 *   until all four ratios differ in value; each reason names its ratio.
 * - Variety: the question always asked egg to milk; the order is now random.
 */

export const generator_976 = {
  metadata: {
    id: "976",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: Egg 6g/$0.36, Milk 8g/$0.24, ratio 2:1
    // Strategy: whole cents per gram so every cost per gram is exact.

    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const reduce = (a: number, b: number): string => {
      const g = gcd(a, b);
      return `${a / g}:${b / g}`;
    };

    let eggProtein = 0, milkProtein = 0, eggCPG = 0, milkCPG = 0;
    let eggFirst = true;
    let first = { protein: 0, cents: 0, cpg: 0 };
    let second = { protein: 0, cents: 0, cpg: 0 };
    let texts: string[] = [];
    do {
      eggProtein = getRandomInt(5, 8);    // a large egg has about 6 grams of protein
      milkProtein = getRandomInt(7, 10);  // a cup of milk has about 8 grams of protein
      eggCPG = getRandomInt(3, 9);        // whole cents per gram of protein
      milkCPG = getRandomInt(2, 6);
      eggFirst = Math.random() < 0.5;
      const egg = { protein: eggProtein, cents: eggProtein * eggCPG, cpg: eggCPG };
      const milk = { protein: milkProtein, cents: milkProtein * milkCPG, cpg: milkCPG };
      first = eggFirst ? egg : milk;
      second = eggFirst ? milk : egg;
      texts = [
        reduce(first.cpg, second.cpg),          // correct
        reduce(second.cpg, first.cpg),          // reversed order
        reduce(first.cents, second.cents),      // total costs
        reduce(first.protein, second.protein)   // grams of protein
      ];
    } while (new Set(texts).size !== 4 || eggCPG === milkCPG);

    const firstName = eggFirst ? '1 large egg' : '1 cup of milk';
    const secondName = eggFirst ? '1 cup of milk' : '1 large egg';
    const firstShort = eggFirst ? 'egg' : 'cup of milk';
    const secondShort = eggFirst ? 'cup of milk' : 'egg';
    const money = (c: number) => (c / 100).toFixed(2);

    // STEP 2: Build HTML table
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; border: 1px solid currentColor;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Food</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Protein</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Cost</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">1 large egg</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${eggProtein} grams</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">$${money(eggProtein * eggCPG)}</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px;">1 cup of milk</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${milkProtein} grams</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">$${money(milkProtein * milkCPG)}</td>
    </tr>
  </tbody>
</table>`;

    // STEP 3: Create options
    const correctRatio = texts[0];
    const optionsData = [
      { text: texts[0], isCorrect: true, reason: '' },
      { text: texts[1], isCorrect: false, reason: `${texts[1]} is the ratio of the cost per gram of protein in ${secondName} to the cost per gram of protein in ${firstName}, which reverses the order asked for` },
      { text: texts[2], isCorrect: false, reason: `${texts[2]} is the ratio of the total costs, ${first.cents} cents to ${second.cents} cents, not the ratio of the costs per gram of protein` },
      { text: texts[3], isCorrect: false, reason: `${texts[3]} is the ratio of the grams of protein, ${first.protein} grams to ${second.protein} grams, not the ratio of the costs per gram of protein` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const g = gcd(first.cpg, second.cpg);
    const reduceNote = g > 1
      ? `, which reduces to $${correctRatio}$ after dividing both parts by $${g}$`
      : `, which is already in lowest terms`;

    return {
      questionText: `The table shows the number of grams of protein in 1 large egg and in 1 cup of milk, along with the cost of each. Based on the table, what is the ratio of the cost per gram of protein in ${firstName} to the cost per gram of protein in ${secondName}?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctRatio,
      explanation: `Choice ${correctOption.letter} is correct. The ${firstShort} costs \\$${money(first.cents)}, or ${first.cents} cents, and has ${first.protein} grams of protein, so its cost per gram of protein is $${first.cents} \\div ${first.protein} = ${first.cpg}$ cents. The ${secondShort} costs \\$${money(second.cents)}, or ${second.cents} cents, and has ${second.protein} grams of protein, so its cost per gram of protein is $${second.cents} \\div ${second.protein} = ${second.cpg}$ cents. It follows that the ratio of the cost per gram of protein in ${firstName} to the cost per gram of protein in ${secondName} is $${first.cpg}:${second.cpg}$${reduceNote}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 814
 *
 * ANALYSIS:
 * - Skill: Systems of Linear Equations (Word Problems) — "set up the system".
 * - Issue Fixed: Options B and D were byte-identical (both used the discount
 *   decimals), and swapped-remaining option A could equal the correct option
 *   when the two discounts were equal — both triggered DUP_OPTIONS.
 * - Rebuild: four structurally distinct coefficient pairs
 *   (r1,r2)/(r2,r1)/(d1,d2)/(d2,d1); prices/discounts chosen so the combined
 *   sale price is an exact integer (no rounding fudge in the correct equation).
 * - Currency stays escaped as \$; coefficients are math, not currency.
 *
 * FIXED (both equations in each option ran together on one line — same as
 * Q308/Q310/Q316): the options joined their two equations with \n, which
 * HTML collapses to a space. Each option is now a single $...$ aligned
 * block: second equation below the first, equals signs aligned.
 *
 * FIXED (percent signs inside math in the explanation — the Q1400/Q1416
 * bug class): "$100\% - 15\% = 85\%$" used \% inside $...$, which this
 * renderer chokes on. Those clauses are now plain text (house rule:
 * percents are never escaped, never inside math). No question logic changed.
 */

export const generator_814 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1285): before, the explanation used a numbered list and dashed bullets instead of
    // the standard "Choice X is correct ... Choice Y is incorrect because ..." paragraph, the
    // reasons named no coefficients, one wrong choice combined two slips (discounts used AND
    // swapped), the second equation of each choice had no & so it did not line up with the
    // first, and the items were always a mirror and a vase. Now the pair of items varies, both
    // equations align on the equals sign, the sale total is computed in whole numbers, and each
    // wrong choice is one slip whose reason names its coefficients: rates swapped, discount
    // fractions used instead of remaining fractions, or percents left as whole numbers.
    const pairs = [
      { a: 'mirror', av: 'm', b: 'vase', bv: 'v' },
      { a: 'lamp', av: 'l', b: 'rug', bv: 'r' },
      { a: 'jacket', av: 'j', b: 'backpack', bv: 'b' },
      { a: 'tent', av: 't', b: 'sleeping bag', bv: 's' },
      { a: 'desk', av: 'd', b: 'chair', bv: 'c' },
    ];
    const pair = getRandomElement(pairs);
    const A = pair.av, B = pair.bv;

    // Prices are multiples of 20 and discounts multiples of 5, so each sale price is a whole
    // number of dollars: (100 - d) * price / 100.
    const pa = 20 * getRandomInt(1, 6);
    const pb = 20 * getRandomInt(1, 6);
    const totalOriginal = pa + pb;

    // First discount from 15..35 and second from 40..60, so they always differ and no two
    // choices can match.
    const discount1 = getRandomElement([15, 20, 25, 30, 35]);
    const discount2 = getRandomElement([40, 45, 50, 55, 60]);
    const remain1 = 100 - discount1;
    const remain2 = 100 - discount2;
    const sale = (remain1 * pa + remain2 * pb) / 100; // exact whole number

    // Trim helper: 0.65 -> "0.65", 0.50 -> "0.5", 0.20 -> "0.2".
    const dec = (pct: number): string => (pct / 100).toFixed(2).replace(/\.?0+$/, '');
    const r1 = dec(remain1), r2 = dec(remain2);
    const d1 = dec(discount1), d2 = dec(discount2);

    // One aligned block per choice: both equations stack with the equals signs lined up.
    const firstEq = `${A} + ${B} &= ${totalOriginal}`;
    const sys = (c1: string, c2: string) =>
      `$\\begin{aligned} ${firstEq} \\\\ ${c1}${A} + ${c2}${B} &= ${sale} \\end{aligned}$`;

    const optionsData = [
      { text: sys(r1, r2), isCorrect: true, reason: '' },
      { text: sys(r2, r1), isCorrect: false,
        reason: `it swaps the remaining fractions, multiplying the ${pair.a}'s price by $${r2}$ and the ${pair.b}'s price by $${r1}$` },
      { text: sys(d1, d2), isCorrect: false,
        reason: `it multiplies by the discount fractions $${d1}$ and $${d2}$, which gives the amounts saved, not the amounts paid` },
      { text: sys(String(remain1), String(remain2)), isCorrect: false,
        reason: `it uses the percents $${remain1}$ and $${remain2}$ as whole numbers instead of the decimals $${r1}$ and $${r2}$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const questionText = `The combined original price of a ${pair.a} and a ${pair.b} is \\$${totalOriginal}. A ${discount1}% discount is applied to the ${pair.a} and a ${discount2}% discount is applied to the ${pair.b}, making the combined sale price of the two items \\$${sale}. Which system of equations gives the original price $${A}$, in dollars, of the ${pair.a} and the original price $${B}$, in dollars, of the ${pair.b}?`;

    // Percents stay in plain text (house rule: never \% inside math).
    const explanation = `Choice ${correctOption.letter} is correct. The original prices add to \\$${totalOriginal}, so $${A} + ${B} = ${totalOriginal}$. The ${pair.a} has a ${discount1}% discount, so its sale price is 100% minus ${discount1}%, or ${remain1}%, of its original price, which is $${r1}${A}$. The ${pair.b} has a ${discount2}% discount, so its sale price is ${remain2}% of its original price, which is $${r2}${B}$. The combined sale price is \\$${sale}, so $${r1}${A} + ${r2}${B} = ${sale}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

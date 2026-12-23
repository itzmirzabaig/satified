import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 821
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [group size: double-digit, prices: ~50-90, revenue: 4-digit]
 * - Difficulty factors: [Word problem, system setup, substitution method]
 * - Distractor patterns: [plausible child counts]
 * - Constraints: [Ensure integer solutions, valid counts]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_821 = {
  metadata: {
    id: "821",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1292): the wrong choices were the answer plus or minus 1, 2 or 3 with no reasons,
    // the choices were not typeset, revenues of 1,000 or more had no commas, the explanation
    // could show "1c" and put numbers outside math, the stem said "whale-watching", and every
    // draw was a whale watching group asking for the number of children. Now the setting and
    // the asked group (adults or children) vary, prices are multiples of 5, numbers are typeset
    // with {,} commas, and each wrong choice is one real slip (giving the other group, a sign
    // slip when combining or distributing terms, or leaving the children out of the revenue
    // equation) whose reason names its values. Draws are redrawn until all four choices are
    // distinct whole numbers between 1 and one less than the group size.
    const settings = [
      'A company that provides whale watching tours',
      'A company that runs snorkeling trips',
      'A company that offers guided kayak tours'
    ];
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');

    // The prices are picked first and kept for many tries at the counts, so that a few price
    // pairs (such as 50 and 25) that pass the whole number checks most often do not dominate.
    for (let pricePick = 0; pricePick < 500; pricePick++) {
      // STEP 1: Answer first. p = adult price, q = child price, d = p - q.
      const p = 5 * getRandomInt(10, 19);            // 50 to 95 dollars
      const q = p - 5 * getRandomInt(2, 6);          // 10 to 30 dollars less
      if (q < 20) continue;
      const d = p - q;
      const sum = p + q;
      for (let attempt = 0; attempt < 400; attempt++) {
        const company = settings[getRandomInt(0, settings.length - 1)];
        const askChildren = getRandomInt(0, 1) === 1;
        const groupSize = getRandomInt(15, 35);
        const numChildren = getRandomInt(3, groupSize - 3);
        const numAdults = groupSize - numChildren;
        const revenue = p * numAdults + q * numChildren;

        const answer = askChildren ? numChildren : numAdults;
        const other = askChildren ? numAdults : numChildren;

        // STEP 2: Slips (each must be a whole number).
        // Children: d*c = pN - R; combining -pc + qc as -(p + q)c gives (p + q)c = pN - R.
        // Adults: d*a = R - qN; distributing q(N - a) as qN + qa gives (p + q)a = R - qN.
        const rhs = askChildren ? p * groupSize - revenue : revenue - q * groupSize; // = d * answer
        if (rhs % sum !== 0) continue;
        const signSlip = rhs / sum;
        // Leaving the children out of the revenue equation: pa = R.
        if (revenue % p !== 0) continue;
        const adultsOnly = revenue / p;
        const dropSlip = askChildren ? groupSize - adultsOnly : adultsOnly;

        const values = [answer, other, signSlip, dropSlip];
        if (new Set(values).size < 4) continue;
        if (values.some(v => v < 1 || v > groupSize - 1)) continue;

        const askWord = askChildren ? 'children' : 'adults';
        const otherWord = askChildren ? 'adults' : 'children';

        const signReason = askChildren
          ? `$${signSlip}$ comes from combining $-${p}c$ and $${q}c$ as $-${sum}c$ instead of $-${d}c$, which gives $${sum}c = ${fm(rhs)}$`
          : `$${signSlip}$ comes from distributing $${q}(${groupSize} - a)$ as $${fm(q * groupSize)} + ${q}a$ instead of $${fm(q * groupSize)} - ${q}a$, which gives $${sum}a = ${fm(rhs)}$`;
        const dropReason = askChildren
          ? `$${dropSlip}$ comes from leaving the children out of the revenue equation, so $${p}a = ${fm(revenue)}$ gives $a = ${adultsOnly}$ and then $c = ${groupSize} - ${adultsOnly} = ${dropSlip}$`
          : `$${dropSlip}$ comes from leaving the children out of the revenue equation, so $${p}a = ${fm(revenue)}$ gives $a = \\frac{${fm(revenue)}}{${p}} = ${dropSlip}$`;

        const optionsData = [
          { text: `$${answer}$`, isCorrect: true, reason: '' },
          { text: `$${other}$`, isCorrect: false,
            reason: `$${other}$ is the number of ${otherWord} in the group, not the number of ${askWord}` },
          { text: `$${signSlip}$`, isCorrect: false, reason: signReason },
          { text: `$${dropSlip}$`, isCorrect: false, reason: dropReason }
        ];

        // STEP 3: Shuffle and assign letters.
        const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
          ...opt,
          letter: String.fromCharCode(65 + index)
        }));
        const correctOption = shuffledOptions.find(o => o.isCorrect)!;
        const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

        // STEP 4: Explanation with every step shown.
        const setup =
          `Let $a$ be the number of adults and $c$ be the number of children in the group. ` +
          `The group has $${groupSize}$ people, so $a + c = ${groupSize}$. ` +
          `The revenue was $${fm(revenue)}$ dollars, so $${p}a + ${q}c = ${fm(revenue)}$. `;
        const solve = askChildren
          ? `The first equation gives $a = ${groupSize} - c$. Substituting this into the second equation gives $${p}(${groupSize} - c) + ${q}c = ${fm(revenue)}$, or $${fm(p * groupSize)} - ${p}c + ${q}c = ${fm(revenue)}$, which simplifies to $${fm(p * groupSize)} - ${d}c = ${fm(revenue)}$. ` +
            `Adding $${d}c$ to both sides and subtracting $${fm(revenue)}$ from both sides gives $${d}c = ${fm(rhs)}$, so $c = ${numChildren}$. `
          : `The first equation gives $c = ${groupSize} - a$. Substituting this into the second equation gives $${p}a + ${q}(${groupSize} - a) = ${fm(revenue)}$, or $${p}a + ${fm(q * groupSize)} - ${q}a = ${fm(revenue)}$, which simplifies to $${d}a + ${fm(q * groupSize)} = ${fm(revenue)}$. ` +
            `Subtracting $${fm(q * groupSize)}$ from both sides gives $${d}a = ${fm(rhs)}$, so $a = ${numAdults}$. `;
        const check = askChildren
          ? `Then $a = ${groupSize} - ${numChildren} = ${numAdults}$, and $${p}(${numAdults}) + ${q}(${numChildren}) = ${fm(p * numAdults)} + ${fm(q * numChildren)} = ${fm(revenue)}$, so there were $${numChildren}$ children in the group. `
          : `Then $c = ${groupSize} - ${numAdults} = ${numChildren}$, and $${p}(${numAdults}) + ${q}(${numChildren}) = ${fm(p * numAdults)} + ${fm(q * numChildren)} = ${fm(revenue)}$, so there were $${numAdults}$ adults in the group. `;

        const explanation =
          `Choice ${correctOption.letter} is correct. ` + setup + solve + check +
          incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

        return {
          questionText: `${company} takes groups of ${groupSize} people at a time. The company charges \\$${p} per adult and \\$${q} per child. If the company's revenue for one group of adults and children was \\$${fmt(revenue)}, how many people in the group were ${askWord}?`,
          figureCode: null,
          options: shuffledOptions.map(o => ({ text: o.text })),
          correctAnswer: correctOption.text,
          explanation: explanation
        };
      }
    }
    throw new Error('generator_821: no valid draw');
  }
};

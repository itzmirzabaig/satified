import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 905
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 80 (double-digit), sample count: 20 (clean fraction), total: 1,500 (triple-digit)]
 * - Difficulty factors: [Sample proportion scaling, avoiding "exact" claims with estimates]
 * - Distractor patterns: [A=75 (calculation error: 20/80 * 300), B=exact claim with wrong calc, C=estimate but wrong calc]
 * - Constraints: [Must calculate: (sample count/sample size) * total population]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

// Review fix: before, the wrong choices were "exactly (estimate - 50)" and "half the estimate",
// which are answer offsets with no real student slip, the explanation used "Choice X is incorrect."
// with reasons that named "a calculation error", fractions and numbers were plain text instead of
// math, the sample fraction was always 1 over something, and it always asked about the customers
// who made the purchase. Now the fraction varies (fitted to each context), it asks about the
// customers who did or did not make the purchase, and the wrong choices are real slips: treating
// the estimate as exact, estimating the complementary group, and using the sample count unscaled.
// A sample fraction of 1/2 is excluded because the estimate and its complement would be equal.

export const generator_905 = {
  metadata: {
    id: "905",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const fmt = (v: number) => v.toLocaleString('en-US');
    const m = (v: number) => fmt(v).replace(/,/g, '{,}');

    // Each context has realistic sample fractions [numerator, denominator] and a range for the
    // number of customers (in hundreds) for its time period.
    const contexts = [
      { item: "receipts", did: "purchased fruit", didNot: "did not purchase fruit", when: "last Thursday", fracs: [[1, 4], [2, 5], [3, 10], [3, 5]], pop: [10, 30] },
      { item: "transactions", did: "bought organic products", didNot: "did not buy organic products", when: "yesterday", fracs: [[1, 4], [1, 5], [3, 10], [2, 5]], pop: [10, 30] },
      { item: "sales records", did: "used a coupon", didNot: "did not use a coupon", when: "last weekend", fracs: [[1, 4], [1, 5], [3, 10], [1, 10]], pop: [20, 50] },
      { item: "receipts", did: "purchased a gift card", didNot: "did not purchase a gift card", when: "last month", fracs: [[1, 10], [1, 20], [1, 25], [3, 20]], pop: [40, 90] }
    ];
    const sampleSizes = [40, 50, 80, 100, 120, 125, 150, 200, 250];

    let context = contexts[0];
    let k = 1, d = 4, n = 80, P = 1500, askNot = false;
    let sDid = 0, sT = 0, sOther = 0, eDid = 0, eT = 0, eOther = 0;
    let tries = 0;
    do {
      context = getRandomElement(contexts);
      [k, d] = getRandomElement(context.fracs);
      const sizes = sampleSizes.filter(s => s % d === 0);
      n = getRandomElement(sizes);
      P = getRandomInt(context.pop[0], context.pop[1]) * 100;
      askNot = Math.random() < 0.5;
      sDid = (n * k) / d;               // customers in the sample who made the purchase
      eDid = (P * k) / d;               // estimate for all customers who made the purchase
      sT = askNot ? n - sDid : sDid;    // sample count for the group asked about
      sOther = n - sT;
      eT = askNot ? P - eDid : eDid;    // best estimate for the group asked about
      eOther = P - eT;
      // Guard: whole numbers, and the three values shown in the choices distinct.
    } while (
      (!Number.isInteger(sDid) || !Number.isInteger(eDid) ||
        eT === eOther || sT === eT || sT === eOther) &&
      tries++ < 100
    );

    const verb = askNot ? context.didNot : context.did;
    const otherVerb = askNot ? context.did : context.didNot;
    const kT = askNot ? d - k : k; // reduced fraction for the group asked about is kT/d

    const correctText = `The best estimate for the number of customers who ${verb} ${context.when} is ${fmt(eT)}.`;

    const optionsData = shuffle([
      { text: correctText, isCorrect: true, reason: '' },
      {
        text: `Exactly ${fmt(eT)} customers ${verb} ${context.when}.`,
        isCorrect: false,
        reason: `although $${m(eT)}$ is the best estimate, it comes from a random sample of $${n}$ customers, so it cannot show that exactly $${m(eT)}$ customers ${verb}; the actual number could be somewhat different`
      },
      {
        text: `The best estimate for the number of customers who ${verb} ${context.when} is ${fmt(eOther)}.`,
        isCorrect: false,
        reason: `$${m(eOther)}$ uses the $${sOther}$ customers in the sample who ${otherVerb} instead of the $${sT}$ who ${verb}, so it estimates the number of customers who ${otherVerb}`
      },
      {
        text: `Exactly ${fmt(sT)} customers ${verb} ${context.when}.`,
        isCorrect: false,
        reason: `$${sT}$ is only the number of customers in the sample who ${verb}; it is not scaled up to all $${m(P)}$ customers, and a sample can give only an estimate, not an exact count`
      }
    ]).map((opt, index) => ({ ...opt, letter: String.fromCharCode(65 + index) }));

    const correctOption = optionsData.find(o => o.isCorrect)!;
    const incorrectOptions = optionsData.filter(o => !o.isCorrect);

    const countStep = askNot
      ? `Since $${sDid}$ of the $${n}$ customers in the sample ${context.did}, $${n} - ${sDid} = ${sT}$ of them ${context.didNot}. `
      : '';
    const steps =
      countStep +
      `Because the customers were selected at random, the fraction of the sample who ${verb}, $\\frac{${sT}}{${n}}$, or $\\frac{${kT}}{${d}}$, is a reasonable estimate of the fraction of all customers who ${verb} ${context.when}. ` +
      `Multiplying this fraction by the total number of customers gives $\\frac{${kT}}{${d}}(${m(P)}) = ${m(eT)}$. ` +
      `So the best estimate for the number of customers who ${verb} is $${m(eT)}$. Since this number comes from a sample, it is an estimate, not an exact count.`;

    return {
      questionText: `A store manager reviewed the ${context.item} of ${n} customers who were selected at random from all the customers who made purchases ${context.when}. Of these ${n} ${context.item}, ${sDid} showed that the customer had ${context.did}. If ${fmt(P)} customers made purchases ${context.when}, which of the following is the most appropriate conclusion?`,
      figureCode: null,
      options: optionsData.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

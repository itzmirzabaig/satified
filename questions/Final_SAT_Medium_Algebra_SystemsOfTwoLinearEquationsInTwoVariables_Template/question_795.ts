import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 795
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [prices: 12.45, 19.42 (decimal currency), quantities: 1-4]
 * - Difficulty factors: [Word problem with decimals, system setup]
 * - Distractor patterns: [3.77, 3.88, 4.15, 4.34 - close price values]
 * - Constraints: [Decimal arithmetic, realistic prices]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_795 = {
  metadata: {
    id: "795",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1266): two of the wrong choices were the egg price minus 46 and minus 19
    // cents, explained only as "arithmetic slips during elimination", so their reasons named
    // no values; the reasons used "is incorrect:" instead of the standard format, the choices
    // were not typeset, the explanation wrapped numbers in stray parentheses like $(4)$, and
    // every draw was the same bread and eggs with quantities 1, 2, 4, 1, always asking for the
    // eggs. Now the setting, the quantities and the item asked about vary, values are exact
    // cents, and each wrong choice is one real slip whose reason names its value: the price of
    // the other item, adding instead of subtracting the terms when eliminating, or the cost of
    // all of that item in the first purchase instead of one.
    const settings = [
      { place: 'grocery store', items: [
        { one: 'loaf of bread', many: 'loaves of bread', letter: 'b', min: 200, max: 500 },
        { one: 'dozen eggs', many: 'dozen eggs', letter: 'e', min: 300, max: 550 }
      ] },
      { place: 'office supply store', items: [
        { one: 'notebook', many: 'notebooks', letter: 'n', min: 150, max: 450 },
        { one: 'pack of pens', many: 'packs of pens', letter: 'p', min: 300, max: 700 }
      ] },
      { place: 'movie theater', items: [
        { one: 'ticket', many: 'tickets', letter: 't', min: 900, max: 1500 },
        { one: 'bag of popcorn', many: 'bags of popcorn', letter: 'c', min: 450, max: 900 }
      ] },
      { place: 'farmers market', items: [
        { one: 'pound of apples', many: 'pounds of apples', letter: 'a', min: 150, max: 300 },
        { one: 'pound of grapes', many: 'pounds of grapes', letter: 'g', min: 250, max: 450 }
      ] }
    ];

    const d = (cents: number) => (cents / 100).toFixed(2);      // plain dollar amount
    const term = (coef: number, v: string) => (coef === 1 ? v : `${coef}${v}`);
    const qty = (n: number, it: { one: string; many: string }) => `${n} ${n === 1 ? it.one : it.many}`;

    for (let attempt = 0; attempt < 5000; attempt++) {
      const s = settings[getRandomInt(0, settings.length - 1)];
      const askIdx = getRandomInt(0, 1);        // item asked about (A); the other is U
      const A = s.items[askIdx];
      const U = s.items[1 - askIdx];

      // STEP 1: Prices in cents and quantities. Purchase 1 has 1 of U and q1 of A;
      // purchase 2 has n of U and q2 of A. Eliminating U: (n*q1 - q2) A = n*T1 - T2.
      const aCents = getRandomInt(A.min, A.max);
      const uCents = getRandomInt(U.min, U.max);
      const q1 = getRandomInt(2, 4);
      const n = getRandomInt(2, 5);
      const q2 = getRandomInt(1, 3);
      const k = n * q1 - q2;                    // coefficient left after elimination
      if (k < 2) continue;
      const T1 = uCents + q1 * aCents;
      const T2 = n * uCents + q2 * aCents;
      const nT1 = n * T1;
      const diff = nT1 - T2;                    // = k * aCents

      // STEP 2: Slips (all exact cents).
      const kWrong = n * q1 + q2;               // added the A terms instead of subtracting
      if (diff % kWrong !== 0) continue;
      const signSlip = diff / kWrong;
      const allOfA = q1 * aCents;               // cost of all q1 units of A in purchase 1
      if (new Set([aCents, uCents, signSlip, allOfA]).size < 4) continue;

      // STEP 3: Equations, written with the two items in the same order as the stem.
      const coef1 = askIdx === 0 ? [q1, 1] : [1, q1];
      const coef2 = askIdx === 0 ? [q2, n] : [n, q2];
      const L = s.items.map(it => it.letter);
      const eq1 = `${term(coef1[0], L[0])} + ${term(coef1[1], L[1])} = ${d(T1)}`;
      const eq2 = `${term(coef2[0], L[0])} + ${term(coef2[1], L[1])} = ${d(T2)}`;
      const eq1n = `${term(n * coef1[0], L[0])} + ${term(n * coef1[1], L[1])} = ${d(nT1)}`;
      const a = A.letter;
      // Check of the second purchase, in the same item order as the stem (no "1(...)").
      const vals = askIdx === 0 ? [aCents, uCents] : [uCents, aCents];
      const prod = (c: number, v: number) => (c === 1 ? d(v) : `${c}(${d(v)})`);
      const check2 = `${prod(coef2[0], vals[0])} + ${prod(coef2[1], vals[1])}`;
      const u = U.letter;

      const optionsData = [
        { text: `$${d(aCents)}$`, isCorrect: true, reason: '' },
        { text: `$${d(uCents)}$`, isCorrect: false,
          reason: `$${d(uCents)}$ is the value of $${u}$, the cost of 1 ${U.one}, not the cost of 1 ${A.one}` },
        { text: `$${d(signSlip)}$`, isCorrect: false,
          reason: `$${d(signSlip)}$ comes from adding $${term(n * q1, a)}$ and $${term(q2, a)}$ instead of subtracting them, which gives $${kWrong}${a} = ${d(diff)}$ and then $${a} = ${d(signSlip)}$` },
        { text: `$${d(allOfA)}$`, isCorrect: false,
          reason: `$${d(allOfA)}$ is $${q1}(${d(aCents)})$, the cost of the ${qty(q1, A)} that the first customer bought, not the cost of 1 ${A.one}` }
      ];

      // STEP 4: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 5: Stem and explanation.
      const buy1 = askIdx === 0 ? `${qty(q1, A)} and ${qty(1, U)}` : `${qty(1, U)} and ${qty(q1, A)}`;
      const buy2 = askIdx === 0 ? `${qty(q2, A)} and ${qty(n, U)}` : `${qty(n, U)} and ${qty(q2, A)}`;
      const questionText = `Two customers made purchases at the same ${s.place}, and both paid the same prices for the same items. The first customer paid \\$${d(T1)} for ${buy1}. The second customer paid \\$${d(T2)} for ${buy2}. What is the cost, in dollars, of 1 ${A.one}?`;

      const explanation =
        `Choice ${correctOption.letter} is correct. Let $${L[0]}$ be the cost, in dollars, of 1 ${s.items[0].one} and $${L[1]}$ be the cost, in dollars, of 1 ${s.items[1].one}. ` +
        `The first purchase gives the equation $${eq1}$, and the second purchase gives the equation $${eq2}$. ` +
        `To eliminate $${u}$, multiply both sides of the first equation by $${n}$, which gives $${eq1n}$. ` +
        `Subtracting the second equation from this equation gives $${term(n * q1, a)} - ${term(q2, a)} = ${d(nT1)} - ${d(T2)}$, or $${k}${a} = ${d(diff)}$. ` +
        `Dividing both sides by $${k}$ gives $${a} = ${d(aCents)}$. ` +
        `As a check, the first equation then gives $${u} = ${d(T1)} - ${q1}(${d(aCents)}) = ${d(uCents)}$, and $${check2} = ${d(T2)}$, which matches the second purchase. ` +
        `So 1 ${A.one} costs \\$${d(aCents)}. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      // STEP 6: Return question data.
      return {
        questionText: questionText,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_795: no valid draw');
  }
};

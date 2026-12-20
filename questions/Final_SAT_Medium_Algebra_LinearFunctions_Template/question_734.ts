import { getRandomInt, getRandomElement, round, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 734
 *
 * Use a linear model y = m x + b (m to 2 dp, b to 1 dp) for the number of larvae,
 * y, in an ant colony with x worker ants. Either substitute a given x and find
 * the closest whole number of larvae, or start from a given number of larvae and
 * find the closest whole number of worker ants.
 *
 * Every value is computed in hundredths (integers) so the arithmetic shown is
 * exact; draws where any choice's raw value ends in exactly .5 (a tie for
 * "closest") or where two choices round to the same number are redrawn.
 */
export const generator_734 = {
  metadata: {
    id: "734",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: the wrong choices were the answer plus 20, 40 and 150 with made up reasons
  // ("a place-value error", "the wrong slope value") that named no values, numbers in the
  // explanation sat outside math, the domain read "x >= a and x <= b", and every draw asked for
  // the larvae from a given number of ants. Now each wrong choice is a real slip (leaving out the
  // intercept, switching slope and intercept, solving the wrong way, adding instead of
  // subtracting) with a reason naming its value, it asks for the larvae or the worker ants, the
  // domain reads "a <= x <= b", and ties for "closest" are redrawn.
  generate: (): QuestionData => {
    // Trim trailing zeros: 0.80 -> "0.8", 52.00 -> "52".
    const fmt = (v: number): string => v.toFixed(2).replace(/\.?0+$/, '');
    // Show "= v" when v has at most 2 decimals, otherwise "\approx v" to 2 decimals.
    const show = (v: number): string =>
      Math.abs(v * 100 - Math.round(v * 100)) < 1e-9 ? `= ${fmt(v)}` : `\\approx ${v.toFixed(2)}`;
    // "is" when the raw value is already a whole number, otherwise "is closest to".
    const near = (v: number): string => (Math.abs(v - Math.round(v)) < 1e-9 ? 'is' : 'is closest to');
    const isTie = (v: number) => Math.abs(v - Math.floor(v) - 0.5) < 1e-9;

    for (let attempt = 0; attempt < 500; attempt++) {
      const mC = getRandomInt(50, 90);                   // slope in hundredths
      const bT = getRandomInt(10, 40);                   // intercept in tenths
      const m = mC / 100;
      const b = bT / 10;
      const lo = getRandomInt(20, 40);
      const hi = getRandomInt(100, 150);
      const x0 = getRandomInt(40, 80);                   // number of worker ants (in the domain)
      const askLarvae = getRandomElement([true, false]);

      let stemAsk: string;
      let steps: string;
      let raw: { v: number; reason: string }[];          // raw[0] is the correct value

      if (askLarvae) {
        const x = x0;
        const mx = (mC * x) / 100;                       // exact to 2 dp
        const y = (mC * x + bT * 10) / 100;              // exact to 2 dp
        const swapped = (bT * 10 * x + mC) / 100;        // b x + m
        const inverse = (x - b) / m;                     // solved for x with x as y
        const ans = Math.round(y);
        stemAsk = `If a colony has ${x} worker ants, which of the following is closest to the predicted number of larvae in the colony?`;
        steps = `Substituting $${x}$ for $x$ in the equation gives $y = ${fmt(m)}(${x}) + ${fmt(b)} = ${fmt(mx)} + ${fmt(b)} = ${fmt(y)}$. The whole number closest to $${fmt(y)}$ is $${ans}$, so the predicted number of larvae is closest to $${ans}$.`;
        raw = [
          { v: y, reason: '' },
          { v: mx, reason: `$${Math.round(mx)}$ ${near(mx)} $${fmt(m)}(${x}) ${show(mx)}$, which leaves out adding the $y$-intercept, $${fmt(b)}$` },
          { v: swapped, reason: `$${Math.round(swapped)}$ ${near(swapped)} $${fmt(b)}(${x}) + ${fmt(m)} ${show(swapped)}$, which switches the slope and the $y$-intercept` },
          { v: inverse, reason: `$${Math.round(inverse)}$ ${near(inverse)} $\\frac{${x} - ${fmt(b)}}{${fmt(m)}} ${show(inverse)}$, which treats $${x}$ as the number of larvae, $y$, and solves for the number of worker ants instead` }
        ];
      } else {
        const N = Math.round((mC * x0 + bT * 10) / 100);   // given number of larvae
        const x = (N - b) / m;                              // correct number of ants
        const noSub = N / m;                                // forgot to subtract b
        const subst = (mC * N + bT * 10) / 100;             // put N in for x
        const addB = (N + b) / m;                           // added b instead of subtracting
        const ans = Math.round(x);
        stemAsk = `Based on the equation, which of the following is closest to the number of worker ants in a colony that is predicted to have ${N} larvae?`;
        steps = `Substituting $${N}$ for $y$ in the equation gives $${N} = ${fmt(m)}x + ${fmt(b)}$. Subtracting $${fmt(b)}$ from both sides gives $${fmt(N - b)} = ${fmt(m)}x$, and dividing both sides by $${fmt(m)}$ gives $x = \\frac{${fmt(N - b)}}{${fmt(m)}} ${show(x)}$. The whole number closest to this value is $${ans}$, so the number of worker ants is closest to $${ans}$.`;
        raw = [
          { v: x, reason: '' },
          { v: noSub, reason: `$${Math.round(noSub)}$ ${near(noSub)} $\\frac{${N}}{${fmt(m)}} ${show(noSub)}$, which divides by the slope without first subtracting the $y$-intercept, $${fmt(b)}$` },
          { v: subst, reason: `$${Math.round(subst)}$ ${near(subst)} $${fmt(m)}(${N}) + ${fmt(b)} ${show(subst)}$, which substitutes $${N}$ for the number of worker ants, $x$, instead of for the number of larvae, $y$` },
          { v: addB, reason: `$${Math.round(addB)}$ ${near(addB)} $\\frac{${N} + ${fmt(b)}}{${fmt(m)}} ${show(addB)}$, which adds $${fmt(b)}$ to both sides instead of subtracting it` }
        ];
        if (x < lo || x > hi) continue;
      }

      if (raw.some(o => isTie(o.v))) continue;
      const rounded = raw.map(o => Math.round(o.v));
      if (new Set(rounded).size !== 4) continue;

      const optionsData = raw.map((o, i) => ({
        text: `$${rounded[i]}$`,
        isCorrect: i === 0,
        reason: o.reason
      }));
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `A team of biologists collected data on ant colonies. For any colony with $x$ worker ants, the equation $y = ${fmt(m)}x + ${fmt(b)}$, where $${lo} \\le x \\le ${hi}$, gives the predicted number of larvae, $y$, in the colony. ${stemAsk}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_734: no valid draw');
  }
};

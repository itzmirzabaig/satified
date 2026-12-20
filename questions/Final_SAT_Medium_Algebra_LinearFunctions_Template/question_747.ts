import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 747
 *
 * A container drains at a constant rate: w(t) = I - r t. The question asks for
 * either the amount that drains each time unit (r) or the starting amount (I).
 *
 * Wrong choices are real slips: the other constant of the model, w(1) (the
 * amount left after one time unit), and I / r (the time until the container is
 * empty, from solving w(t) = 0). I is built as r * k so I / r is a whole number.
 */
export const generator_747 = {
  metadata: {
    id: "747",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: two wrong choices had made up reasons ("conceptual error", "calculation error")
  // that named no values, one choice was floor(initial / rate) (a rounded value), the
  // explanation said "y = mt + b" with no values in math, the stem began with a bare
  // equation, and every draw used the same context and asked for the rate. Now the context
  // varies, it asks for the rate or the starting amount, each wrong choice is a real slip
  // (w(0), w(1) or the time to empty) whose reason names its value, and choices are typeset.
  generate: (): QuestionData => {
    const contexts = [
      { fn: 'w', what: 'the volume of liquid', unit: 'milliliters', amount: 'volume',
        place: 'a container', thePlace: 'the container', time: 'seconds', timeOne: 'second',
        start: 'it begins draining from a hole at the bottom', began: 'it began draining',
        leaves: 'drains from the container', leavesMany: 'drain from the container',
        t0: 'The container begins draining at $t = 0$.', rate: [2, 8], empty: [30, 60] },
      { fn: 'V', what: 'the amount of water', unit: 'gallons', amount: 'amount of water',
        place: 'a tank', thePlace: 'the tank', time: 'minutes', timeOne: 'minute',
        start: 'a valve at the bottom is opened', began: 'the valve was opened',
        leaves: 'drains from the tank', leavesMany: 'drain from the tank',
        t0: 'The valve is opened at $t = 0$.', rate: [3, 12], empty: [15, 40] },
      { fn: 'F', what: 'the amount of fuel', unit: 'liters', amount: 'amount of fuel',
        place: "a generator's fuel tank", thePlace: 'the fuel tank', time: 'hours', timeOne: 'hour',
        start: 'the generator is turned on', began: 'the generator was turned on',
        leaves: 'the generator uses', leavesMany: 'are used by the generator',
        t0: 'The generator is turned on at $t = 0$.', rate: [2, 5], empty: [8, 16] }
    ];

    for (let attempt = 0; attempt < 500; attempt++) {
      const c = getRandomElement(contexts);
      const r = getRandomInt(c.rate[0], c.rate[1]);      // amount drained each time unit
      const k = getRandomInt(c.empty[0], c.empty[1]);    // time units until empty
      const I = r * k;                                    // starting amount
      const after1 = I - r;                               // w(1)
      const askRate = getRandomElement([true, false]);
      if (new Set([r, k, I, after1]).size < 4) continue;

      const f = c.fn;
      const model = `$${f}(t) = ${I} - ${r}t$`;
      const perUnit = `the ${c.amount} that ${c.leaves} each ${c.timeOne}`;
      const atStart = `the ${c.amount} in ${c.thePlace} when ${c.began}`;
      const notAsked = askRate ? perUnit : atStart;

      const optionsData = [
        { value: r, isCorrect: askRate,
          reason: `$${r}$ is ${perUnit}, given by the coefficient of $t$, not ${atStart}` },
        { value: I, isCorrect: !askRate,
          reason: `$${I}$ is $${f}(0)$, ${atStart}, not ${perUnit}` },
        { value: after1, isCorrect: false,
          reason: `$${after1}$ is $${f}(1)$, the ${c.amount} left in ${c.thePlace} after $1$ ${c.timeOne}, not ${notAsked}` },
        { value: k, isCorrect: false,
          reason: `$${k}$ is the number of ${c.time} until ${c.thePlace} is empty, found by solving $${I} - ${r}t = 0$, not ${notAsked}` }
      ].map(o => ({ ...o, text: `$${o.value}$`, reason: o.isCorrect ? '' : o.reason }));

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const ask = askRate
        ? `According to the model, what is the predicted ${c.amount}, in ${c.unit}, that ${c.leaves} each ${c.timeOne}?`
        : `According to the model, what was the ${c.amount}, in ${c.unit}, in ${c.thePlace} when ${c.began}?`;
      const solution = askRate
        ? `The function ${model} is linear, and the coefficient of $t$, $-${r}$, is the rate of change of the ${c.amount} per ${c.timeOne}. Since the rate is negative, the ${c.amount} decreases by $${r}$ ${c.unit} each ${c.timeOne}. Therefore, the model predicts that $${r}$ ${c.unit} ${c.leavesMany} each ${c.timeOne}.`
        : `${c.t0} Substituting $0$ for $t$ gives $${f}(0) = ${I} - ${r}(0) = ${I}$. Therefore, there were $${I}$ ${c.unit} in ${c.thePlace} when ${c.began}.`;

      return {
        questionText: `The function ${model} models ${c.what}, in ${c.unit}, in ${c.place} $t$ ${c.time} after ${c.start}. ${ask}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_747: no valid draw');
  }
};

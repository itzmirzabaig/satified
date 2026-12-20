import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 754
 *
 * A table gives the average time t, in minutes, it takes a person to cover d kilometers.
 * Which equation could represent the linear relationship? Answer: t = r d (r minutes per km).
 *
 * Wrong choices are real slips:
 * - t = (1/r) d: divided the change in d by the change in t (kilometers per minute)
 * - t = (change in t) d: forgot to divide the change in t by the change in d
 * - t = r d + t1: took the first time in the table as the time at a distance of 0
 */
export const generator_754 = {
  metadata: {
    id: "754",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: two wrong choices were 1 over the rate plus 5 and 1 over half the rate (no real
  // slips), reasons were vague and named no values, choices and numbers were not typeset, the
  // explanation said "slope =" outside math and printed the distance change as 0.40, and it was
  // always Carly at a very slow 20 to 30 minutes per kilometer. Now the person and activity
  // vary with realistic paces (jog 5, walk 10 or 15, steep uphill hike 20 or 25 minutes per
  // kilometer), the table and choices are typeset, each wrong choice is a real slip whose
  // reason names its value, and the explanation shows each step.
  generate: (): QuestionData => {
    const activities = [
      { verb: 'jogging', rates: [5] },
      { verb: 'walking', rates: [10, 15] },
      { verb: 'hiking up a steep trail', rates: [20, 25] }
    ];
    const names = ['Carly', 'Marcus', 'Priya', 'Diego', 'Lena', 'Omar'];

    for (let attempt = 0; attempt < 500; attempt++) {
      const act = getRandomElement(activities);
      const rate = getRandomElement(act.rates);
      const name = getRandomElement(names);

      // Work in tenths of a kilometer so every value is exact. Distances are even numbers of
      // tenths and the rate is a multiple of 5, so every time is a whole number of minutes.
      const d1T = getRandomElement([2, 4, 6, 8]);
      const d2T = d1T + getRandomElement([2, 4, 6]);
      const d3T = d2T + getRandomElement([2, 4, 6]);
      const ds = [d1T, d2T, d3T].map(v => v / 10);
      const ts = [d1T, d2T, d3T].map(v => (rate * v) / 10);
      const dd = (d2T - d1T) / 10;      // change in distance, first two rows
      const dt = ts[1] - ts[0];         // change in time, first two rows
      // dt === 1 would print the choice as "1d"
      if (dt === rate || dt === 1 || ts[0] === 0) continue;

      const optionsData = [
        { text: `$t = ${rate}d$`, isCorrect: true, reason: '' },
        { text: `$t = \\frac{1}{${rate}}d$`, isCorrect: false,
          reason: `its slope, $\\frac{1}{${rate}}$, is the change in $d$ divided by the change in $t$, which is the number of kilometers per minute; the slope of $t$ in terms of $d$ is the change in $t$ divided by the change in $d$, which is $${rate}$` },
        { text: `$t = ${dt}d$`, isCorrect: false,
          reason: `its slope, $${dt}$, is only the change in $t$ between the first two rows; dividing it by the change in $d$, $${dd}$, gives the slope $${rate}$` },
        { text: `$t = ${rate}d + ${ts[0]}$`, isCorrect: false,
          reason: `it adds $${ts[0]}$, the time in the first row, as if it were the time for a distance of $0$; substituting the first row into $t = ${rate}d + b$ gives $${ts[0]} = ${rate}(${ds[0]}) + b$, so $b = 0$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
      const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">Distance, $d$ (kilometers)</th><th style="${cell}">Average time, $t$ (minutes)</th></tr></thead><tbody>` +
        ds.map((d, i) => `<tr><td style="${cell}">$${d}$</td><td style="${cell}">$${ts[i]}$</td></tr>`).join('') +
        `</tbody></table>`;

      const solution = `From the first row to the second row, $d$ increases by $${ds[1]} - ${ds[0]} = ${dd}$ and $t$ increases by $${ts[1]} - ${ts[0]} = ${dt}$, so the slope is $\\frac{${dt}}{${dd}} = ${rate}$. Checking the third row, $${rate}(${ds[2]}) = ${ts[2]}$, so the rate is the same throughout the table. Writing $t = ${rate}d + b$ and substituting the first row gives $${ts[0]} = ${rate}(${ds[0]}) + b$, or $${ts[0]} = ${ts[0]} + b$, so $b = 0$. Therefore, $t = ${rate}d$.`;

      return {
        questionText: `The table gives the average time $t$, in minutes, it takes ${name} to cover a distance of $d$ kilometers while ${act.verb}. Which equation could represent this linear relationship? ${tableCode}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_754: no valid draw');
  }
};

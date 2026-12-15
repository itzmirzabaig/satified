import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1467
 *
 * ANALYSIS:
 * - Context: Percent increase over three consecutive years (2012 -> 2014).
 * - Logic:
 *   Let r = percent increase from 2013 to 2014.
 *   The percent increase from 2012 to 2013 is double that: 2r.
 *   The table shows 2013 and 2014; the student works backwards to find 2012.
 *   Numbers are constructed so every intermediate value is an exact integer
 *   and every stated percentage is exact.
 *
 * Fixed: the stem said "The table above"; table values, choices and explanation printed
 * numbers of 1,000 or more without commas and a minus sign in plain text; one distractor was
 * Math.round of a non-integer and the fallback padding added y2012 +/- 10 (not a student
 * slip); the explanation was a numbered list ending in a generic sentence instead of a reason
 * for each wrong choice. Now everything is built with integer arithmetic so every choice is an
 * exact whole number, and each wrong choice names its slip.
 */
export const generator_1467 = {
  metadata: {
    id: "1467",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // r = percent increase 2013 -> 2014; 2r = percent increase 2012 -> 2013.
    // y2012 = 100k, y2013 = k(100 + 2r), y2014 = y2013(100 + r)/100.
    let r = 10, r2 = 20, k = 50;
    let y2012 = 0, y2013 = 0, y2014 = 0, inc = 0;
    let dConst = 0, dSubtract = 0, dFrom2014 = 0;
    const draw = () => {
      r = getRandomElement([5, 10, 15, 20, 25]);
      r2 = 2 * r;
      k = getRandomInt(30, 80);
      y2012 = 100 * k;
      y2013 = k * (100 + r2);
      y2014 = (y2013 * (100 + r)) / 100;
      inc = y2014 - y2013;
      dConst = y2013 - inc;                       // took off the same number of subscriptions as were added 2013 -> 2014
      dSubtract = (y2013 * (100 - r2)) / 100;     // took 2r% of the 2013 value off the 2013 value
      dFrom2014 = (y2014 * 100) / (100 + r2);     // undid the 2r% increase starting from the 2014 value
    };
    let guard = 0;
    do {
      draw();
    } while (
      (![y2014, dConst, dSubtract, dFrom2014].every(Number.isInteger) ||
        new Set([y2012, dConst, dSubtract, dFrom2014]).size < 4) &&
      guard++ < 200
    );

    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');
    const mult = (100 + r2) / 100;

    // HTML table (2012 value hidden as the unknown)
    const tableCode = `
      <div style="width: 100%; max-width: 300px; margin: 0 auto; font-family: sans-serif; border: 1px solid currentColor; border-radius: 4px; overflow: hidden;">
        <table style="width: 100%; border-collapse: collapse; text-align: center;">
          <thead style="background-color: rgba(0,0,0,0.05);">
            <tr>
              <th style="padding: 10px; border-bottom: 1px solid currentColor; border-right: 1px solid currentColor;">Year</th>
              <th style="padding: 10px; border-bottom: 1px solid currentColor;">Subscriptions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid currentColor; border-right: 1px solid currentColor;">2012</td>
              <td style="padding: 8px; border-bottom: 1px solid currentColor;">?</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-bottom: 1px solid currentColor; border-right: 1px solid currentColor;">2013</td>
              <td style="padding: 8px; border-bottom: 1px solid currentColor;">${fmt(y2013)}</td>
            </tr>
            <tr>
              <td style="padding: 8px; border-right: 1px solid currentColor;">2014</td>
              <td style="padding: 8px;">${fmt(y2014)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    const optionsData = [
      { value: y2012, isCorrect: true, reason: '' },
      { value: dConst, isCorrect: false, reason: `${fmt(dConst)} is the 2013 value minus ${fmt(inc)}, the number of subscriptions added from 2013 to 2014, which assumes the same number was added from 2012 to 2013; the question says the percent increase doubled, not that the amount added stayed the same` },
      { value: dSubtract, isCorrect: false, reason: `${fmt(dSubtract)} is ${r2}% of ${fmt(y2013)} subtracted from ${fmt(y2013)}; the ${r2}% increase was a percent of the 2012 value, so the 2013 value must be divided by ${mult}, not reduced by ${r2}% of itself` },
      { value: dFrom2014, isCorrect: false, reason: `${fmt(dFrom2014)} is the 2014 value divided by ${mult}; the ${r2}% increase took 2012 to 2013, so it must be undone starting from the 2013 value` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: fmt(opt.value),
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The table shows the number of subscriptions to a service for the years 2012 through 2014. The percent increase in the number of subscriptions from 2012 to 2013 was double the percent increase from 2013 to 2014. How many subscriptions were there in 2012?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. From 2013 to 2014 the number of subscriptions rose by $${fm(y2014)} - ${fm(y2013)} = ${fm(inc)}$, so the percent increase was $\\frac{${fm(inc)}}{${fm(y2013)}} = ${r / 100}$, or ${r}%. The percent increase from 2012 to 2013 was double this, or ${r2}%. If $x$ is the number of subscriptions in 2012, then $x\\left(1 + \\frac{${r2}}{100}\\right) = ${fm(y2013)}$, so $${mult}x = ${fm(y2013)}$ and $x = \\frac{${fm(y2013)}}{${mult}} = ${fm(y2012)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

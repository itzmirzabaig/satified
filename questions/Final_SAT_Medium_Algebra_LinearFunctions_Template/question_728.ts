import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 728
 *
 * Linear model from a two-point table (population over time).
 * Intent: given population at two years, model P as a function of t = years
 * after the start year. P(t) = startPop + m * t, m = (endPop - startPop)/years.
 *
 * Construction picks the yearly change m first, then derives the later
 * population, so the slope is always a whole number.
 */
export const generator_728 = {
  metadata: {
    id: "728",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: the stem said "The table above" and held the table, the explanation was a markdown
  // list (**bold**, numbered steps, line breaks) with no reasons for the wrong choices, a year
  // subtraction sat outside math, and the population was always about 800 and always falling.
  // Now the table is the figure and the stem says "The table shows", the explanation is plain
  // sentences with a reason naming each wrong choice's value and slip, the population can rise
  // or fall, and populations of 1,000 or more show commas (toLocaleString in the table, {,} in
  // math).
  generate: (): QuestionData => {
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const startYear = getRandomInt(1995, 2010);
    const years = getRandomInt(4, 12);
    const endYear = startYear + years;
    const rate = getRandomInt(6, 90);                  // people per year
    const dir = getRandomElement([1, -1]);             // 1 = growing, -1 = shrinking
    const m = dir * rate;
    const total = m * years;                           // total change over the period
    const startPop = getRandomInt(2000, 9800);
    const endPop = startPop + total;                   // at least 2000 - 1080 = 920

    const model = (a: number, slope: number) =>
      `$P(t) = ${fm(a)} ${slope < 0 ? '-' : '+'} ${fm(Math.abs(slope))}t$`;

    // Each wrong choice is a real slip. All four differ: years >= 4 so total != m, and
    // endPop != startPop since total != 0.
    const went = dir > 0 ? 'increased' : 'decreased';
    const optionsData = [
      { text: model(startPop, m), isCorrect: true, reason: '' },
      { text: model(startPop, -m), isCorrect: false,
        reason: `its coefficient of $t$, $${fm(-m)}$, has the wrong sign; the population ${went} from $${fm(startPop)}$ to $${fm(endPop)}$, so it must ${dir > 0 ? 'go up' : 'go down'} by $${fm(rate)}$ each year` },
      { text: model(startPop, total), isCorrect: false,
        reason: `its coefficient of $t$, $${fm(total)}$, is the total change in population over all $${years}$ years, not the change per year` },
      { text: model(endPop, m), isCorrect: false,
        reason: `it uses $${fm(endPop)}$, the population in ${endYear}, as the starting value, but the starting value is the population when $t = 0$, which is the population in ${startYear}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const tableHTML = `<table style="border-collapse: collapse; margin: 0 auto; border: 1px solid currentColor; min-width:200px; background: transparent;">` +
      `<thead><tr><th style="${cell}">Year</th><th style="${cell}">Population</th></tr></thead>` +
      `<tbody>` +
      `<tr><td style="${cell}">${startYear}</td><td style="${cell}">${startPop.toLocaleString('en-US')}</td></tr>` +
      `<tr><td style="${cell}">${endYear}</td><td style="${cell}">${endPop.toLocaleString('en-US')}</td></tr>` +
      `</tbody></table>`;

    return {
      questionText: `The table shows the population of a town in ${startYear} and in ${endYear}. The population changed at a constant rate during this period. Which function $P$ models the population of the town $t$ years after ${startYear}?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $t$ is the number of years after ${startYear}, the year ${startYear} corresponds to $t = 0$ and the year ${endYear} corresponds to $t = ${endYear} - ${startYear} = ${years}$. Because the population changes at a constant rate, it can be modeled by $P(t) = P(0) + mt$, where $P(0)$ is the population in ${startYear} and $m$ is the change in population per year. The table gives $P(0) = ${fm(startPop)}$, and the rate of change is $m = \\frac{${fm(endPop)} - ${fm(startPop)}}{${years}} = \\frac{${fm(total)}}{${years}} = ${fm(m)}$. Therefore, the population is modeled by ${model(startPop, m)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

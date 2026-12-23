import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1012
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Percentage: 0.49%]
 * - Difficulty factors: [Understanding exponential growth vs linear growth]
 * - Distractor patterns: [Decreasing exponential, Decreasing linear, Increasing exponential (correct), Increasing linear]
 * - Constraints: [Fixed percentage growth = exponential, increase = positive]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [null - conceptual question]
 *
 * Review fix: before, the percent printed with a trailing zero (0.40%, 0.80%), the situation was
 * always an investment that increases so the answer was always "Increasing exponential", and the
 * wrong choice reasons did not name the choice or the slip. Now the situation and its direction
 * (increase or decrease) vary, the percent is written without trailing zeros, and each reason
 * names the model and why it does not fit.
 */

export const generator_1012 = {
  metadata: {
    id: "1012",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Each situation has a believable percent range (a used car loses far more than 1% a year).
    // Percents are written without trailing zeros (0.5, not 0.50).
    const pct = (lo: number, hi: number, stepHundredths: number) =>
      String(getRandomInt(Math.round(lo * 100 / stepHundredths), Math.round(hi * 100 / stepHundredths)) * stepHundredths / 100);
    const scenarios = [
      { up: true, p: pct(2, 9, 50), lead: 'Each year, the value of an investment increases by', tail: 'of its value the previous year.', thing: 'the value of the investment' },
      { up: true, p: pct(0.25, 3, 25), lead: 'Each year, the population of a town increases by', tail: 'of its population the previous year.', thing: 'the population of the town' },
      { up: true, p: pct(0.25, 1, 25), lead: 'Each month, the balance of a savings account increases by', tail: 'of its balance the previous month.', thing: 'the balance of the account' },
      { up: false, p: pct(10, 20, 100), lead: 'Each year, the value of a used car decreases by', tail: 'of its value the previous year.', thing: 'the value of the car' },
      { up: false, p: pct(0.25, 3, 25), lead: 'Each year, the population of a village decreases by', tail: 'of its population the previous year.', thing: 'the population of the village' },
      { up: false, p: pct(2, 12, 100), lead: 'Each year, the number of fish in a lake decreases by', tail: 'of the number the previous year.', thing: 'the number of fish in the lake' }
    ].map(x => ({ ...x, text: `${x.lead} ${x.p}% ${x.tail}` }));
    const s = getRandomElement(scenarios);
    const percent = s.p;
    const dir = s.up ? 'increasing' : 'decreasing';
    const otherDir = s.up ? 'decreasing' : 'increasing';
    const verb = s.up ? 'increases' : 'decreases';
    // Decimal with no trailing zeros and no floating point noise.
    const dec = (v: number) => v.toFixed(4).replace(/0+$/, '').replace(/\.$/, '');

    const reasonFor = (up: boolean, exp: boolean): string => {
      const name = `${up ? 'increasing' : 'decreasing'} ${exp ? 'exponential' : 'linear'}`;
      const wrongDir = up !== s.up;
      const wrongKind = !exp;
      if (wrongDir && wrongKind) {
        return `${name} describes a quantity that is ${otherDir} by the same fixed amount each period, but ${s.thing} is ${dir} and changes by a percent of its previous value`;
      }
      if (wrongDir) {
        return `${name} correctly uses an exponential model for a percent change, but ${s.thing} ${verb}, so the function must be ${dir}, not ${otherDir}`;
      }
      return `${name} describes a quantity that changes by the same fixed amount each period, but here the change is ${percent}% of the previous value, so the amount of change itself changes each period`;
    };

    const optionsData = [
      { up: false, exp: true },
      { up: false, exp: false },
      { up: true, exp: true },
      { up: true, exp: false }
    ].map(o => {
      const isCorrect = o.up === s.up && o.exp;
      return {
        text: `${o.up ? 'Increasing' : 'Decreasing'} ${o.exp ? 'exponential' : 'linear'}`,
        isCorrect,
        reason: isCorrect ? '' : reasonFor(o.up, o.exp)
      };
    });

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `${s.text} Which of the following types of functions best models how ${s.thing} changes over time?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. When a quantity changes by the same percent of its current value in each period, it is multiplied by the same factor each period, which is an exponential function. Here ${s.thing} is multiplied by $1 ${s.up ? '+' : '-'} ${dec(Number(percent) / 100)} = ${dec(s.up ? 1 + Number(percent) / 100 : 1 - Number(percent) / 100)}$ each period. Since ${s.thing} ${verb}, the function is ${dir}, so the best model is ${dir} exponential. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

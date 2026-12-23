import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1000
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Conceptual - no numbers]
 * - Difficulty factors: [Understanding linear vs exponential models, interpreting constant rate]
 * - Distractor patterns: [A (positive slope - wrong direction), C (exponential growth), D (exponential decay)]
 * - Constraints: [Constant rate = linear, decreasing quantity = negative slope]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [null - conceptual question]
 */

// What was wrong before: every draw was the same shirt inspector stem with the same
// answer (linear, negative slope), and the wrong choice reasons were vague ("may result
// from incorrectly reasoning about the slope"). Now the situation is drawn from ten
// contexts covering all four model types (constant amount up or down, constant percent
// up or down), and each wrong choice names exactly what it gets wrong.

type Kind = 'linear' | 'exponential';
type Dir = 'increasing' | 'decreasing';

interface Scenario {
  kind: Kind;
  dir: Dir;
  stem: string;      // full situation, ending before the question sentence
  quantity: string;  // noun phrase, e.g. "the number of shirts remaining to be checked"
  period: string;    // time unit, e.g. "hour"
  change: string;    // how it changes each period, for the explanation
}

export const generator_1000 = {
  metadata: {
    id: "1000",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // r percent as a decimal, and the growth or decay factor, with no trailing zeros
    // (0.1 and 0.9, not 0.10 and 0.90). r is a whole number, so these are exact.
    const dec = (r: number): string => String(r / 100);
    const factorText = (r: number, dir: Dir): string =>
      String((dir === 'increasing' ? 100 + r : 100 - r) / 100);
    const factorStep = (r: number, dir: Dir): string =>
      `1 ${dir === 'increasing' ? '+' : '-'} ${dec(r)} = ${factorText(r, dir)}`;

    const builders: (() => Scenario)[] = [
      () => ({
        kind: 'linear', dir: 'decreasing',
        stem: 'An inspector begins a day of work with a large sample of shirts that need to be checked for defects. The inspector works at a constant rate throughout the morning.',
        quantity: 'the number of shirts remaining to be checked',
        period: 'hour',
        change: 'the inspector checks the same number of shirts every hour, so the number remaining goes down by the same amount each hour'
      }),
      () => {
        const g = getRandomInt(8, 25);
        return {
          kind: 'linear', dir: 'decreasing',
          stem: `A full water tank is drained at a constant rate of $${g}$ gallons per minute.`,
          quantity: 'the amount of water remaining in the tank',
          period: 'minute',
          change: `the amount of water goes down by $${g}$ gallons every minute`
        };
      },
      () => {
        const c = getRandomInt(1, 3);
        return {
          kind: 'linear', dir: 'decreasing',
          stem: `A candle burns so that its height decreases by $${c}$ ${c === 1 ? 'centimeter' : 'centimeters'} each hour.`,
          quantity: 'the height of the candle',
          period: 'hour',
          change: `the height goes down by $${c}$ ${c === 1 ? 'centimeter' : 'centimeters'} every hour`
        };
      },
      () => {
        const p = getRandomInt(20, 45);
        return {
          kind: 'linear', dir: 'increasing',
          stem: `A printer starts a large print job and prints pages at a constant rate of $${p}$ pages per minute.`,
          quantity: 'the total number of pages printed',
          period: 'minute',
          change: `the total goes up by $${p}$ pages every minute`
        };
      },
      () => {
        const g = getRandomInt(6, 15);
        return {
          kind: 'linear', dir: 'increasing',
          stem: `An empty pool is being filled by a hose that adds $${g}$ gallons of water each minute.`,
          quantity: 'the amount of water in the pool',
          period: 'minute',
          change: `the amount of water goes up by $${g}$ gallons every minute`
        };
      },
      () => {
        const w = getRandomInt(14, 24);
        return {
          kind: 'linear', dir: 'increasing',
          stem: `A worker is paid \\$${w} for each hour worked.`,
          quantity: 'the total amount the worker has earned',
          period: 'hour',
          change: `the total amount earned goes up by \\$${w} every hour`
        };
      },
      () => {
        const r = getRandomElement([10, 12, 15, 18, 20]);
        return {
          kind: 'exponential', dir: 'decreasing',
          stem: `The value of a new car decreases by $${r}\\%$ each year.`,
          quantity: 'the value of the car',
          period: 'year',
          change: `each year the value is multiplied by $${factorStep(r, 'decreasing')}$`
        };
      },
      () => {
        const r = getRandomElement([10, 12, 15, 20, 25]);
        return {
          kind: 'exponential', dir: 'decreasing',
          stem: `After a patient takes a dose of a medication, the amount of the medication in the patient's body decreases by $${r}\\%$ each hour.`,
          quantity: "the amount of the medication in the patient's body",
          period: 'hour',
          change: `each hour the amount is multiplied by $${factorStep(r, 'decreasing')}$`
        };
      },
      () => {
        const r = getRandomInt(2, 6);
        return {
          kind: 'exponential', dir: 'increasing',
          stem: `Money is deposited in a savings account that earns $${r}\\%$ interest compounded annually, and no other deposits or withdrawals are made.`,
          quantity: 'the balance of the account',
          period: 'year',
          change: `each year the balance is multiplied by $${factorStep(r, 'increasing')}$`
        };
      },
      () => {
        const r = getRandomElement([20, 25, 30, 40, 50]);
        return {
          kind: 'exponential', dir: 'increasing',
          stem: `A population of bacteria in a lab increases by $${r}\\%$ every hour.`,
          quantity: 'the number of bacteria',
          period: 'hour',
          change: `each hour the number is multiplied by $${factorStep(r, 'increasing')}$`
        };
      }
    ];

    const s = getRandomElement(builders)();
    const goes = s.dir === 'increasing' ? 'increases' : 'decreases';

    const choices: { kind: Kind; dir: Dir; text: string }[] = [
      { kind: 'linear', dir: 'increasing', text: 'A linear model with a positive slope' },
      { kind: 'linear', dir: 'decreasing', text: 'A linear model with a negative slope' },
      { kind: 'exponential', dir: 'increasing', text: 'An exponential growth model' },
      { kind: 'exponential', dir: 'decreasing', text: 'An exponential decay model' }
    ];

    // Each wrong choice: what that model describes, against what the quantity does.
    // This names the slip (wrong direction, amount versus percent, or both).
    const reasonFor = (c: { kind: Kind; dir: Dir; text: string }): string => {
      const label = c.text.charAt(0).toLowerCase() + c.text.slice(1);
      const cGoes = c.dir === 'increasing' ? 'increases' : 'decreases';
      const cHow = c.kind === 'linear' ? 'amount' : 'percent';
      const sHow = s.kind === 'linear' ? 'amount' : 'percent';
      return `${label} describes a quantity that ${cGoes} by the same ${cHow} each ${s.period}, but ${s.quantity} ${goes} by the same ${sHow} each ${s.period}`;
    };

    const optionsData = choices.map(c => {
      const isCorrect = c.kind === s.kind && c.dir === s.dir;
      return { text: c.text, isCorrect, reason: isCorrect ? '' : reasonFor(c) };
    });

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const solution = s.kind === 'linear'
      ? `In this situation, ${s.change}. A quantity that changes by the same amount in each equal time period is modeled by a linear function. If time is on the horizontal axis and ${s.quantity} is on the vertical axis, the graph is a line, and since ${s.quantity} ${goes} as time increases, the slope is ${s.dir === 'increasing' ? 'positive' : 'negative'}.`
      : `In this situation, ${s.change}. A quantity that is multiplied by the same factor in each equal time period is modeled by an exponential function. Since the factor is ${s.dir === 'increasing' ? 'greater than 1' : 'between 0 and 1'}, ${s.quantity} ${goes} over time, so the model is exponential ${s.dir === 'increasing' ? 'growth' : 'decay'}.`;

    return {
      questionText: `${s.stem} Which of the following types of models best describes ${s.quantity} as a function of time?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

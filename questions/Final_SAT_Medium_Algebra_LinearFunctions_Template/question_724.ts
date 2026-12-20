import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 724
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [g(m) = -0.05m + 12.1, find rate per mile]
 * - Difficulty factors: [Interpreting slope in context with decimals]
 * - Distractor patterns: [B = initial amount, C = mpg calculation, D = total range]
 * - Constraints: [None - straightforward interpretation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_724 = {
  metadata: {
    id: "724",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the wrong choices' reasons named no values, the explanation was
    // one bare sentence, the miles per gallon choice was often a rounded
    // value shown as exact (1/0.03 = 33.3), and it always asked for the
    // gallons used per mile. Now the rate is 0.02, 0.04, 0.05 or 0.08 gallon
    // per mile so every value is exact, the full tank is a whole number of
    // miles of driving, each reason names its value and slip, and it asks for
    // gallons per mile, miles per gallon or miles on a full tank.
    const fmt = (v: number) => String(+v.toFixed(2));
    let r = 0;        // gallons per mile, in hundredths
    let range = 0;    // miles until the tank is empty
    let initial = 0;  // gallons in a full tank
    let mpg = 0;
    do {
      r = getRandomElement([2, 4, 5, 8]);
      // Miles M with r*M/100 between 10 and 15 gallons and r*M a multiple
      // of 10, so the full tank has at most one decimal place.
      const choices: number[] = [];
      for (let M = Math.ceil(1000 / r); M * r <= 1500; M++) if ((M * r) % 10 === 0) choices.push(M);
      range = getRandomElement(choices);
      initial = (r * range) / 100;
      mpg = 100 / r;
    } while (initial === mpg); // guard: a full tank must never equal the miles per gallon choice

    const rate = r / 100;
    const rateT = fmt(rate);
    const initT = fmt(initial);
    const mpgT = fmt(mpg);
    const rangeT = fmt(range);

    const ask = getRandomElement(['rate', 'mpg', 'range'] as const);
    const fn = `$g(m) = -${rateT}m + ${initT}$`;

    const opt = {
      rate: { text: rateT, reason: `$${rateT}$ is the number of gallons used to drive each mile, the absolute value of the slope` },
      initial: { text: initT, reason: `$${initT}$ is the number of gallons in the full tank, the value of $g(0)$` },
      mpg: { text: mpgT, reason: `$${mpgT}$ is $\\frac{1}{${rateT}}$, the number of miles driven on each gallon` },
      range: { text: rangeT, reason: `$${rangeT}$ is $\\frac{${initT}}{${rateT}}$, the number of miles the car can be driven before the tank is empty` }
    };
    if (ask === 'rate') {
      opt.mpg.reason = `$${mpgT}$ is $\\frac{1}{${rateT}}$, the number of miles driven on each gallon, not the gallons used for each mile`;
    } else if (ask === 'mpg') {
      opt.rate.reason = `$${rateT}$ is the number of gallons used for each mile, not the number of miles driven on each gallon`;
    } else {
      opt.initial.reason = `$${initT}$ is the number of gallons in the full tank, the value of $g(0)$, not the value of $m$ when $g(m) = 0$`;
    }

    const question = {
      rate: 'According to the model, how many gallons of gasoline are used to drive each mile?',
      mpg: 'According to the model, how many miles can the car be driven on each gallon of gasoline?',
      range: 'According to the model, how many miles can the car be driven on a full tank before the tank is empty?'
    }[ask];

    const slopeStep = `In ${fn}, the slope $-${rateT}$ is the change in the number of gallons in the tank for each mile driven, so the car uses $${rateT}$ gallon of gasoline to drive each mile.`;
    const solution = {
      rate: slopeStep,
      mpg: `${slopeStep} The number of miles driven on each gallon is the reciprocal of this rate: $\\frac{1}{${rateT}} = ${mpgT}$. So the car can be driven $${mpgT}$ miles on each gallon.`,
      range: `The tank is empty when $g(m) = 0$. Setting $-${rateT}m + ${initT} = 0$ gives $${rateT}m = ${initT}$, so $m = \\frac{${initT}}{${rateT}} = ${rangeT}$. So the car can be driven $${rangeT}$ miles on a full tank.`
    }[ask];

    const optionsData = (Object.keys(opt) as (keyof typeof opt)[]).map(k => ({
      text: opt[k].text,
      isCorrect: k === ask,
      reason: k === ask ? '' : opt[k].reason
    }));

    const shuffledOptions = shuffle(optionsData).map((o, index) => ({
      ...o,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The function $g$ models the number of gallons of gasoline that remain in a car's gas tank after the car is driven $m$ miles, starting with a full tank. The function is defined by ${fn}. ${question}`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

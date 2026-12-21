import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 761
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 212, rate: 1/550 decrease]
 * - Difficulty factors: [Building linear model from description, rate as fraction]
 * - Distractor patterns: [A/B = wrong starting value, C = wrong direction (increasing)]
 * - Constraints: [None - model building]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_761 = {
  metadata: {
    id: "761",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1232): the boiling point of water at sea level was a random 200 to 220 degrees
  // Fahrenheit (it is 212), the choices were not typeset, the reasons named no values, one wrong
  // choice made two slips at once ("starts with the wrong value and has incorrect operations"),
  // and every draw was the same boiling point context in feet. Now the context is the boiling
  // point of water (212°F with feet, or 100°C with meters) or the air temperature as height
  // increases (a varied ground temperature, °F or °C), with real rates of about 1 degree per the
  // given distance. Choices are typeset, and each wrong choice is one real slip (adding instead
  // of subtracting, using the distance as the drop per unit, or switching the two numbers) whose
  // reason names its value.
  generate: (): QuestionData => {
    const ctx = getRandomElement(['boilF', 'boilC', 'airF', 'airC']);
    let V: string, h: string, start: number, d: number, u: string, dist: string, distOne: string;
    let qty: string, base: string, stem: string;
    if (ctx === 'boilF') {
      // About 1°F lower for every 500 to 550 feet above sea level.
      V = 'B'; h = 'x'; start = 212; d = getRandomElement([500, 510, 520, 530, 540, 550]);
      u = '°F'; dist = 'feet'; distOne = 'foot'; qty = 'boiling point'; base = 'sea level';
      stem = `The boiling point of water at sea level is ${start} degrees Fahrenheit (°F). For every ${d} feet above sea level, the boiling point of water is lowered by about 1°F. Which of the following equations can be used to find the boiling point $B$ of water, in °F, $x$ feet above sea level?`;
    } else if (ctx === 'boilC') {
      // About 1°C lower for every 280 to 320 meters above sea level.
      V = 'B'; h = 'x'; start = 100; d = getRandomElement([280, 290, 300, 310, 320]);
      u = '°C'; dist = 'meters'; distOne = 'meter'; qty = 'boiling point'; base = 'sea level';
      stem = `The boiling point of water at sea level is ${start} degrees Celsius (°C). For every ${d} meters above sea level, the boiling point of water is lowered by about 1°C. Which of the following equations can be used to find the boiling point $B$ of water, in °C, $x$ meters above sea level?`;
    } else if (ctx === 'airF') {
      // Typical lapse rate: about 1°F for every 250 to 300 feet of height.
      V = 'T'; h = 'h'; start = getRandomInt(50, 85); d = getRandomElement([250, 260, 270, 280, 290, 300]);
      u = '°F'; dist = 'feet'; distOne = 'foot'; qty = 'air temperature'; base = 'ground level';
      stem = `On a certain day, the air temperature at ground level in a town is ${start}°F. On that day, for every ${d} feet above the ground, the air temperature is lower by about 1°F. Which of the following equations can be used to estimate the air temperature $T$, in °F, at a height of $h$ feet above the ground?`;
    } else {
      // Typical lapse rate: about 1°C for every 140 to 170 meters of height.
      V = 'T'; h = 'h'; start = getRandomInt(10, 30); d = getRandomElement([140, 150, 160, 170]);
      u = '°C'; dist = 'meters'; distOne = 'meter'; qty = 'air temperature'; base = 'ground level';
      stem = `On a certain day, the air temperature at ground level in a town is ${start}°C. On that day, for every ${d} meters above the ground, the air temperature is lower by about 1°C. Which of the following equations can be used to estimate the air temperature $T$, in °C, at a height of $h$ meters above the ground?`;
    }

    // The start value is always less than d, so the four equations are always distinct.
    const correctEq = `${V} = ${start} - \\frac{${h}}{${d}}`;
    const plusEq = `${V} = ${start} + \\frac{${h}}{${d}}`;
    const timesEq = `${V} = ${start} - ${d}${h}`;
    const swapEq = `${V} = ${d} - \\frac{${h}}{${start}}`;

    const optionsData = [
      { eq: correctEq, isCorrect: true, reason: '' },
      { eq: plusEq, isCorrect: false,
        reason: `$${plusEq}$ raises the ${qty} by $1$${u} for every $${d}$ ${dist}, but the ${qty} is lowered as the height increases` },
      { eq: timesEq, isCorrect: false,
        reason: `$${timesEq}$ lowers the ${qty} by $${d}$${u} for every ${distOne} of height instead of by $1$${u} for every $${d}$ ${dist}` },
      { eq: swapEq, isCorrect: false,
        reason: `$${swapEq}$ switches the two given numbers, using $${d}$ as the ${qty} at ${base} and $${start}$ as the number of ${dist} for each drop of $1$${u}` }
    ].map(o => ({ ...o, text: `$${o.eq}$` }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: stem,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. At ${base}, the height is $${h} = 0$, so the ${qty} is $${V} = ${start}$. The ${qty} is lowered by $1$${u} for every $${d}$ ${dist}, so at a height of $${h}$ ${dist} it is lowered by $\\frac{${h}}{${d}}$${u}. Subtracting this from $${start}$ gives $${correctEq}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

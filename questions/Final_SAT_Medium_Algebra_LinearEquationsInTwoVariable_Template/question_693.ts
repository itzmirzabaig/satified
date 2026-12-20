import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 693
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [hiking: 200/30min, biking: 150/30min, total: 1900]
 * - Difficulty factors: [Unit conversion, setting up linear equation]
 * - Distractor patterns: [A: not converting the hiking rate to hourly (counts
 *   30-min periods), B: not converting either rate (total 30-min periods),
 *   C: adding the bicycling hours to the hiking hours]
 * - Constraints: [Answer must be integer hours]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_693 = {
  metadata: {
    id: "693",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the explanation talked about "the distractor 8" instead of giving a reason for
  // each choice by letter, totals of 1,000 or more had no comma, the equations were plain
  // text and the phrasing was hyphenated. The activity asked about and the length of the
  // period now change too (before, it was always hiking and always 30 minutes).
  generate: (): QuestionData => {
    // STEP 1: Generate parameters. Rates are calories per period of `minutes` minutes.
    const minutes = getRandomElement([15, 20, 30]);
    const perHour = 60 / minutes; // periods in one hour: 4, 3 or 2
    const hikeRate = 5 * getRandomInt(Math.ceil((320 / perHour) / 5), Math.floor((480 / perHour) / 5));
    let bikeRate = hikeRate;
    while (bikeRate === hikeRate) {
      bikeRate = 5 * getRandomInt(Math.ceil((240 / perHour) / 5), Math.floor((400 / perHour) / 5));
    }
    const weight = 5 * getRandomInt(28, 36);

    const findHiking = getRandomElement([true, false]);
    const asked = findHiking
      ? { noun: 'hiking', verb: 'hike', rate: hikeRate, variable: 'h' }
      : { noun: 'bicycling', verb: 'bicycle', rate: bikeRate, variable: 'b' };
    const done = findHiking
      ? { noun: 'bicycling', rate: bikeRate }
      : { noun: 'hiking', rate: hikeRate };

    // Redraw until the four choices have different values.
    let doneHours = 1, askedHours = 3;
    let periodsAsked = 0, periodsBoth = 0, hoursBoth = 0;
    do {
      doneHours = getRandomInt(1, 3);
      askedHours = getRandomInt(2, 5);
      periodsAsked = perHour * askedHours;               // asked rate not changed to an hourly rate
      periodsBoth = perHour * (askedHours + doneHours);  // all periods of both activities
      hoursBoth = askedHours + doneHours;                // all hours of both activities
    } while (new Set([askedHours, periodsAsked, periodsBoth, hoursBoth]).size !== 4);

    const askedPerHour = asked.rate * perHour;
    const donePerHour = done.rate * perHour;
    const doneCal = donePerHour * doneHours;
    const askedCal = askedPerHour * askedHours;
    const totalCal = doneCal + askedCal;

    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');
    const hours = (n: number) => `${n} hour${n === 1 ? '' : 's'}`;

    // STEP 2: Create options (all plain integers).
    const optionsData = [
      { text: `$${askedHours}$`, isCorrect: true, reason: '' },
      { text: `$${periodsAsked}$`, isCorrect: false, reason: `${periodsAsked} is the number of periods of ${minutes} minutes the adult should ${asked.verb}, not the number of hours` },
      { text: `$${periodsBoth}$`, isCorrect: false, reason: `${periodsBoth} is the total number of periods of ${minutes} minutes for both activities, not the number of hours of ${asked.noun}` },
      { text: `$${hoursBoth}$`, isCorrect: false, reason: `${hoursBoth} is the total number of hours for both activities, which includes the ${hours(doneHours)} of ${done.noun} already completed` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const v = asked.variable;

    return {
      questionText: `In an article about exercise, it is estimated that an adult who weighs ${weight} pounds uses ${hikeRate} calories for every ${minutes} minutes of hiking and ${bikeRate} calories for every ${minutes} minutes of bicycling. An adult who weighs ${weight} pounds has completed ${hours(doneHours)} of ${done.noun}. Based on the article, how many hours should the adult ${asked.verb} to use a total of ${fmt(totalCal)} calories from bicycling and hiking?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. There are ${perHour} periods of ${minutes} minutes in 1 hour. So ${asked.noun} uses $${perHour}(${asked.rate}) = ${tex(askedPerHour)}$ calories per hour, and ${done.noun} uses $${perHour}(${done.rate}) = ${tex(donePerHour)}$ calories per hour. The ${hours(doneHours)} of ${done.noun} used $${doneHours}(${tex(donePerHour)}) = ${tex(doneCal)}$ calories. Let $${v}$ be the number of hours the adult should ${asked.verb}. Then $${tex(askedPerHour)}${v} + ${tex(doneCal)} = ${tex(totalCal)}$. Subtracting $${tex(doneCal)}$ from both sides gives $${tex(askedPerHour)}${v} = ${tex(askedCal)}$, and dividing both sides by $${tex(askedPerHour)}$ gives $${v} = ${askedHours}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

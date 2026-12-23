import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 987
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [speed: 4.76 (single-decimal precision), conversion: 3600 (60*60)]
 * - Difficulty factors: [Unit conversion, time conversion seconds to hours]
 * - Distractor patterns: [A: multiply by 60 once, B: multiply by 2, C: multiply by 3]
 * - Constraints: [Must maintain decimal precision]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - Before: the space station's speed was a random 1.5 to 9.5 miles per second
 *   (false: it is about 4.76), two wrong choices were "multiply by 60 then by 2
 *   or 3" (not real slips), every choice printed a trailing ".0" with no
 *   thousands comma (28800.0), and 3,600 had a bare comma inside math.
 * - Now the object is drawn from real orbits with their true average speeds in
 *   miles per second, and the wrong choices are real slips: only converting
 *   to miles per minute, using 360 seconds in an hour, and going on to miles
 *   per day. Values are computed from integer hundredths, so they are exact.
 */

// True average speeds, in hundredths of a mile per second.
// ISS 4.76 (as in the original, about 7.66 km/s), Hubble 4.72 (about 7.59 km/s),
// GPS satellites 2.41 (about 3.87 km/s), the Moon 0.64 (about 1.02 km/s),
// Earth 18.5 (about 29.8 km/s), Mars 15 (about 24.1 km/s).
const OBJECTS = [
  { name: 'The International Space Station', short: "the space station's", orbit: 'orbits Earth', hundredths: 476 },
  { name: 'The Hubble Space Telescope', short: "the telescope's", orbit: 'orbits Earth', hundredths: 472 },
  { name: 'A GPS satellite', short: "the satellite's", orbit: 'orbits Earth', hundredths: 241 },
  { name: 'The Moon', short: "the Moon's", orbit: 'orbits Earth', hundredths: 64 },
  { name: 'Earth', short: "Earth's", orbit: 'orbits the Sun', hundredths: 1850 },
  { name: 'Mars', short: "Mars's", orbit: 'orbits the Sun', hundredths: 1500 },
];

export const generator_987 = {
  metadata: {
    id: "987",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const obj = getRandomElement(OBJECTS);
    const h = obj.hundredths;
    const speedStr = (h / 100).toString(); // 4.76, 4.7, 2.42, 0.64, 18.5, 15

    // All values exact: h * factor / 100, shown with at most 2 decimals.
    const val = (factor: number) => (h * factor) / 100;
    const t = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });
    const m = (n: number) => t(n).replace(/,/g, '{,}');

    const perHour = val(3600);
    const perMinute = val(60);
    const with360 = val(360);
    const perDay = val(86400);

    const optionsData = [
      { value: perHour, isCorrect: true, reason: '' },
      { value: perMinute, isCorrect: false, reason: `${t(perMinute)} is the speed in miles per minute, $${speedStr} \\times 60$; it converts seconds to minutes but not minutes to hours` },
      { value: with360, isCorrect: false, reason: `${t(with360)} uses $360$ seconds in an hour instead of $60 \\times 60 = 3{,}600$` },
      { value: perDay, isCorrect: false, reason: `${t(perDay)} is the speed in miles per day, $${speedStr} \\times 3{,}600 \\times 24$, not miles per hour` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: t(opt.value),
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `${obj.name} ${obj.orbit} at an average speed of $${speedStr}$ miles per second. What is ${obj.short} average speed in miles per hour?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. There are $60$ seconds in a minute and $60$ minutes in an hour, so there are $60 \\times 60 = 3{,}600$ seconds in an hour. An object moving $${speedStr}$ miles each second therefore moves $${speedStr} \\times 3{,}600 = ${m(perHour)}$ miles each hour, so ${obj.short} average speed is ${t(perHour)} miles per hour. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 941
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [first percent: 40%, second percent: 30%, result: 12%]
 * - Difficulty factors: [Successive percentage of a percentage, compound percentage calculation]
 * - Distractor patterns: [A: 10% (subtraction), C: 70% (addition), D: 75% (division)]
 * - Constraints: [Must multiply percentages: 0.40 * 0.30 = 0.12 = 12%]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (random backslashes in the options — Q1229/Q1239/Q1410/Q1421
 * class): the four option texts (and the shared correctText) appended "\\%"
 * — a LITERAL backslash+percent at runtime in plain text, nothing consuming
 * it — plus two prose mentions in the explanation did the same. All are now
 * plain % per the house rule. The stem's percents were already plain. The
 * explanation's one math segment ($0.40 \times 0.30 = 0.12$) is correctly
 * formed and unchanged. No question logic changed.
 *
 * FIXED (site Q1412 review): no wrong choice reason named its value; equal
 * percents could show a "0%" choice (subtracting 20% from 20%); the subtract
 * slip was replaced because it is not a likely mistake; and every draw was
 * red items with stripes from only 16 combinations. Now the two percents
 * differ, range from 20% to 80%, the context varies, and the wrong choices
 * are real slips (adding the percents, the second percent alone, and the
 * part of the first group NOT in the second), each reason naming its value.
 */

interface Ctx { group: string; noun: string; first: string; second: string; both: string; firstGroup: string; firstNot: string; }

const CONTEXTS: Ctx[] = [
  { group: 'items in a group', noun: 'items', first: 'are red', second: 'also have stripes', both: 'are red with stripes', firstGroup: 'red items', firstNot: 'are red without stripes' },
  { group: 'students at a school', noun: 'students', first: 'play a sport', second: 'play soccer', both: 'play soccer', firstGroup: 'students who play a sport', firstNot: 'play a sport other than soccer' },
  { group: 'books in a library', noun: 'books', first: 'are fiction', second: 'are mysteries', both: 'are fiction mysteries', firstGroup: 'fiction books', firstNot: 'are fiction but not mysteries' },
  { group: 'cars in a parking lot', noun: 'cars', first: 'are electric', second: 'are white', both: 'are white electric cars', firstGroup: 'electric cars', firstNot: 'are electric but not white' },
];

export const generator_941 = {
  metadata: {
    id: "941",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (multiples of 10, so the product is a
    // whole percent). Redraw until all four choices differ by value.
    let percent1 = 0, percent2 = 0, result = 0;
    let added = 0, notSecond = 0;
    do {
      percent1 = getRandomInt(2, 8) * 10; // 20 to 80
      percent2 = getRandomInt(2, 8) * 10; // 20 to 80
      result = (percent1 * percent2) / 100;            // correct: percent2 of percent1
      added = percent1 + percent2;                     // adding the percents
      notSecond = (percent1 * (100 - percent2)) / 100; // the part of the first group NOT in the second
    } while (
      percent1 === percent2 || added >= 100 ||
      new Set([result, added, notSecond, percent2]).size !== 4
    );
    const ctx = getRandomElement(CONTEXTS);
    const noun = ctx.noun;

    // STEP 2: Build display strings.
    const correctText = `${result}%`;
    const dec = (n: number) => String(n / 100); // 0.4, 0.12, 0.08

    // STEP 3: Options.
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: `${added}%`, isCorrect: false, reason: `${added}% results from adding ${percent1}% and ${percent2}% instead of finding ${percent2}% of ${percent1}%` },
      { text: `${percent2}%`, isCorrect: false, reason: `${percent2}% is a percent of only the ${ctx.firstGroup}, not of all the ${noun}` },
      { text: `${notSecond}%`, isCorrect: false, reason: `${notSecond}% is the percent of all the ${noun} that ${ctx.firstNot}, which uses ${100 - percent2}% instead of ${percent2}%` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Return question data
    return {
      questionText: `Of the ${ctx.group}, ${percent1}% ${ctx.first}. Of those, ${percent2}% ${ctx.second}. What percent of all the ${noun} ${ctx.both}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The ${noun} asked about are ${percent2}% of the ${percent1}% that ${ctx.first}. In decimal form, $${dec(percent2)} \\times ${dec(percent1)} = ${dec(result)}$, which is ${result}% of all the ${noun}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

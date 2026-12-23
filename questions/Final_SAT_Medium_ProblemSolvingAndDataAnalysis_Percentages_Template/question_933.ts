import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 933
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [increase: 7%, multiplier: 1.07]
 * - Difficulty factors: [Converting percent increase to multiplier factor]
 * - Distractor patterns: [A: 0.07 (just the rate), B: 0.7 (decimal error), D: 1.7 (70% instead of 7%)]
 * - Constraints: [k = 1 + percent/100]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (random backslash — same as Q932): the stem and explanation wrote
 * ${percent}\\% in PLAIN PROSE — a literal backslash+percent at runtime,
 * nothing consuming it, so "7\%" displayed. Now plain % per the house rule
 * (Q454/Q1225/Q1229/Q1239/Q1400/Q1410/Q1416/Q1421/Q932). The math segments
 * ($P_{2015}$, $\\frac{...}{100}...$) were already correctly formed and are
 * unchanged. No question logic changed.
 *
 * FIXED (site Q1404 review): wrong a/an ("a 80% increase"), vague wrong
 * choice reasons that named no values ("a decimal point error"), P_2016 used
 * without being defined, and every draw was the same city population going
 * up between 2015 and 2016. Now the context, years and direction (increase or
 * decrease) vary, and each wrong choice names its value and the real slip
 * (rate alone, wrong direction, dividing by 10 instead of 100).
 */

interface Ctx { noun: string; subject: string; }

const CONTEXTS: Ctx[] = [
  { noun: 'population', subject: 'The population of a town' },
  { noun: 'enrollment', subject: 'The enrollment at a high school' },
  { noun: 'membership', subject: 'The membership of a hiking club' },
  { noun: 'number of visitors', subject: 'The number of visitors to a state park' },
  { noun: 'price', subject: 'The price of a monthly bus pass' },
];

// Format a value given in hundredths (e.g. 107 -> "1.07", 7 -> "0.07", 150 -> "1.5").
const fmtHundredths = (h: number): string => (h / 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');

export const generator_933 = {
  metadata: {
    id: "933",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values
    const percent = getRandomInt(2, 9); // single digit so the "divide by 10" slip stays sensible
    const increase = Math.random() < 0.6;
    const ctx = getRandomElement(CONTEXTS);
    const y1 = getRandomInt(2012, 2023);
    const y2 = y1 + 1;
    const verb = increase ? 'increased' : 'decreased';
    // a/an by how the number is read aloud ("an 8%", "an 80%")
    const art = (n: number) => (n === 8 || n === 11 || n === 18 || (n >= 80 && n <= 89) ? 'an' : 'a');

    // STEP 2: Create options (all in hundredths so they are exact)
    const kH = increase ? 100 + percent : 100 - percent;
    const k = fmtHundredths(kH);
    const rate = fmtHundredths(percent);
    const wrongDirH = increase ? 100 - percent : 100 + percent;
    const tenthH = increase ? 100 + 10 * percent : 100 - 10 * percent;

    const optionsData = [
      { text: k, isCorrect: true, reason: '' },
      { text: rate, isCorrect: false, reason: `${rate} is only the rate of change, ${percent}% written as a decimal; it measures the change itself, not the ${ctx.noun} in ${y2} compared with the ${ctx.noun} in ${y1}` },
      { text: fmtHundredths(wrongDirH), isCorrect: false, reason: `${fmtHundredths(wrongDirH)} is the factor for ${art(percent)} ${percent}% ${increase ? 'decrease' : 'increase'}, not ${art(percent)} ${percent}% ${increase ? 'increase' : 'decrease'}` },
      { text: fmtHundredths(tenthH), isCorrect: false, reason: `${fmtHundredths(tenthH)} comes from dividing ${percent} by 10 instead of 100, which gives the factor for ${art(10 * percent)} ${10 * percent}% ${increase ? 'increase' : 'decrease'}` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const sign = increase ? '+' : '-';

    // STEP 3: Return question data
    return {
      questionText: (`${ctx.subject} ${verb} by ${percent}% from ${y1} to ${y2}. If the ${ctx.noun} in ${y2} is $k$ times the ${ctx.noun} in ${y1}, what is the value of $k$?`),
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: k,
      explanation: `Choice ${correctOption.letter} is correct. Let $P$ be the ${ctx.noun} in ${y1}. ${art(percent) === 'an' ? 'An' : 'A'} ${percent}% ${increase ? 'increase' : 'decrease'} means the ${ctx.noun} in ${y2} is $P ${sign} \\frac{${percent}}{100}P = P ${sign} ${rate}P = ${k}P$. Since the ${ctx.noun} in ${y2} is also $kP$, it follows that $k = ${k}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

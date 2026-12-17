import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 571
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [bacteria doubles every day, initial: 44000, y = 44000(2)^t]
 * - Difficulty factors: [Exponential growth with doubling time, base recognition]
 * - Distractor patterns: [A/B: wrong structure, C: decay instead of growth]
 * - Constraints: [Doubling means base = 2]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - word problem]
 *
 * Fixed: the stem put a plain comma inside math (64,000) and the choices and
 * explanation printed 64000 with no comma; the base was always 2; the reasons
 * did not name any values. Now numbers use {,} inside math, the number of
 * bacteria doubles or triples, and each reason names the value it gets wrong.
 */

export const generator_571 = {
  metadata: {
    id: "571",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const base = getRandomElement([2, 3]);
    // 20,000 to 80,000, a multiple of base so initial / base is a whole number
    const initial = base === 2 ? getRandomInt(20, 80) * 1000 : getRandomInt(7, 26) * 3000;
    const verb = base === 2 ? 'doubles' : 'triples';
    const m = (v: number) => v.toLocaleString('en-US').replace(/,/g, '{,}'); // commas for math
    const n = m(initial);
    const day1 = m(initial * base);
    const shrink = m(initial / base);

    const questionText = `The number of bacteria in a liquid medium ${verb} every day. There were $${n}$ bacteria in the liquid medium at the start of an observation. Which represents the number of bacteria, $y$, in the liquid medium $t$ days after the start of the observation?`;

    const correctAnswer = `$y = ${n}(${base})^t$`;
    const optionsData = [
      { text: `$y = \\frac{1}{${base}}(${n})^t$`, isCorrect: false, reason: `this equation uses $${n}$ as the growth factor and $\\frac{1}{${base}}$ as the starting value, so at $t=0$ it gives $y=\\frac{1}{${base}}$, not $${n}$` },
      { text: `$y = ${base}(${n})^t$`, isCorrect: false, reason: `this equation swaps the starting amount and the growth factor, so at $t=0$ it gives $y=${base}$, not $${n}$` },
      { text: `$y = ${n}(\\frac{1}{${base}})^t$`, isCorrect: false, reason: `this equation divides the number of bacteria by $${base}$ each day, so after 1 day it gives $${shrink}$ instead of $${day1}$` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. An exponential growth model has the form $y=a(b)^t$, where $a$ is the starting amount and $b$ is the growth factor for each day. The starting number of bacteria is $${n}$, so $a=${n}$. Since the number ${verb} every day, it is multiplied by $${base}$ each day, so $b=${base}$. Therefore $y=${n}(${base})^t$. As a check, after 1 day this gives $y=${n}(${base})=${day1}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

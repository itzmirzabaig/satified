import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 653
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total: 46, constant: 16, result: 30]
 * - Difficulty factors: [Solving for expression rather than variable, direct isolation]
 * - Distractor patterns: [A is the constant term, B is value of x, D is miscalculation]
 * - Constraints: [Equation asks for value of expression C(x - D), not x itself]
 * - Question type: [Multiple Choice Text]
 */

export const generator_653 = {
  metadata: {
    id: "653",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  // FIX: the explanation gave no reason for any wrong choice, and some wrong
  // choices were the answer plus or minus the coefficient, with no slip behind
  // them. Now each wrong choice is a value a student could really stop at or
  // reach, with its own reason.
  generate: (): QuestionData => {
    // Equation of the form A = B + C(x - D) or A = C(x - D) + B; the question
    // asks for C(x - D), which is A - B. Pick C and x - D first so every value
    // is a whole number.
    let C = 5;
    let diff = 6;   // value of x - D
    let B = 16;
    let D = 4;
    let tries = 0;
    let target = 0; // value of C(x - D)
    let A = 0;
    let xValue = 0;
    const build = () => { target = C * diff; A = B + target; xValue = D + diff; };
    const valid = () => new Set([target, xValue, diff, B, A + B]).size === 5;
    do {
      C = getRandomInt(2, 7);
      diff = getRandomInt(3, 12);
      B = getRandomInt(10, 30);
      D = getRandomInt(2, 12);
      build();
    } while (!valid() && tries++ < 200);
    if (!valid()) { C = 5; diff = 6; B = 16; D = 4; build(); }

    const expr = `${C}(x - ${D})`;
    const equation = getRandomElement([`${A} = ${B} + ${expr}`, `${expr} + ${B} = ${A}`]);

    const slips = shuffle([
      { value: xValue, reason: `${xValue} is the value of $x$, not the value of $${expr}$` },
      { value: diff, reason: `${diff} is the value of $x - ${D}$, not the value of $${expr}$` },
      { value: B, reason: `${B} is the number added to $${expr}$ in the given equation, not the value of $${expr}$` },
      { value: A + B, reason: `${A + B} is the result of adding ${B} to ${A} instead of subtracting ${B} from ${A}` }
    ]).slice(0, 3);

    const optionsData = [
      { text: `${target}`, isCorrect: true, reason: '' },
      ...slips.map(s => ({ text: `${s.value}`, isCorrect: false, reason: s.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `If $${equation}$, what is the value of $${expr}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The question asks for the value of the whole expression $${expr}$, so there is no need to solve for $x$. In the given equation, ${B} is added to $${expr}$ and the total is ${A}. Subtracting ${B} from both sides gives $${expr} = ${A} - ${B} = ${target}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

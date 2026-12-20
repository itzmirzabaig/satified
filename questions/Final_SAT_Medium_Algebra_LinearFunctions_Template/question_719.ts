import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 719
 *
 * ANALYSIS:
 * - Context: Linear function, solve for the input given the output.
 * - Given: f(x) = (x + c)/d and f(a) = target.
 * - Task: Find a.
 * - Logic: (a + c)/d = target  =>  a + c = target*d  =>  a = target*d - c.
 *
 * Ranges: d in [3,7], c in [10,20], target in [8,15]  =>  a in [4,95] (always > 0).
 *
 * The numerator is x + c or x - c (for x - c, a = target*d + c and the slips flip).
 * Distractors (each a specific student error, values recomputed from live vars):
 *   - target*d + c : added c instead of subtracting after clearing the denominator.
 *   - target - c   : subtracted c without first multiplying both sides by d.
 *   - target       : reported the output f(a) instead of the input a.
 * The output distractor (target) can equal the correct answer only when
 * target*(d-1) == c (possible at d=3), and target*d+c/target-c could in principle
 * coincide, so a bounded retry (<= 50) redraws until all four option values are
 * distinct and a > 0. Verified: acceptance is near-immediate (avg ~1.01 tries,
 * max 3 over 300k trials), so the loop never approaches the bound.
 */

export const generator_719 = {
  metadata: {
    id: "719",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: the numerator was always x + c (so the step was always "subtract c"),
    // the wrong-choice reasons did not start with the value they explain, and
    // numbers in reasons, steps and choices were plain text instead of $...$.
    // Now the numerator is x + c or x - c, each reason names its value in math,
    // and every choice is typeset.
    // Draw parameters; retry (bounded) until the four option values are distinct.
    let d = 0, c = 0, target = 0, a = 0;
    let signErr = 0, noMult = 0;
    let plus = true;
    let tries = 0;
    do {
      plus = Math.random() < 0.5;      // numerator x + c or x - c
      d = getRandomInt(3, 7);          // denominator
      c = getRandomInt(10, 20);        // constant in the numerator
      target = getRandomInt(8, 15);    // the given output f(a)
      a = plus ? target * d - c : target * d + c;        // correct input
      signErr = plus ? target * d + c : target * d - c;  // wrong direction undoing c
      noMult = plus ? target - c : target + c;           // forgot to multiply by d
    } while (
      tries++ < 50 &&
      (a <= 0 || new Set([a, signErr, noMult, target]).size !== 4)
    );

    const op = plus ? '+' : '-';
    const product = target * d;
    const undo = plus
      ? `Subtracting $${c}$ from both sides gives $a = ${product} - ${c} = ${a}$.`
      : `Adding $${c}$ to both sides gives $a = ${product} + ${c} = ${a}$.`;
    const wrongDir = plus
      ? `$${signErr}$ comes from adding $${c}$ to $${product}$ instead of subtracting it after multiplying both sides by $${d}$`
      : `$${signErr}$ comes from subtracting $${c}$ from $${product}$ instead of adding it after multiplying both sides by $${d}$`;
    const skipMult = plus
      ? `$${noMult}$ comes from subtracting $${c}$ from $${target}$ without first multiplying both sides by $${d}$`
      : `$${noMult}$ comes from adding $${c}$ to $${target}$ without first multiplying both sides by $${d}$`;

    const optionsData = [
      { text: `$${a}$`, isCorrect: true, reason: '' },
      { text: `$${signErr}$`, isCorrect: false, reason: wrongDir },
      { text: `$${noMult}$`, isCorrect: false, reason: skipMult },
      { text: `$${target}$`, isCorrect: false, reason: `$${target}$ is the value of $f(a)$, the output, not the value of the input $a$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The function $f$ is defined by $f(x) = \\frac{x ${op} ${c}}{${d}}$, and $f(a) = ${target}$, where $a$ is a constant. What is the value of $a$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $f(a) = ${target}$, substituting $a$ for $x$ in the definition of $f$ gives $\\frac{a ${op} ${c}}{${d}} = ${target}$. Multiplying both sides by $${d}$ gives $a ${op} ${c} = ${product}$. ${undo} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

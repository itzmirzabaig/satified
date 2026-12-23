import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1003
 *
 * ANALYSIS:
 * - Skill: Exponential vs Linear Growth comparison.
 * - Logic: Compare f(x) = b^x and g(x) = mx + k.
 * - Constraint: They must intersect at a specific integer c > 0.
 * - Condition: For 0 < x < c, Exponential < Linear. For x > c, Exponential > Linear.
 *   (b^x - (mx + k) is convex and negative at x = 0, so it has exactly one zero for x > 0.)
 * - Regeneratable: Selects from valid tuples of (base, slope, intercept, intersection).
 *
 * REVIEW FIX (Q1466): the explanation was written as indented lines with blank lines
 * between them, so the page showed it as a broken list; it substituted "1(0) + 2" and
 * "1(2) + 2" when the slope was 1; it never showed why the exponential stays ahead
 * after x = c; the wrong choice reasons only restated the answer. Now it is plain
 * sentences, substitutes "0 + 2" for slope 1, checks x = 1 and x = c + 1 with numbers,
 * and each wrong choice names the value that breaks it.
 */

export const generator_1003 = {
  metadata: {
    id: "1003",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Valid scenarios where b^x = mx + k at x = c and 1 < k.
    const scenarios = [
      { b: 2, m: 2, k: 2, c: 3 }, // 8 = 8
      { b: 2, m: 1, k: 5, c: 3 }, // 8 = 8
      { b: 2, m: 1, k: 2, c: 2 }, // 4 = 4
      { b: 2, m: 3, k: 4, c: 4 }, // 16 = 16
      { b: 2, m: 2, k: 8, c: 4 }, // 16 = 16
      { b: 3, m: 2, k: 5, c: 2 }, // 9 = 9
      { b: 3, m: 3, k: 3, c: 2 }, // 9 = 9
    ];

    const { b, m, k, c } = getRandomElement(scenarios);

    const expStr = `${b}^x`;
    const linStr = m === 1 ? `x + ${k}` : `${m}x + ${k}`;
    // Substitution into the linear expression, without a "1(...)" coefficient.
    const linAt = (x: number) => (m === 1 ? `${x} + ${k}` : `${m}(${x}) + ${k}`);
    const lin = (x: number) => m * x + k;

    const yVal = Math.pow(b, c);
    const expNext = Math.pow(b, c + 1);
    const linNext = lin(c + 1);
    const expOne = b;
    const linOne = lin(1);

    const optionsData = [
      {
        text: `For all $x > 0$, it is true that $${expStr} < ${linStr}$.`,
        isCorrect: false,
        reason: `it fails once $x$ passes $${c}$: at $x = ${c + 1}$, $${expStr}$ is $${expNext}$, which is greater than $${linStr}$, which is $${linNext}$`
      },
      {
        text: `For all $x > 0$, it is true that $${expStr} > ${linStr}$.`,
        isCorrect: false,
        reason: `it fails for small values of $x$: at $x = 1$, $${expStr}$ is $${expOne}$, which is less than $${linStr}$, which is $${linOne}$`
      },
      {
        text: `There is a constant $c$ such that if $0 < x < c$, then $${expStr} < ${linStr}$, but if $x > c$, then $${expStr} > ${linStr}$.`,
        isCorrect: true,
        reason: ""
      },
      {
        text: `There is a constant $c$ such that if $0 < x < c$, then $${expStr} > ${linStr}$, but if $x > c$, then $${expStr} < ${linStr}$.`,
        isCorrect: false,
        reason: `it reverses the order: for $0 < x < ${c}$, $${expStr}$ is less than $${linStr}$ (at $x = 1$ the values are $${expOne}$ and $${linOne}$), and for $x > ${c}$, $${expStr}$ is greater`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `Which of the following is true about the values of $${expStr}$ and $${linStr}$ for $x > 0$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. At $x = 0$, $${b}^0 = 1$ and $${linAt(0)} = ${k}$, so $${expStr} < ${linStr}$ for small positive values of $x$; for example, at $x = 1$ the values are $${expOne}$ and $${linOne}$. At $x = ${c}$, $${b}^{${c}} = ${yVal}$ and $${linAt(c)} = ${yVal}$, so the two values are equal. At $x = ${c + 1}$, $${b}^{${c + 1}} = ${expNext}$ and $${linAt(c + 1)} = ${linNext}$, so now $${expStr} > ${linStr}$. An exponential expression with a base greater than $1$ grows faster than a linear expression, so once $${expStr}$ passes $${linStr}$ it stays greater. Therefore the constant $c = ${c}$ works: if $0 < x < ${c}$, then $${expStr} < ${linStr}$, but if $x > ${c}$, then $${expStr} > ${linStr}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

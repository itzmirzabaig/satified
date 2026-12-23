import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 965
 *
 * Rectangle A has length a and width w; rectangle B has length b and the same
 * ratio of length to width. Width of B = (b/a)w.
 *
 * Fixed: hyphenated "length-to-width ratio" and "Cross-multiplying" wording,
 * rectangle names outside math in the explanation, choices written without
 * $...$, a possible "\frac{2}{1}w" choice when b was a multiple of a, reasons
 * that named no values, and a "w minus the difference" choice that is not a
 * real slip. Now b is never a multiple of a, every choice is typeset, and the
 * wrong choices are real slips (adding the difference of the lengths, the
 * inverted scale factor, and using only the fractional increase of the length)
 * with reasons naming their values.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const fracW = (n: number, d: number) => {
  const g = gcd(n, d);
  return `\\frac{${n / g}}{${d / g}}w`;
};

export const generator_965 = {
  metadata: {
    id: "965",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    let lengthA = 0, lengthB = 0;
    do {
      lengthA = getRandomInt(10, 20);
      lengthB = getRandomInt(lengthA + 1, 30); // longer than A
    } while (lengthB % lengthA === 0); // avoid a scale factor like 2/1

    const diff = lengthB - lengthA;
    const correct = fracW(lengthB, lengthA);
    const inverted = fracW(lengthA, lengthB);
    const growth = fracW(diff, lengthA);

    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      {
        text: `$w+${diff}$`, isCorrect: false,
        reason: `$w+${diff}$ adds the difference of the lengths, $${lengthB} - ${lengthA} = ${diff}$, to the width, but rectangles with the same ratio of length to width are related by multiplying, not adding`
      },
      {
        text: `$${inverted}$`, isCorrect: false,
        reason: `$${inverted}$ multiplies $w$ by the inverted scale factor $${inverted.slice(0, -1)}$, which would make rectangle $B$ narrower even though it is longer`
      },
      {
        text: `$${growth}$`, isCorrect: false,
        reason: `$${growth}$ multiplies $w$ by $${growth.slice(0, -1)}$, the fraction by which the length increases, instead of by the full scale factor $${correct.slice(0, -1)}$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const g = gcd(lengthB, lengthA);
    const reduceStep = g > 1 ? ` = ${correct}` : '';

    return {
      questionText: `Rectangle $A$ has length $${lengthA}$ and width $w$. Rectangle $B$ has length $${lengthB}$ and the same ratio of length to width as rectangle $A$. What is the width of rectangle $B$ in terms of $w$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${correct}$`,
      explanation: `Choice ${correctOption.letter} is correct. Let $x$ be the width of rectangle $B$. The ratio of length to width is $\\frac{${lengthA}}{w}$ for rectangle $A$ and $\\frac{${lengthB}}{x}$ for rectangle $B$. Since the ratios are equal, $\\frac{${lengthA}}{w} = \\frac{${lengthB}}{x}$. Multiplying both sides by $wx$ gives $${lengthA}x = ${lengthB}w$. Dividing both sides by $${lengthA}$ gives $x = \\frac{${lengthB}}{${lengthA}}w${reduceStep}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 540
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 20 feet, bounce to half height each time, height after 3rd bounce: 2.5]
 * - Difficulty factors: [Geometric sequence, bounce counting]
 * - Distractor patterns: [Various miscounts of bounces]
 * - Constraints: [After nth bounce, height = initial / 2^n]
 * - Question type: [No Figure→Fill in the Blank]
 * - Figure generation: [None - word problem]
 */

// Before: the stem always used one half and the third bounce, wrote the height
// as "32.0 feet", used the hyphenated "one-half", and the explanation did not
// start with the answer and had its math outside $...$. Now the fraction
// (one half or one third) and the bounce number vary, the start height is built
// as answer times r^n so the answer is a whole number, and the explanation is
// plain sentences with math in $...$.
const ORDINALS = ['', 'first', 'second', 'third', 'fourth', 'fifth'];

export const generator_540 = {
  metadata: {
    id: "540",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const ratio = getRandomElement([2, 3]);
    const bounceNum = ratio === 2 ? getRandomInt(2, 4) : getRandomInt(2, 3);
    const answer = getRandomInt(2, 9);
    const initial = answer * Math.pow(ratio, bounceNum);

    const fractionWord = ratio === 2 ? 'half' : 'one third';

    const questionText = `A rubber ball is dropped from a height of ${initial} feet above the ground. Each time the ball hits the ground, it bounces straight up to ${fractionWord} of the height from which it fell. What is the maximum height above the ground, in feet, that the ball reaches between the ${ORDINALS[bounceNum]} and ${ORDINALS[bounceNum + 1]} times it hits the ground?`;

    const steps: string[] = [];
    let h = initial;
    for (let i = 1; i <= bounceNum; i++) {
      const next = h / ratio;
      steps.push(`After the ${ORDINALS[i]} time it hits the ground, the ball rises to $\\frac{${h}}{${ratio}} = ${next}$ feet.`);
      h = next;
    }

    const explanation = `The correct answer is ${answer}. Each bounce reaches $\\frac{1}{${ratio}}$ of the height of the fall before it. ${steps.join(' ')} The highest point between the ${ORDINALS[bounceNum]} and ${ORDINALS[bounceNum + 1]} times the ball hits the ground is the top of the bounce after the ${ORDINALS[bounceNum]} hit, so the height is $${initial}\\left(\\frac{1}{${ratio}}\\right)^${bounceNum} = ${answer}$ feet.`;

    return {
      questionText: questionText,
      figureCode: null,
      options: [], // Fill-in-the-blank
      correctAnswer: `${answer}`,
      explanation
    };
  }
};

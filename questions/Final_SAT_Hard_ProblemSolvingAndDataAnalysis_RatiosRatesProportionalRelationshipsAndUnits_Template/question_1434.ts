import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1434
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [final amount: 480 (triple-digit), years: 4 (doubling periods)]
 * - Difficulty factors: [Exponential decay/growth, working backwards from final to initial]
 * - Distractor patterns: [Fill-in-the-blank - no distractors needed]
 * - Constraints: [Final amount must be divisible by 2⁴ = 16 for clean integer answer]
 * - Question type: [Text→Fill-in-the-blank]
 * - Figure generation: [None - conceptual]
 */

export const generator_1434 = {
  metadata: {
    id: "1434",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate initial investment (x) that gives clean final value
    // We need final = x × 2⁴ = x × 16, so x = final / 16
    // Choose x as integer 20-50 to get final 320-800
    // Before, the years were always 2001 to 2005 (4 doublings) and x was plain
    // text outside math. Now the start year and the number of years vary, x is
    // in math, and amounts of 1,000 and up get commas.
    const initialX = getRandomInt(20, 50);
    const years = getRandomInt(3, 5);
    const startYear = getRandomInt(1998, 2015);
    const endYear = startYear + years;
    const multiplier = Math.pow(2, years); // 8, 16 or 32
    const finalAmount = initialX * multiplier;
    const finalText = finalAmount.toLocaleString('en-US');
    const finalMath = finalText.replace(/,/g, '{,}');

    // STEP 2: Calculate answer (working backwards)
    const correctAnswer = initialX;

    return {
      questionText: `An investor deposited $x$ dollars in an investment account on January 1, ${startYear}. The amount of money in the account doubled each year until the account held \\$${finalText} on January 1, ${endYear}. What is the value of $x$?`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer.toString(),
      explanation: `The correct answer is ${correctAnswer}. The situation can be represented by the equation $x(2^${years})=${finalMath}$, where the base $2$ represents the fact that the amount doubled each year and the exponent $${years}$ is the number of years between January 1, ${startYear}, and January 1, ${endYear}. Simplifying gives $${multiplier}x=${finalMath}$. Dividing both sides by $${multiplier}$ gives $x=${correctAnswer}$.`
    };
  }
};

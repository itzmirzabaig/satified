import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 951
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total: 450, percent: 6%, result: 27]
 * - Difficulty factors: [Simple percentage of a number]
 * - Distractor patterns: [N/A - fill in blank, but format shows empty options]
 * - Constraints: [result = total * percent / 100]
 * - Question type: [Text→Fill-in-the-blank (no options shown)]
 * - Figure generation: [No figure]
 *
 * FIXED (random backslashes — same two bugs as Q932):
 * - The stem and explanation wrote ${percent}\\% in PLAIN PROSE — a literal
 *   backslash+percent at runtime, nothing consuming it, so "6\%" displayed.
 *   Now plain % per the house rule.
 * - The explanation used MathJax-style \\( ... \\) inline delimiters, but
 *   this renderer speaks KaTeX-style $ ... $ — so the delimiter fragments
 *   and the \frac commands inside them displayed literally. Converted to
 *   $ ... $ segments with two-backslash commands.
 * - No question logic changed.
 */

export const generator_951 = {
  metadata: {
    id: "951",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values
    // Original: 450 tiles, 6% black → 27
    // Before: any multiple of 10 was paired with any percent, so the count of
    // black tiles was often not a whole number and was Math.round'ed but shown
    // as exact (4% of 680 tiles is 27.2, shown as "= 27"). Now the pair is
    // redrawn until total * percent is a multiple of 100, so the count is exact.
    let total = 0;
    let percent = 0;
    do {
      total = getRandomInt(20, 80) * 10; // 200-800
      percent = getRandomInt(3, 12); // 3% to 12%
    } while ((total * percent) % 100 !== 0);

    // STEP 2: Calculate answer (an exact whole number by construction)
    const result = (total * percent) / 100;
    
    const correctAnswer = result.toString();
    
    // STEP 3: Return question data
    return {
      questionText: `There are ${total} tiles in a box. Of these tiles, ${percent}% are black. How many black tiles are in the box?`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${correctAnswer}. It's given that ${percent}% of the ${total} tiles in a box are black. Therefore, the number of black tiles in the box can be calculated by multiplying the number of tiles in the box by $\\frac{${percent}}{100}$, which is equivalent to $${total} \\times \\frac{${percent}}{100} = ${correctAnswer}$.`
    };
  }
};
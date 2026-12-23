import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 952
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [part: 13, whole: 25, percent: 52]
 * - Difficulty factors: [Finding percent given part and whole]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [p = (part/whole) * 100]
 * - Question type: [Text→Fill-in-the-blank]
 * - Figure generation: [No figure]
 */

export const generator_952 = {
  metadata: {
    id: "952",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values
    // Before: part was Math.round(percent * whole / 100), so part/whole was
    // usually not a whole percent and the answer was a rounded value shown as
    // exact (13 is p% of 29 gave 45, though 13/29 is 44.83%), the explanation
    // then claimed "45 = p", p was not typeset in the stem, and the fallback
    // used this.generate() inside an arrow function (this is undefined there).
    // Now (whole, percent) pairs are chosen so part = whole * percent / 100 is
    // a whole number, making p exact, and p is typeset everywhere.
    const pairs: Array<[number, number]> = [];
    for (let w = 10; w <= 50; w++) {
      for (let pc = 20; pc <= 80; pc++) {
        if ((w * pc) % 100 === 0) pairs.push([w, pc]);
      }
    }
    // Pick the whole first so 50 (which has the most valid percents) does not dominate.
    const wholes = Array.from(new Set(pairs.map(pr => pr[0])));
    const whole = getRandomElement(wholes);
    const percent = getRandomElement(pairs.filter(pr => pr[0] === whole))[1];
    const part = (whole * percent) / 100; // exact whole number

    // STEP 2: Calculate answer (exact by construction)
    const correctAnswer = percent.toString();

    // STEP 3: Return question data
    return {
      questionText: `${part} is $p$% of ${whole}. What is the value of $p$?`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${correctAnswer}. It's given that ${part} is $p$% of ${whole}. It follows that $\\frac{${part}}{${whole}} = \\frac{p}{100}$. Multiplying both sides of this equation by 100 gives $p = \\frac{${part} \\times 100}{${whole}} = ${correctAnswer}$. Therefore, the value of $p$ is ${correctAnswer}.`
    };
  }
};

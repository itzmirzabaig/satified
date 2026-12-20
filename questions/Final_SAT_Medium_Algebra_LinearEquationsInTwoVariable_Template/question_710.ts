import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 710
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total: 56, acetic acid: 10]
 * - Difficulty factors: [Simple subtraction in context]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [Water = total - acid]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 *
 * REVIEW FIX: before, math used \( \) (the site renders $...$), and every draw
 * gave the acetic acid and asked for the water. Now the second liquid varies
 * (acetic acid, ethanol or glycerin), the question asks for either the water
 * or the other liquid, and math uses $...$.
 */

export const generator_710 = {
  metadata: {
    id: "710",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate parameters
    const total = getRandomInt(40, 100);
    const other = getRandomInt(5, total - 10);
    const water = total - other;
    const liquid = getRandomElement(['acetic acid', 'ethanol', 'glycerin']);
    const askWater = getRandomElement([true, false]);

    const known = askWater ? liquid : 'water';
    const knownVol = askWater ? other : water;
    const unknown = askWater ? 'water' : liquid;
    const answer = askWater ? water : other;

    return {
      questionText: `A chemist combines water and ${liquid} to make a mixture with a volume of ${total} milliliters (mL). The volume of ${known} in the mixture is ${knownVol} mL. What is the volume of ${unknown}, in mL, in the mixture? (Assume that the volume of the mixture is the sum of the volumes of water and ${liquid} before they were mixed.)`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. It is given that a chemist combines water and ${liquid} to make a mixture with a volume of ${total} milliliters (mL) and that the volume of ${known} in the mixture is ${knownVol} mL. Let $x$ represent the volume of ${unknown}, in mL, in the mixture. The equation $x + ${knownVol} = ${total}$ represents this situation. Subtracting $${knownVol}$ from both sides of this equation yields $x = ${answer}$. Therefore, the volume of ${unknown}, in mL, in the mixture is ${answer}.`
    };
  }
};

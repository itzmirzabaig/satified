import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 966
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [mass: 168g, volume: 24cm³]
 * - Difficulty factors: [Density formula application]
 * - Distractor patterns: [B: subtraction, C: addition, D: multiplication]
 * - Constraints: [Must result in integer answer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Fixed: wrong choice reasons named no values ("it is the result of"). Each
 * reason now names the choice value and the operation with the given numbers.
 */

export const generator_966 = {
  metadata: {
    id: "966",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: 168g, 24cm³, density = 7
    // Strategy: pick divisor first, then ensure clean division
    const density = getRandomInt(3, 15);
    const volume = getRandomInt(10, 40);
    const mass = density * volume; // ensures integer result
    
    // STEP 2: Create distractors
    const distractorB = mass - volume; // subtraction error
    const distractorC = mass + volume; // addition error
    const distractorD = mass * volume; // multiplication error
    
    const optionsData = [
      { text: density.toString(), isCorrect: true, reason: '' },
      { text: distractorB.toString(), isCorrect: false, reason: `${distractorB} is the volume subtracted from the mass, ${mass} minus ${volume}, instead of the mass divided by the volume` },
      { text: distractorC.toString(), isCorrect: false, reason: `${distractorC} is the sum of the mass and the volume, ${mass} plus ${volume}, instead of the mass divided by the volume` },
      { text: distractorD.toLocaleString('en-US'), isCorrect: false, reason: `${distractorD.toLocaleString('en-US')} is the product of the mass and the volume, ${mass} multiplied by ${volume}, instead of the mass divided by the volume` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    return {
      questionText: `An object has a mass of $${mass}$ grams and a volume of $${volume}$ cubic centimeters. What is the density, in grams per cubic centimeter, of the object?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: density.toString(),
      explanation: `Choice ${correctLetter} is correct. The formula for density is: $\\text{Density} = \\frac{\\text{Mass}}{\\text{Volume}}$. Substituting the given values: $\\text{Density} = \\frac{${mass} \\text{ grams}}{${volume} \\text{ cubic centimeters}} = ${density}$ grams per cubic centimeter. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

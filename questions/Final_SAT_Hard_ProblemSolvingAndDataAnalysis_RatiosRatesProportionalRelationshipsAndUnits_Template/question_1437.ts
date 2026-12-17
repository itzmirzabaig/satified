import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1437
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [edge: 2.00 cm, mass: 2.56 g, density: 0.32 g/cm³]
 * - Difficulty factors: [Density formula, cube volume, decimal division]
 * - Distractor patterns: [Fill-in-the-blank - accepts 0.32 or 8/25]
 * - Constraints: [Volume = 8 cm³, mass/volume = clean decimal]
 * - Question type: [Text→Fill-in-the-blank]
 * - Figure generation: [None - conceptual]
 */

export const generator_1437 = {
  metadata: {
    id: "1437",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate edge length (2.00 in original)
    const edgeLength = getRandomInt(2, 4); // 2, 3, or 4 cm
    
    // STEP 2: Calculate volume
    const volume = Math.pow(edgeLength, 3);
    
    // STEP 3: Draw the density in hundredths and build the mass from it, so
    // mass / volume is an exact decimal with at most 2 places.
    // Before, the density was one of only 4 values, the answer was given as a
    // fraction (8/25) while the explanation ended in 0.32, the stem repeated
    // itself ("samples from the trunk of each tree were taken from trees"), and
    // the explanation math (³, Mass/Volume) was plain text outside $...$.
    // Wood densities of about 0.30 to 0.90 grams per cubic centimeter are realistic.
    const densityHundredths = getRandomInt(30, 90);
    const massHundredths = densityHundredths * volume; // exact grams times 100
    const massText = (massHundredths / 100).toFixed(2);
    const densityText = String(densityHundredths / 100); // "0.32", "0.5"
    const correctAnswer = densityText;

    return {
      questionText: `To study the moisture content in a group of trees, samples were taken from the trunk of each tree and cut in the shape of a cube. The length of the edge of one of these cubes is ${edgeLength.toFixed(2)} centimeters. If this cube has a mass of ${massText} grams, what is the density of this cube, in grams per cubic centimeter?`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${correctAnswer}. The volume of a cube with an edge length of $${edgeLength}$ centimeters is $${edgeLength}^3 = ${volume}$ cubic centimeters. Density is mass divided by volume, so the density is $\\frac{${massText}}{${volume}} = ${densityText}$ grams per cubic centimeter.`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1436
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [edge: 3.000 cm, density: 0.230 g/cm³, mass: 6.21 g]
 * - Difficulty factors: [Density formula rearrangement, cube volume, precision handling]
 * - Distractor patterns: [Fill-in-the-blank - no distractors]
 * - Constraints: [3 decimal places in edge, 3 decimal places in density, 2 in answer]
 * - Question type: [Text→Fill-in-the-blank]
 * - Figure generation: [None - conceptual]
 */

export const generator_1436 = {
  metadata: {
    id: "1436",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before, the density was any 3 decimal value, so the mass was usually rounded
    // to 2 decimals but shown as exact (0.242 times 27 = 6.534 shown as = 6.53),
    // the density lost trailing zeros (0.23 instead of 0.230), and the
    // explanation used plain text math (³, ×) outside $...$. Now the density in
    // thousandths is drawn so that the mass has at most 2 decimals exactly
    // (thousandths times volume divisible by 10), the mass fits the 5 character
    // answer box, and all math is in $...$. Pumice densities are kept in a
    // realistic range (about 0.2 to 0.6 grams per cubic centimeter).
    const edgeLength = getRandomInt(2, 5); // 2, 3, 4, or 5 cm
    const volume = Math.pow(edgeLength, 3);
    let thousandths = 230;
    for (let guard = 0; guard < 200; guard++) {
      const t = getRandomInt(200, 600);
      if ((t * volume) % 10 === 0) { thousandths = t; break; }
    }
    if ((thousandths * volume) % 10 !== 0) thousandths = 250;
    const densityText = (thousandths / 1000).toFixed(3);

    // STEP 2: Mass in exact hundredths of a gram
    const massHundredths = (thousandths * volume) / 10;
    const massText = String(massHundredths / 100); // exact: at most 2 decimals, no trailing zeros
    const locations = getRandomInt(18, 40);

    return {
      questionText: `To study fluctuations in composition, samples of pumice were taken from ${locations} locations and cut in the shape of a cube. The length of the edge of one of these cubes is ${edgeLength.toFixed(3)} centimeters. This cube has a density of ${densityText} grams per cubic centimeter. What is the mass of this cube, in grams?`,
      figureCode: null,
      options: [],
      correctAnswer: massText,
      explanation: `The correct answer is ${massText}. The volume of a cube is the cube of its edge length, so the volume is $${edgeLength}^3 = ${volume}$ cubic centimeters. Density is mass divided by volume, so mass equals density times volume: $${densityText} \\times ${volume} = ${massText}$ grams.`
    };
  }
};

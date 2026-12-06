import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1267
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [surface areas: 58 and 1450, volume Y: 1250]
 * - Difficulty factors: [Similar solids, surface area ratio → linear scale → volume scale]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [Surface area ratio must be perfect square for clean scale factor]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_1267 = {
  metadata: {
    id: "1267",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate a clean scale factor
    // For similar solids: surface area ratio = k², volume ratio = k³
    // We need surface area ratio to be a perfect square
    const k = getRandomInt(3, 8); // Linear scale factor
    const kSquared = k * k; // Surface area ratio
    
    // STEP 2: Generate base surface area and calculate scaled
    // Keep numbers manageable but in similar range to original (58)
    const baseSurfaceArea = getRandomInt(20, 100);
    const scaledSurfaceArea = baseSurfaceArea * kSquared;
    
    // STEP 3: Calculate volumes
    // Before: X's volume went up to 200, so Y's volume reached 102,400 and the
    // answer could be 6 digits (too long to type), numbers of 1,000 or more had no
    // comma, and the explanation did not start with the answer. Now X's volume
    // stays small enough that the sum always fits in 5 characters.
    const baseVolume = getRandomInt(6, 60); // Volume of smaller prism
    const scaledVolume = baseVolume * k * k * k; // Volume of larger prism

    // STEP 4: Calculate answer
    const sumVolumes = baseVolume + scaledVolume;
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    return {
      questionText: `Right rectangular prism X is similar to right rectangular prism Y. The surface area of right rectangular prism X is $${fm(baseSurfaceArea)}$ square centimeters (cm²), and the surface area of right rectangular prism Y is $${fm(scaledSurfaceArea)}$ cm². The volume of right rectangular prism Y is $${fm(scaledVolume)}$ cubic centimeters (cm³). What is the sum of the volumes, in cm³, of right rectangular prism X and right rectangular prism Y?`,
      figureCode: null,
      options: [],
      correctAnswer: sumVolumes.toString(),
      explanation: `The correct answer is ${sumVolumes.toLocaleString('en-US')}. Since the prisms are similar, the ratio of their surface areas equals the square of the scale factor of their lengths. The ratio is $\\frac{${fm(scaledSurfaceArea)}}{${fm(baseSurfaceArea)}} = ${kSquared} = ${k}^2$, so each length of prism Y is ${k} times the corresponding length of prism X. The ratio of their volumes is the cube of that scale factor: $${k}^3 = ${fm(k * k * k)}$. Since the volume of prism Y is $${fm(scaledVolume)}$ cm³, the volume of prism X is $\\frac{${fm(scaledVolume)}}{${fm(k * k * k)}} = ${fm(baseVolume)}$ cm³. The sum of the volumes is $${fm(baseVolume)} + ${fm(scaledVolume)} = ${fm(sumVolumes)}$ cm³.`
    };
  }
};

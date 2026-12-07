import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1283
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 474552 (large perfect cube)]
 * - Difficulty factors: [Cube root calculation, surface area from side length]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [Volume must be perfect cube for integer side length]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_1283 = {
  metadata: {
    id: "1283",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate side length (will be cube rooted)
    // Original used 78³ = 474552
    const sideLength = getRandomInt(50, 99); // Double digit for difficulty
    
    // STEP 2: Calculate volume (perfect cube)
    const volume = sideLength * sideLength * sideLength;
    
    // STEP 3: Calculate surface area
    const faceArea = sideLength * sideLength;
    const surfaceArea = 6 * faceArea;
    
    // Before: numbers of 1,000 or more were printed inside math with bare
    // commas, the explanation used a times sign, did not start with the answer,
    // and used s without defining it.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');

    return {
      questionText: `A cube has a volume of $${mfmt(volume)}$ cubic units. What is the surface area, in square units, of the cube?`,
      figureCode: null,
      options: [],
      correctAnswer: surfaceArea.toString(),
      explanation: `The correct answer is ${fmt(surfaceArea)}. The volume of a cube with edge length $s$ is $s^3$, so $s^3 = ${mfmt(volume)}$ and $s = \\sqrt[3]{${mfmt(volume)}} = ${sideLength}$. Each face is a square with area $${sideLength}^2 = ${mfmt(faceArea)}$ square units, and a cube has 6 faces, so the surface area is $6(${mfmt(faceArea)}) = ${mfmt(surfaceArea)}$ square units.`
    };
  }
};

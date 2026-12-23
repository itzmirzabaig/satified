import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 841
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [edge length: 29 (double-digit)]
 * - Difficulty factors: [Surface area calculation, open-top box (5 faces)]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Must be perfect square for clean calculation, 5 faces not 6]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_841 = {
  metadata: {
    id: "841",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },
  
  // Fixed (Q1312): the explanation did not start with "The correct answer is N.", wrote ² and ×
  // as plain text outside math, printed areas of 1,000 or more with no commas, and every draw
  // asked for the surface area in inches. Now it asks for the surface area (given the edge) or
  // the edge length (given the surface area), the unit varies, numbers of 1,000+ get commas, and
  // every value in the explanation is typeset.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original uses 29, so use double-digit numbers 20-40
    const edgeLength = getRandomInt(20, 40);
    const unit = getRandomElement(['inches', 'centimeters']);
    const askArea = getRandomInt(0, 1) === 1;

    // STEP 2: Calculate derived values (exact by construction)
    const faceArea = edgeLength * edgeLength; // s^2
    const totalSurfaceArea = 5 * faceArea; // 5 faces (no lid)
    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');

    const facesNote = `The exterior surface area of a figure is the sum of the areas of all its faces. Since the box does not have a lid and each side is a square, the box consists of $5$ congruent square faces.`;

    if (askArea) {
      // STEP 3: Build question text
      const questionText = `The length of each edge of a box is ${edgeLength} ${unit}. Each side of the box is in the shape of a square. The box does not have a lid. What is the exterior surface area, in square ${unit}, of this box without a lid?`;
      return {
        questionText: questionText,
        figureCode: null,
        options: [],
        correctAnswer: totalSurfaceArea.toString(),
        explanation: `The correct answer is ${fmt(totalSurfaceArea)}. ${facesNote} The area of each square face is $${edgeLength}^2 = ${mfmt(faceArea)}$ square ${unit}. Therefore, the total exterior surface area is $5(${mfmt(faceArea)}) = ${mfmt(totalSurfaceArea)}$ square ${unit}.`
      };
    }

    const questionText = `Each side of a box is in the shape of a square, and all the edges of the box have the same length. The box does not have a lid. The exterior surface area of this box without a lid is ${fmt(totalSurfaceArea)} square ${unit}. What is the length, in ${unit}, of each edge of the box?`;
    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: edgeLength.toString(),
      explanation: `The correct answer is ${edgeLength}. ${facesNote} If each edge has length $s$, each face has area $s^2$, so the exterior surface area is $5s^2$. Setting $5s^2 = ${mfmt(totalSurfaceArea)}$ and dividing both sides by $5$ gives $s^2 = ${mfmt(faceArea)}$. Since $s$ is a length, it is positive, so $s = \\sqrt{${mfmt(faceArea)}} = ${edgeLength}$ ${unit}.`
    };
  }
};

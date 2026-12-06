import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1270
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [surface area: 54]
 * - Difficulty factors: [Surface area to volume, cube formulas]
 * - Distractor patterns: [A: 18 (6×3), B: 27 (correct), C: 36 (6²), D: 81 (9²)]
 * - Constraints: [SA must be divisible by 6 for integer side]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1270 = {
  metadata: {
    id: "1270",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate side length. Note s = 6 is excluded because a cube of
    // side 6 has surface area (6·6² = 216) equal to its volume (6³ = 216),
    // which would make the "gave surface area instead of volume" distractor
    // collide with the correct answer. Every other side length keeps all four
    // options distinct (verified over the range).
    let side = getRandomInt(3, 8);
    let guard = 0;
    while (side === 6 && guard++ < 50) side = getRandomInt(3, 8);

    // STEP 2: Calculate surface area and volume.
    const surfaceArea = 6 * side * side; // 6s²
    const volume = side * side * side; // s³

    // STEP 3: Create distractors.
    // Before: one wrong choice was 6s ("multiplies the side length by six"), which
    // is not a step anyone takes toward the volume, reasons did not start with the
    // value, and s^4 of 1,000 or more (2401, 4096) was shown without a comma. Now
    // that choice is s^2, the area of one face (stopping one step early), and
    // numbers of 1,000 or more use commas. All four values are distinct for
    // s in 3..8 with s = 6 excluded.
    const faceArea = side * side;                       // s^2: stopped at the area of one face
    const distractorSurface = surfaceArea;              // reported the surface area instead of the volume
    const distractorPower = faceArea * faceArea;        // (s^2)^2 = s^4: squared the face area
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(volume), isCorrect: true, reason: '' },
      { text: fmt(faceArea), isCorrect: false, reason: `${fmt(faceArea)} is $s^2$, the area of one face of the cube, not its volume` },
      { text: fmt(distractorSurface), isCorrect: false, reason: `${fmt(distractorSurface)} is the surface area of the cube, not its volume` },
      { text: fmt(distractorPower), isCorrect: false, reason: `${fmt(distractorPower)} is $(s^2)^2 = ${fm(faceArea)}^2$, the result of squaring the area of one face instead of multiplying it by the side length` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A cube has a surface area of $${fm(surfaceArea)}$ square meters. What is the volume, in cubic meters, of the cube?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A cube has 6 congruent square faces, so its surface area is $6s^2$, where $s$ is the length of an edge. Setting $6s^2 = ${fm(surfaceArea)}$ gives $s^2 = ${fm(faceArea)}$, so $s = ${side}$. The volume of the cube is $s^3 = ${side}^3 = ${fm(volume)}$ cubic meters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

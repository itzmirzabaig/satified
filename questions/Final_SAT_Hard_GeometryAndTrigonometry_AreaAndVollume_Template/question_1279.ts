import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1279
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [length: 28, width: 15, height: 16]
 * - Difficulty factors: [Surface area of rectangular prism, 6 faces calculation]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [Must calculate all 3 pairs of faces]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_1279 = {
  metadata: {
    id: "1279",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate dimensions (double-digit like original)
    const length = getRandomInt(20, 40);
    const width = getRandomInt(10, 25);
    const height = getRandomInt(12, 30);
    
    // STEP 2: Calculate surface area
    // SA = 2(lw + lh + wh)
    const face1 = length * width;
    const face2 = length * height;
    const face3 = width * height;
    const surfaceArea = 2 * (face1 + face2 + face3);

    // Before: the explanation was one long math line that did not start with
    // the answer, used l, w and h without defining them, and printed sums of
    // 1,000 or more inside math with no comma. Now it is written in sentences.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');
    const faceSum = face1 + face2 + face3;

    return {
      questionText: `A right rectangular prism has a length of $${length}$ centimeters (cm), a width of $${width}$ cm, and a height of $${height}$ cm. What is the surface area, in cm², of the right rectangular prism?`,
      figureCode: null,
      options: [],
      correctAnswer: surfaceArea.toString(),
      explanation: `The correct answer is ${fmt(surfaceArea)}. A right rectangular prism has 6 faces that come in 3 pairs of identical rectangles. With length $l$, width $w$, and height $h$, the surface area is $2(lw + lh + wh)$. The three different faces have areas $(${length})(${width}) = ${mfmt(face1)}$, $(${length})(${height}) = ${mfmt(face2)}$, and $(${width})(${height}) = ${mfmt(face3)}$ square centimeters. Their sum is $${mfmt(face1)} + ${mfmt(face2)} + ${mfmt(face3)} = ${mfmt(faceSum)}$, so the surface area is $2(${mfmt(faceSum)}) = ${mfmt(surfaceArea)}$ square centimeters.`
    };
  }
};

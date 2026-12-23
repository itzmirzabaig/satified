import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 886
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scale factor: 2-4, side length: 10-30]
 * - Difficulty factors: [Similar triangles, scale factor application]
 * - Distractor patterns: [A: subtracted scale, B: no change (scale 1), C: added scale]
 * - Constraints: [XY = 2 * AB]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [null]
 */

export const generator_886 = {
  metadata: {
    id: "886",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the explanation wrote \\\\leftrightarrow and \\\\times (a double
    // backslash at runtime, so the TeX broke), the scale factor sat outside math,
    // two wrong choices were AB minus or plus the scale factor and one was AB itself
    // (no real slip, reasons naming no values), the stem said "measure of side",
    // and it always asked for XY from AB. Now any pair of corresponding sides is
    // used, the given side can be in either triangle (multiply or divide by the
    // scale factor), and the wrong choices are real slips: using the inverse
    // operation, adding or subtracting the scale factor, and using the square of
    // the scale factor (the area ratio). Values stay whole numbers by construction.
    const pairs: [string, string][] = [["AB", "XY"], ["BC", "YZ"], ["AC", "XZ"]];
    let k = 2, small = 0, large = 0, up = true, pair: [string, string] = pairs[0];
    let correct = 0;
    let wrong: { value: number; reason: string }[] = [];
    do {
      k = getRandomInt(2, 4);
      const m = getRandomInt(2, 9);
      small = k * m;      // side in ABC; a multiple of k so every slip is a whole number
      large = k * small;  // corresponding side in XYZ
      up = getRandomElement([true, false]);
      pair = getRandomElement(pairs);
      if (up) {
        // Given the side of ABC, find the side of XYZ: multiply by k.
        correct = large;
        wrong = [
          { value: small / k, reason: `$${small / k}$ is $${small}$ divided by $${k}$; the sides of triangle $XYZ$ are longer, so multiply by the scale factor instead of dividing` },
          { value: small + k, reason: `$${small + k}$ is $${small} + ${k}$; the scale factor multiplies each side length rather than adding to it` },
          { value: k * k * small, reason: `$${k * k * small}$ is $${k * k} \\times ${small}$, using the square of the scale factor, which is the ratio of the areas, not of the side lengths` }
        ];
      } else {
        // Given the side of XYZ, find the side of ABC: divide by k.
        correct = small;
        wrong = [
          { value: k * large, reason: `$${k * large}$ is $${k} \\times ${large}$; the sides of triangle $ABC$ are shorter, so divide by the scale factor instead of multiplying` },
          { value: large - k, reason: `$${large - k}$ is $${large} - ${k}$; the scale factor divides each side length rather than being subtracted from it` },
          { value: large / (k * k), reason: `$${large / (k * k)}$ is $${large}$ divided by $${k * k}$, using the square of the scale factor, which is the ratio of the areas, not of the side lengths` }
        ];
      }
      // m === k would make a side equal k squared and a wrong choice equal k,
      // which reads confusingly (for example 81 = 9 times 9 with k = 3), so redraw.
      if (m === k) correct = wrong[0].value;
    } while (new Set([correct, ...wrong.map(w => w.value)]).size !== 4);

    const [sideABC, sideXYZ] = pair;
    const givenSide = up ? sideABC : sideXYZ;
    const givenLen = up ? small : large;
    const askedSide = up ? sideXYZ : sideABC;

    const optionsData = shuffle([
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: `$${w.value}$`, isCorrect: false, reason: w.reason }))
    ]);
    const shuffledOptions = optionsData.map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const step = up
      ? `Each side of triangle $XYZ$ is $${k}$ times its corresponding side in triangle $ABC$, so $${sideXYZ} = ${k} \\times ${sideABC} = ${k} \\times ${small} = ${large}$.`
      : `Each side of triangle $XYZ$ is $${k}$ times its corresponding side in triangle $ABC$, so $${sideXYZ} = ${k} \\times ${sideABC}$. Then $${large} = ${k} \\times ${sideABC}$, and dividing both sides by $${k}$ gives $${sideABC} = ${small}$.`;

    return {
      questionText: `Triangle $ABC$ is similar to triangle $XYZ$, such that $A$, $B$, and $C$ correspond to $X$, $Y$, and $Z$, respectively. The length of each side of triangle $XYZ$ is $${k}$ times the length of its corresponding side in triangle $ABC$. The length of side $${givenSide}$ is $${givenLen}$. What is the length of side $${askedSide}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${correct}$`,
      explanation: `Choice ${correctOption.letter} is correct. Since $A$, $B$, and $C$ correspond to $X$, $Y$, and $Z$, respectively, side $${sideABC}$ corresponds to side $${sideXYZ}$. ${step} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1274
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scale factor: 6, area ABCD: 54]
 * - Difficulty factors: [Similar rectangles, large scale factor makes numbers big]
 * - Distractor patterns: [A: 9 (dividing), B: 36 (just scale factor squared), C: 324 (linear scaling), D: 1944 (correct)]
 * - Constraints: [Area calculation with large numbers]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1274 = {
  metadata: {
    id: "1274",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate scale factor and base area.
    // Force baseArea to be an exact multiple of scaleFactor so the "divides
    // instead of multiplies" distractor is a clean integer, then guard that
    // all four values are pairwise distinct. The only collision across the
    // range is A (a/k) == B (k^2) when a/k lands in [16, 64]; a bounded retry
    // keeps the intended distractor structure.
    let scaleFactor = getRandomInt(4, 8);
    let baseArea = getRandomInt(5, 14) * scaleFactor; // multiple of k, spans ~20..112
    let tries = 0;
    while (tries++ < 50) {
      const correct = baseArea * scaleFactor * scaleFactor;
      const dA = baseArea / scaleFactor;   // dividing
      const dB = scaleFactor * scaleFactor; // scale factor squared only
      const dC = baseArea * scaleFactor;    // linear scaling
      if (new Set([correct, dA, dB, dC]).size === 4) break;
      scaleFactor = getRandomInt(4, 8);
      baseArea = getRandomInt(5, 14) * scaleFactor;
    }

    // STEP 2: Calculate scaled area
    const scaledArea = baseArea * scaleFactor * scaleFactor;
    const areaFactor = scaleFactor * scaleFactor;

    // STEP 3: Create distractors
    const distractorA = baseArea / scaleFactor;   // Dividing instead of multiplying
    const distractorB = scaleFactor * scaleFactor; // Just the scale factor squared
    const distractorC = baseArea * scaleFactor;    // Linear scaling

    const correctText = scaledArea.toLocaleString('en-US');

    // Before: the wrong-choice reasons never named the value they explained,
    // the explanation used a times sign, and an area of 1,000 or more was
    // printed inside math with a bare comma. Now each option carries a reason
    // that starts with its value, and math commas are written {,}.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');
    const optionsData = [
      { text: fmt(distractorA), isCorrect: false, reason: `${fmt(distractorA)} is the result of dividing the area ${baseArea} by the scale factor ${scaleFactor} instead of multiplying it by $${scaleFactor}^2$` },
      { text: fmt(distractorB), isCorrect: false, reason: `${fmt(distractorB)} is the area scale factor $${scaleFactor}^2$ itself, without multiplying it by the area of $ABCD$` },
      { text: fmt(distractorC), isCorrect: false, reason: `${fmt(distractorC)} is the result of multiplying the area by the scale factor ${scaleFactor} instead of by its square, ${areaFactor}` },
      { text: correctText, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Rectangles $ABCD$ and $EFGH$ are similar. The length of each side of $EFGH$ is $${scaleFactor}$ times the length of the corresponding side of $ABCD$. The area of $ABCD$ is $${baseArea}$ square units. What is the area, in square units, of $EFGH$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. For similar figures, the ratio of the areas is the square of the ratio of the corresponding side lengths. Each side of $EFGH$ is ${scaleFactor} times the corresponding side of $ABCD$, so the area of $EFGH$ is $${scaleFactor}^2 = ${areaFactor}$ times the area of $ABCD$: $${baseArea}(${areaFactor}) = ${mfmt(scaledArea)}$ square units. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

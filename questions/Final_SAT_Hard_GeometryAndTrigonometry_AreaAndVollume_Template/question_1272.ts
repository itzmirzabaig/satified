import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1272
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [areas: 648 and 72, longest side: 36]
 * - Difficulty factors: [Similar rectangles, area ratio = (linear ratio)²]
 * - Distractor patterns: [scaled wrong direction, area ratio as length, larger rectangle's side]
 * - Constraints: [Area ratio must be perfect square for clean answer]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 *
 * REBUILD NOTE: answer-first construction. The EFGH longest side is chosen as a
 * clean integer first; every other quantity (larger side, both areas, all
 * distractors) is an integer multiple of it, so no draw can produce a float
 * artifact. Distractors are guarded for distinctness with a bounded retry, and
 * each distractor's explanation is keyed to its post-shuffle letter by role.
 */

export const generator_1272 = {
  metadata: {
    id: "1272",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: one wrong choice was the area ratio itself used as a length (25),
    // which is not a step toward the answer, its reason printed a stray times
    // sign, reasons did not start with the value, areas of 1,000 or more (2400)
    // had no comma, and the stem used the odd labels A_ABCD and ell. Now that
    // choice is the given side divided by the area ratio instead of its square
    // root (a real slip), each option carries its own reason, and math numbers
    // use {,}.
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Linear scale factor k between ABCD (larger) and EFGH (smaller).
    const scaleFactor = getRandomInt(2, 5);
    const areaRatio = scaleFactor * scaleFactor;

    // EFGH's longest side is a multiple of k so that dividing ABCD's side by
    // k^2 (the slip) is still a whole number.
    // The multiple m is never k itself, otherwise the answer would equal the area
    // ratio k^2 and the slip s/k would equal the side ratio k.
    let m = getRandomInt(2, 6);
    while (m === scaleFactor) m = getRandomInt(2, 6);
    const smallerLongestSide = scaleFactor * m;
    const largerLongestSide = smallerLongestSide * scaleFactor;

    const smallerArea = getRandomInt(30, 100);
    const largerArea = smallerArea * areaRatio;

    // s, s*k^2, s/k and s*k are distinct for k >= 2.
    const scaledWrongWay = largerLongestSide * scaleFactor;      // multiplied by k instead of dividing
    const dividedByAreaRatio = largerLongestSide / areaRatio;    // divided by k^2 instead of k

    const optionsData = [
      { text: `${smallerLongestSide}`, isCorrect: true, reason: '' },
      { text: `${scaledWrongWay}`, isCorrect: false, reason: `${scaledWrongWay} is the result of multiplying ${largerLongestSide} by ${scaleFactor} instead of dividing, which would make the smaller rectangle's side longer than the larger rectangle's side` },
      { text: `${dividedByAreaRatio}`, isCorrect: false, reason: `${dividedByAreaRatio} is the result of dividing ${largerLongestSide} by the ratio of the areas, ${areaRatio}, instead of by the ratio of the side lengths, $\\sqrt{${areaRatio}} = ${scaleFactor}$` },
      { text: `${largerLongestSide}`, isCorrect: false, reason: `${largerLongestSide} is the length of the longest side of rectangle $ABCD$, not rectangle $EFGH$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Rectangle $ABCD$ is similar to rectangle $EFGH$. The area of rectangle $ABCD$ is $${fm(largerArea)}$ square inches, and the area of rectangle $EFGH$ is $${smallerArea}$ square inches. The length of the longest side of rectangle $ABCD$ is $${largerLongestSide}$ inches. What is the length, in inches, of the longest side of rectangle $EFGH$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. For similar figures, the ratio of the areas is the square of the ratio of the corresponding side lengths. The ratio of the area of $ABCD$ to the area of $EFGH$ is $\\frac{${fm(largerArea)}}{${smallerArea}} = ${areaRatio}$, so the ratio of the corresponding side lengths is $\\sqrt{${areaRatio}} = ${scaleFactor}$. Each side of $ABCD$ is ${scaleFactor} times as long as the corresponding side of $EFGH$, so the longest side of $EFGH$ is $\\frac{${largerLongestSide}}{${scaleFactor}} = ${smallerLongestSide}$ inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

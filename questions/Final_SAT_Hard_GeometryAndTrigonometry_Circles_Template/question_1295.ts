import { getRandomInt, getRandomElement, shuffle, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1295
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: double digit (20, 16), constant: -20]
 * - Difficulty factors: [Completing the square with larger numbers]
 * - Distractor patterns: [Sign errors on center, using raw coefficients]
 * - Constraints: [Must complete square correctly]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1295 = {
  metadata: {
    id: "1295",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the center was always in Quadrant III, the choices were plain text
    // like (-5, -8) instead of math, and the reasons used B and C, which the stem
    // never defined. Now each center coordinate gets a random sign, choices are in
    // math, and each reason names its point and the slip that produces it.
    // STEP 1: Generate center coordinates with random signs, sizes in [5, 15].
    const a = getRandomInt(5, 15);
    const b = getRandomInt(5, 15);
    const h = getRandomElement([-1, 1]) * a; // center x
    const k = getRandomElement([-1, 1]) * b; // center y

    // STEP 2: Generate radius.
    const r = getRandomInt(5, 15);

    // STEP 3: Build the general form x^2 + Bx + y^2 + Cy = rightSide.
    // From (x - h)^2 + (y - k)^2 = r^2:
    //   x^2 - 2hx + h^2 + y^2 - 2ky + k^2 = r^2
    //   x^2 + (-2h)x + y^2 + (-2k)y = r^2 - h^2 - k^2
    const B = -2 * h; // coefficient of x = 2a (positive, in [10, 30])
    const C = -2 * k; // coefficient of y = 2b (positive, in [10, 30])
    const rightSide = r * r - h * h - k * k;

    const pt = (x: number, y: number) => `(${x}, ${y})`;
    const correctText = `$${pt(h, k)}$`;
    // Linear terms as they appear in the equation, e.g. "+ 10x" or "- 10x".
    const lin = (c: number, v: string) => `${c < 0 ? '-' : '+'} ${Math.abs(c)}${v}`;
    // Factored binomials, e.g. (x + 5) when h = -5.
    const bin = (v: string, c: number) => `(${v} ${c < 0 ? '+' : '-'} ${Math.abs(c)})`;

    // STEP 4: Build distractors from common completing-the-square errors.
    // Each is distinct from the correct answer and from the others for all
    // a, b >= 5 (proof: any two of (+-a,+-b),(+-2a,+-2b) coincide only if a=0).
    //  - Sign error: halves the coefficients but keeps their signs -> (-h, -k).
    //  - Not halved, sign reversed: (-B, -C) = (2h, 2k).
    //  - Coefficients read directly: (B, C).
    const distractorSign = { text: `$${pt(-h, -k)}$`, isCorrect: false,
      reason: `$${pt(-h, -k)}$ is half of each coefficient, $${B}$ and $${C}$, with its sign kept; the equation $${bin('x', h)}^2 + ${bin('y', k)}^2 = ${r * r}$ has the form $(x - h)^2 + (y - k)^2 = r^2$ with $h = ${h}$ and $k = ${k}$, so the signs must be reversed` };
    const distractorRaw = { text: `$${pt(-B, -C)}$`, isCorrect: false,
      reason: `$${pt(-B, -C)}$ reverses the signs of the coefficients $${B}$ and $${C}$ but does not take half of them` };
    const distractorRawSign = { text: `$${pt(B, C)}$`, isCorrect: false,
      reason: `$${pt(B, C)}$ uses the coefficients $${B}$ and $${C}$ of $x$ and $y$ directly, without taking half of them and without reversing their signs` };

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      distractorSign,
      distractorRaw,
      distractorRawSign
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Factored form uses (x - h) with h negative -> (x + a).
    const xHalf = B / 2; // = a
    const yHalf = C / 2; // = b

    const distractorExplanations = incorrectOptions
      .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    return {
      questionText: `The equation $x^2 ${lin(B, 'x')} + y^2 ${lin(C, 'y')} = ${rightSide}$ defines a circle in the $xy$-plane. What are the coordinates of the center of the circle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. Rewrite the equation in the standard form $(x - h)^2 + (y - k)^2 = r^2$, where $(h, k)$ is the center, by completing the square. For $x$, take half of $${B}$ to get $${xHalf}$ and square it to get $${xHalf * xHalf}$. For $y$, take half of $${C}$ to get $${yHalf}$ and square it to get $${yHalf * yHalf}$. Adding these to both sides gives $x^2 ${lin(B, 'x')} + ${xHalf * xHalf} + y^2 ${lin(C, 'y')} + ${yHalf * yHalf} = ${rightSide} + ${xHalf * xHalf} + ${yHalf * yHalf}$, which is $${bin('x', h)}^2 + ${bin('y', k)}^2 = ${r * r}$. Comparing with $(x - h)^2 + (y - k)^2 = r^2$ gives $h = ${h}$ and $k = ${k}$, so the center is $${pt(h, k)}$. ${distractorExplanations}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 864
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (-4, 5), point: (-8, 8), radius²: 25 (perfect square)]
 * - Difficulty factors: [Calculating radius from center and point, distance formula]
 * - Distractor patterns: [A=wrong signs and wrong radius, B=correct signs but radius not squared, C=wrong signs but correct radius squared, D=correct]
 * - Constraints: [Must calculate distance properly, radius² must be perfect square for clean answer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_864 = {
  metadata: {
    id: "864",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1335): wrong choices used "incorrect;" with reasons that named no values; the
  // explanation called the squared distance "the distance"; and the center was always in the
  // second quadrant (negative x, positive y). Now the center's signs vary, the explanation names
  // r^2 as the square of the distance, and each wrong choice is a real slip (radius not squared,
  // signs of the center not switched, or both) whose reason names its values.
  generate: (): QuestionData => {
    // STEP 1: Center with nonzero coordinates of either sign (magnitudes 2 to 8, as in the original)
    const sign = () => (getRandomInt(0, 1) === 1 ? 1 : -1);
    const h = sign() * getRandomInt(2, 8);
    const k = sign() * getRandomInt(2, 8);

    // STEP 2: A point on the circle at a Pythagorean offset, so r^2 is a perfect square
    const triple = getRandomElement([
      { a: 3, b: 4, c: 5 },
      { a: 6, b: 8, c: 10 },
      { a: 5, b: 12, c: 13 },
      { a: 8, b: 15, c: 17 },
    ]);
    const swap = getRandomInt(0, 1) === 1;
    const dx = (swap ? triple.b : triple.a) * sign();
    const dy = (swap ? triple.a : triple.b) * sign();
    const pointX = h + dx;
    const pointY = k + dy;
    const r = triple.c;
    const rSquared = r * r;

    // STEP 3: Equation strings. (x - h) becomes "x + 4" when h = -4 and "x - 4" when h = 4.
    const term = (v: string, c: number) => (c > 0 ? `(${v} - ${c})` : `(${v} + ${-c})`);
    const eq = (cx: number, cy: number, rhs: number) => `$${term('x', cx)}^2 + ${term('y', cy)}^2 = ${rhs}$`;
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    const optionsData = [
      { text: eq(h, k, rSquared), isCorrect: true, reason: '' },
      { text: eq(h, k, r), isCorrect: false,
        reason: `this equation has the correct center, but it sets the sum equal to $${r}$, the radius, instead of $${rSquared}$, the square of the radius` },
      { text: eq(-h, -k, rSquared), isCorrect: false,
        reason: `this equation represents a circle with center $(${-h}, ${-k})$, not $(${h}, ${k})$, which comes from keeping the signs of the center's coordinates inside the parentheses instead of switching them` },
      { text: eq(-h, -k, r), isCorrect: false,
        reason: `this equation represents a circle with center $(${-h}, ${-k})$ and radius $\\sqrt{${r}}$, which comes from keeping the signs of the center's coordinates and using the radius, $${r}$, instead of its square, $${rSquared}$` },
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = `An equation of a circle in the $xy$-plane with center $(h, k)$ and radius $r$ is $(x - h)^2 + (y - k)^2 = r^2$. The center is $(${h}, ${k})$, so $h = ${h}$ and $k = ${k}$. Since the point $(${pointX}, ${pointY})$ lies on the circle, $r^2$ is the square of the distance from the center to this point: $r^2 = (${pointX} - ${par(h)})^2 + (${pointY} - ${par(k)})^2 = ${par(dx)}^2 + ${par(dy)}^2 = ${dx * dx} + ${dy * dy} = ${rSquared}$. Substituting gives $(x - ${par(h)})^2 + (y - ${par(k)})^2 = ${rSquared}$${h < 0 || k < 0 ? `, which is ${eq(h, k, rSquared)}` : ''}.`;

    // STEP 5: Return question data
    return {
      questionText: `A circle in the $xy$-plane has its center at $(${h}, ${k})$, and the point $(${pointX}, ${pointY})$ lies on the circle. Which equation represents this circle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

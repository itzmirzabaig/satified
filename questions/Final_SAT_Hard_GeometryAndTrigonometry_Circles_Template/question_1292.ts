import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1292
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (16, 17), radius: 7k]
 * - Difficulty factors: [Symbolic radius, squaring coefficient]
 * - Distractor patterns: [Forgetting to square k, wrong coefficient]
 * - Constraints: [(7k)² = 49k²]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1292 = {
  metadata: {
    id: "1292",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the center was (h, k) with k a number such as 12, while the radius
    // was "7k", so k meant two different things; the stem asked "Which equation"
    // but the choices were only right sides like 49k^2. Now the center uses plain
    // numbers, k is a positive constant used only in the radius, and every choice
    // is a full equation. The wrong choices are the real slips of the original
    // SAT item: flipping the signs of the center and not squaring the radius.
    const cx = getRandomInt(10, 20);
    const cy = getRandomInt(10, 20);
    const coeff = getRandomInt(3, 9);
    const rSq = coeff * coeff;

    const eq = (sign: '-' | '+', right: string) =>
      `$(x ${sign} ${cx})^2 + (y ${sign} ${cy})^2 = ${right}$`;

    const optionsData = [
      { text: eq('-', `${rSq}k^2`), isCorrect: true, reason: '' },
      { text: eq('-', `${coeff}k`), isCorrect: false, reason: `this equation sets the left side equal to the radius, $${coeff}k$, instead of the square of the radius, $(${coeff}k)^2 = ${rSq}k^2$` },
      { text: eq('+', `${rSq}k^2`), isCorrect: false, reason: `this equation uses $x + ${cx}$ and $y + ${cy}$, which describes a circle with center $(-${cx}, -${cy})$, not $(${cx}, ${cy})$` },
      { text: eq('+', `${coeff}k`), isCorrect: false, reason: `this equation describes a center of $(-${cx}, -${cy})$ instead of $(${cx}, ${cy})$, and it uses the radius, $${coeff}k$, instead of its square, $${rSq}k^2$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A circle in the $xy$-plane has its center at $(${cx}, ${cy})$ and has a radius of $${coeff}k$, where $k$ is a positive constant. Which equation represents this circle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. A circle in the $xy$-plane with center $(a, b)$ and radius $r$ can be defined by the equation $(x - a)^2 + (y - b)^2 = r^2$. Here the center is $(${cx}, ${cy})$, so $a = ${cx}$ and $b = ${cy}$, and the radius is $r = ${coeff}k$, so $r^2 = (${coeff}k)^2 = ${rSq}k^2$. Substituting gives $(x - ${cx})^2 + (y - ${cy})^2 = ${rSq}k^2$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 699
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 7, 7, total: 840, b: 71]
 * - Difficulty factors: [Substitution and solving linear equation]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [g must be positive integer]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_699 = {
  metadata: {
    id: "699",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  // Fixed: the stem said "an 840-square-inch" project (wrong article for numbers like 240, and a
  // hyphenated compound), called the artist "he" with no introduction, showed totals of 1,000 or
  // more without a comma, used \( \) math that the site does not render, and always asked for
  // the green tiles. Now the project "covers N square inches", the artist stays "the artist",
  // numbers of 1,000 or more get commas, math uses $...$, and it asks for green or blue tiles.
  generate: (): QuestionData => {
    // STEP 1: Generate parameters. Each tile covers `coef` square inches, so
    // coef*g + coef*b = total, which means g + b = sum.
    const coef = getRandomInt(2, 12);
    const sum = getRandomInt(80, 150);
    const total = coef * sum;
    const bVal = getRandomInt(20, sum - 20);
    const gVal = sum - bVal;

    // Ask for either color (before, it always asked for green).
    const askGreen = getRandomElement([true, false]);
    const known = askGreen ? bVal : gVal;
    const answer = askGreen ? gVal : bVal;
    const knownColor = askGreen ? 'blue' : 'green';
    const askColor = askGreen ? 'green' : 'blue';
    const knownVar = askGreen ? 'b' : 'g';
    const askVar = askGreen ? 'g' : 'b';

    // Commas: plain text uses toLocaleString, math uses {,}.
    const fmtT = (n: number) => n.toLocaleString('en-US');
    const fmtM = (n: number) => fmtT(n).replace(/,/g, '{,}');

    const equation = `${coef}g + ${coef}b = ${fmtM(total)}`;
    const substituted = askGreen
      ? `${coef}g + ${coef}(${known}) = ${fmtM(total)}`
      : `${coef}(${known}) + ${coef}b = ${fmtM(total)}`;
    const simplified = askGreen
      ? `${coef}g + ${fmtM(coef * known)} = ${fmtM(total)}`
      : `${fmtM(coef * known)} + ${coef}b = ${fmtM(total)}`;

    return {
      questionText: `The equation $${equation}$ represents the number of blue tiles, $b$, and the number of green tiles, $g$, an artist needs for a tile project that covers ${fmtT(total)} square inches. The artist needs ${known} ${knownColor} tiles for the project. How many ${askColor} tiles does the artist need?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. It's given that the equation $${equation}$ represents the number of blue tiles, $b$, and the number of green tiles, $g$, the artist needs for the project. It's also given that the artist needs ${known} ${knownColor} tiles. Substituting $${known}$ for $${knownVar}$ in the equation yields $${substituted}$, or $${simplified}$. Subtracting $${fmtM(coef * known)}$ from both sides of this equation yields $${coef}${askVar} = ${fmtM(total - coef * known)}$. Dividing both sides of this equation by $${coef}$ yields $${askVar} = ${answer}$. Therefore, the artist needs ${answer} ${askColor} tiles for the project.`
    };
  }
};

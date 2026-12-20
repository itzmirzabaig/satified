import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 690
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [perimeters sum: 63, coefficients: 3, 6]
 * - Difficulty factors: [Interpreting coefficient in geometric context]
 * - Distractor patterns: [Confusing number of sides with side length]
 * - Constraints: [Clear interpretation]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_690 = {
  metadata: {
    id: "690",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: no wrong choice had a reason, it always asked about the coefficient of y
    // (figure B), x and y were plain text instead of math, and the total was drawn on
    // its own, so the equation often had no whole number solution (for example
    // 6x + 9y = 79 cannot hold for whole numbers of sides). Now the numbers of sides are
    // drawn first and the total is built from them, the question asks about either
    // coefficient, and each wrong choice has a reason that names its value and the slip.

    // STEP 1: Generate parameters.
    // sideA, sideB are the per-side lengths (the equation's coefficients); keep them
    // distinct so the asked-for coefficient points to one figure only.
    const sideA = getRandomInt(2, 9);
    let sideB = getRandomInt(2, 9);
    let guard = 0;
    while (sideB === sideA && guard++ < 50) sideB = getRandomInt(2, 9);
    if (sideB === sideA) sideB = sideA === 9 ? 8 : sideA + 1; // deterministic fallback
    // Numbers of sides (at least 3 for a polygon); the total is built from them so the
    // situation really happens.
    const sidesA = getRandomInt(3, 10);
    const sidesB = getRandomInt(3, 10);
    const sum = sideA * sidesA + sideB * sidesB;

    // STEP 2: Pick which coefficient to ask about.
    const askB = Math.random() < 0.5;
    const coef = askB ? sideB : sideA;
    const fig = askB ? 'B' : 'A';
    const other = askB ? 'A' : 'B';
    const v = askB ? '$y$' : '$x$';
    const otherCoef = askB ? sideA : sideB;

    // STEP 3: Options. Distractors swap "side length" <-> "number of sides" and A <-> B.
    const optionsData = [
      { text: `Each side of figure ${fig} has a length of ${coef} inches.`, isCorrect: true, reason: '' },
      { text: `The number of sides of figure ${fig} is ${coef}.`, isCorrect: false,
        reason: `$${coef}$ multiplies ${v}, which is already the number of sides of figure ${fig}, so this mixes up the length of each side with the number of sides` },
      { text: `Each side of figure ${other} has a length of ${coef} inches.`, isCorrect: false,
        reason: `$${coef}$ multiplies ${v}, the number of sides of figure ${fig}, so it describes figure ${fig}, not figure ${other}; each side of figure ${other} has a length of $${otherCoef}$ inches` },
      { text: `The number of sides of figure ${other} is ${coef}.`, isCorrect: false,
        reason: `$${coef}$ is a side length of figure ${fig}, not a count of sides, and the number of sides of figure ${other} is the variable ${askB ? '$x$' : '$y$'}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `Figure A and figure B are both regular polygons. The sum of the perimeter of figure A and the perimeter of figure B is ${sum} inches. The equation $${sideA}x + ${sideB}y = ${sum}$ represents this situation, where $x$ is the number of sides of figure A and $y$ is the number of sides of figure B. Which statement is the best interpretation of $${coef}$ in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. All sides of a regular polygon have the same length, so its perimeter is the product of its number of sides and the length of each side. Since $${sideA}x + ${sideB}y = ${sum}$ represents the sum of the two perimeters and $x$ is the number of sides of figure A, the term $${sideA}x$ is the perimeter of figure A, so each side of figure A has a length of $${sideA}$ inches. Likewise, $y$ is the number of sides of figure B, so the term $${sideB}y$ is the perimeter of figure B and each side of figure B has a length of $${sideB}$ inches. Therefore, $${coef}$ is the length of each side of figure ${fig}, in inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

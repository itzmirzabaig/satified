import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 692
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [triangle sides: x, x, y, perimeter: 37]
 * - Difficulty factors: [Interpreting perimeter equation in geometric context]
 * - Distractor patterns: [Confusing the whole sum with one part of it]
 * - Constraints: [Clear interpretation of constant]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_692 = {
  metadata: {
    id: "692",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: no wrong choice had a reason, two choices were differences of side lengths that
  // nobody would read from a sum, the math was plain text, and every draw asked about the
  // same number in the same triangle. Now the triangle, the unit and the part of the
  // equation asked about change, and each wrong choice is another part of the equation.
  generate: (): QuestionData => {
    // STEP 1: Generate parameters. The side of length y must be shorter than the two
    // equal sides together, and it must differ from them.
    const equal = getRandomInt(8, 20);
    let base = 5;
    do {
      base = getRandomInt(5, 25);
    } while (base === equal || base >= 2 * equal);
    const perimeter = 2 * equal + base;
    const unit = getRandomElement(['centimeters', 'inches', 'meters', 'feet']);

    // The two equal sides meet at the middle vertex.
    const [p, q, r] = getRandomElement([['Q', 'R', 'S'], ['A', 'B', 'C'], ['J', 'K', 'L'], ['D', 'E', 'F'], ['P', 'Q', 'R'], ['L', 'M', 'N']]);
    const side1 = `${p}${q}`;
    const side2 = `${q}${r}`;
    const side3 = `${r}${p}`;

    // STEP 2: The four statements and the part of the equation each one describes.
    const meanings = [
      { term: `${perimeter}`, text: `The sum of the lengths, in ${unit}, of the three sides of the triangle` },
      { term: '2x', text: `The sum of the lengths, in ${unit}, of the two sides of equal length` },
      { term: 'x', text: `The length, in ${unit}, of one of the two sides of equal length` },
      { term: 'y', text: `The length, in ${unit}, of side $${side3}$` }
    ];
    const target = getRandomElement([meanings[0], meanings[1]]);

    const shuffledOptions = shuffle(meanings).map((m, index) => ({
      ...m,
      isCorrect: m.term === target.term,
      reason: m.term === target.term
        ? ''
        : `${m.text.charAt(0).toLowerCase()}${m.text.slice(1)} is $${m.term}$, not $${target.term}$`,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const solution = target.term === '2x'
      ? `Sides $${side1}$ and $${side2}$ each have a length of $x$ ${unit}, so the sum of their lengths is $x + x = 2x$ ${unit}. Therefore, $2x$ is the sum of the lengths, in ${unit}, of the two sides of equal length`
      : `Sides $${side1}$ and $${side2}$ each have a length of $x$ ${unit}, so together they have a length of $x + x = 2x$ ${unit}. Side $${side3}$ has a length of $y$ ${unit}, so $2x + y$ is the sum of the lengths of all three sides. Since $2x + y = ${perimeter}$, the number $${perimeter}$ is the sum of the lengths, in ${unit}, of the three sides, which is the perimeter of the triangle`;

    return {
      questionText: `In triangle $${p}${q}${r}$, sides $${side1}$ and $${side2}$ each have a length of $x$ ${unit} and side $${side3}$ has a length of $y$ ${unit}. The equation $2x + y = ${perimeter}$ represents this situation. Which of the following is the best interpretation of $${target.term}$ in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1291
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [dx: 1-3, dySquared: 48, 63, 80, 99, 102, 120, 143, 168]
 * - Difficulty factors: [Isosceles right triangle, distance formula, Pythagorean theorem]
 * - Distractor patterns: [Forgetting to square, confusing with non-right triangle]
 * - Constraints: [AC = BC = radius, right angle at C]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1291 = {
  metadata: {
    id: "1291",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the stem said the circle "contains" its own center C and never said
    // where B is; the explanation used single backslashes, so it showed the letters
    // "sqrt" and "cdot"; the wrong choices (like 67 times root 3) were arbitrary
    // with no reasons; and the answer was left unsimplified. Now B is on the
    // circle with angle ACB a right angle, every choice is a simplified radical,
    // and each wrong choice is a real slip.
    const dx = getRandomInt(1, 3);
    const dySquared = getRandomElement([48, 63, 80, 99, 102, 120, 143, 168]);
    const rSquared = dx * dx + dySquared;      // CA^2 = CB^2
    const abSquared = 2 * rSquared;            // AB^2 = CA^2 + CB^2

    // Simplest radical form of sqrt(n): returns [coefficient, radicand].
    const simplify = (n: number): [number, number] => {
      let coef = 1;
      let rad = n;
      for (let i = 2; i * i <= rad; i++) {
        while (rad % (i * i) === 0) {
          coef *= i;
          rad /= i * i;
        }
      }
      return [coef, rad];
    };
    const tex = ([coef, rad]: [number, number]) =>
      rad === 1 ? `${coef}` : coef === 1 ? `\\sqrt{${rad}}` : `${coef}\\sqrt{${rad}}`;

    const abForm = simplify(abSquared);
    const rForm = simplify(rSquared);
    const diameterForm: [number, number] = [2 * rForm[0], rForm[1]];

    const correctTex = tex(abForm);
    const rTex = tex(rForm);
    const diameterTex = tex(diameterForm);

    // Values: r*sqrt(2), r, 2r, 2r^2 are always distinct for r > 1.
    const optionsData = [
      { text: `$${correctTex}$`, isCorrect: true, reason: '' },
      { text: `$${rTex}$`, isCorrect: false, reason: `$${rTex}$ is the radius, the length of $CA$ (or $CB$), not the length of the hypotenuse $AB$` },
      { text: `$${diameterTex}$`, isCorrect: false, reason: `$${diameterTex}$ is the diameter of the circle, which treats $AB$ as a diameter, but $AB$ would pass through $C$ only if angle $ACB$ were $180^\\circ$` },
      { text: `$${abSquared}$`, isCorrect: false, reason: `$${abSquared}$ is $AB^2$, the result before taking the square root` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const simplifyStep = correctTex === `\\sqrt{${abSquared}}` ? '' : ` = ${correctTex}`;

    return {
      questionText: `In the $xy$-plane, a circle has its center at point $C$, which has coordinates $(h, k)$, where $h$ and $k$ are constants. Point $A$, with coordinates $(h + ${dx}, k + \\sqrt{${dySquared}})$, lies on the circle. Point $B$ also lies on the circle, and angle $ACB$ is a right angle. What is the length of $\\overline{AB}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Points $A$ and $B$ lie on the circle, so $CA$ and $CB$ are both radii and $CA = CB$. By the distance formula, $CA = \\sqrt{(${dx})^2 + (\\sqrt{${dySquared}})^2} = \\sqrt{${dx * dx} + ${dySquared}} = \\sqrt{${rSquared}}$, so $CA^2 = CB^2 = ${rSquared}$. Since angle $ACB$ is a right angle, triangle $ACB$ is a right triangle with hypotenuse $AB$. By the Pythagorean theorem, $AB^2 = CA^2 + CB^2 = ${rSquared} + ${rSquared} = ${abSquared}$, so $AB = \\sqrt{${abSquared}}${simplifyStep}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

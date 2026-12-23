import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 860
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 45π, height: 5 (single-digit)]
 * - Difficulty factors: [Cylinder volume formula manipulation, solving for radius]
 * - Distractor patterns: [B: diameter 2r (radius/diameter confusion), C: r² (forgot square root), D: coeff-height (subtraction error)]
 * - Constraints: [Volume coefficient = r²h so radius is always a clean integer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_860 = {
  metadata: {
    id: "860",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1331): reasons used "is incorrect;" instead of "is incorrect because" and did not start
  // with their values, a number in the explanation sat outside math, the choices were not typeset,
  // the wrong choice "volume coefficient minus height" was no real slip (a student who subtracted
  // would still take a square root), and it always asked for the radius. Now it asks for the radius
  // or the diameter, the choices are typeset, and the three wrong choices are real slips (radius or
  // diameter mixed up, forgot the square root, took the square root before dividing by the height)
  // with reasons naming their values.
  generate: (): QuestionData => {
    // STEP 1: Pick radius and height, then derive the volume coefficient (V = pi r^2 h), so the
    // radius is always a whole number. The height is never a perfect square, so the
    // "square root before dividing by h" slip gives a radical that never equals another choice.
    const askDiameter = getRandomInt(0, 1) === 1;

    // sqrt(r^2 h) in simplest radical form: h = 8 gives 2r*sqrt(2); 3, 5, 6, 7 are squarefree.
    const radicalOf = (coef: number, h: number) =>
      h === 8 ? `${2 * coef}\\sqrt{2}` : `${coef}\\sqrt{${h}}`;

    let radius = 0, height = 0;
    let correctVal = '', wrong: { val: string; reason: string }[] = [];
    for (let tries = 0; tries < 100; tries++) {
      radius = getRandomInt(2, 6);
      height = getRandomElement([3, 5, 6, 7, 8]);
      const coeff = radius * radius * height;
      const rSq = radius * radius;
      if (!askDiameter) {
        correctVal = `${radius}`;
        wrong = [
          { val: `${2 * radius}`,
            reason: `$${2 * radius}$ is the diameter of the cylinder, which is twice the radius` },
          { val: `${rSq}`,
            reason: `$${rSq}$ is the value of $r^2$, found by stopping before taking the square root` },
          { val: radicalOf(radius, height),
            reason: `$${radicalOf(radius, height)}$ is $\\sqrt{${coeff}}$, which takes the square root of $${coeff}$ without first dividing by the height, $${height}$` }
        ];
      } else {
        correctVal = `${2 * radius}`;
        wrong = [
          { val: `${radius}`,
            reason: `$${radius}$ is the radius of the cylinder, not the diameter` },
          { val: `${2 * rSq}`,
            reason: `$${2 * rSq}$ is twice the value of $r^2$, found by doubling $r^2$ without first taking its square root` },
          { val: radicalOf(2 * radius, height),
            reason: `$${radicalOf(2 * radius, height)}$ is $2\\sqrt{${coeff}}$, which takes the square root of $${coeff}$ without first dividing by the height, $${height}$` }
        ];
      }
      // Whole number choices must differ by value (the radical choice is never a whole number)
      const ints = [correctVal, wrong[0].val, wrong[1].val];
      if (new Set(ints).size === 3) break;
    }
    const coeff = radius * radius * height;
    const rSq = radius * radius;

    // STEP 2: Create options with tracking
    const optionsData = [
      { text: `$${correctVal}$`, isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: `$${w.val}$`, isCorrect: false, reason: w.reason }))
    ];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Build explanation (numbers derived from the same live variables)
    const finish = askDiameter
      ? `The diameter is twice the radius, so the diameter is $2(${radius}) = ${2 * radius}$.`
      : ``;
    const explanation =
      `Choice ${correctOption.letter} is correct. The volume of a right circular cylinder is $V = \\pi r^2 h$, where $r$ is the radius and $h$ is the height. ` +
      `Substituting $V = ${coeff}\\pi$ and $h = ${height}$ gives $${coeff}\\pi = \\pi r^2 (${height})$. ` +
      `Dividing both sides by $${height}\\pi$ gives $r^2 = ${rSq}$, and since the radius is positive, $r = ${radius}$.${finish ? ' ' + finish : ''} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `A right circular cylinder has a volume of $${coeff}\\pi$. If the height of the cylinder is $${height}$, what is the ${askDiameter ? 'diameter' : 'radius'} of the cylinder?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

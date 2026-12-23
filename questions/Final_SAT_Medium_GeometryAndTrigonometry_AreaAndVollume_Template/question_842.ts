import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 842
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius: 2 (single-digit)]
 * - Difficulty factors: [Area equivalence, square root of π expression]
 * - Distractor patterns: [A: radius value, B: √(2π) wrong area, D: 2π (circumference confusion)]
 * - Constraints: [Circle area must be perfect square × π for clean radical answer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_842 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  // Fixed (Q1313): reasons used "incorrect;" instead of "incorrect because" and did not start with
  // their values; the sqrt(2 pi) choice ("the side only if the area were 2 pi") and the r pi choice
  // ("resembles a circumference") were no real student slips; and every draw gave the radius and
  // asked for the side. Now it gives the radius or the diameter and asks for the side or the
  // perimeter of the square, and each wrong choice is a real slip (no square root, square root
  // of r^2 only, diameter used as radius, side instead of perimeter, equal perimeters instead of
  // equal areas) with a reason naming its value.
  generate: (): QuestionData => {
    // STEP 1: Generate random values. Circle area = pi*r^2, so the square's side is r*sqrt(pi),
    // a clean radical for every integer r.
    const radius = getRandomInt(2, 9);
    const giveDiameter = getRandomInt(0, 1) === 1;
    const askPerimeter = getRandomInt(0, 1) === 1;
    const diameter = 2 * radius;
    const r2 = radius * radius;

    // Helpers for c*sqrt(pi), c*pi and (c/2)*pi in TeX (never "1\\pi").
    const sp = (c: number) => `${c}\\sqrt{\\pi}`;
    const pi = (c: number) => `${c}\\pi`;
    const halfPi = (c: number) => (c === 2 ? '\\pi' : c % 2 === 0 ? pi(c / 2) : `\\frac{${c}\\pi}{2}`);

    const side = sp(radius);
    const perimeter = sp(4 * radius);
    const rootOfR2Only = `taking the square root of $${r2}$ but not of $\\pi$, though $\\sqrt{${r2}\\pi} = ${side}$`;

    // STEP 2: Choices. Each value is distinct for every r >= 2 (different multiples of sqrt(pi)
    // and of pi), and each wrong choice carries its own reason.
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    if (!askPerimeter) {
      optionsData = [
        { text: `$${side}$`, isCorrect: true, reason: '' },
        { text: `$${pi(radius)}$`, isCorrect: false,
          reason: `$${pi(radius)}$ results from ${rootOfR2Only}` },
        { text: `$${pi(r2)}$`, isCorrect: false,
          reason: `$${pi(r2)}$ is the area of the circle (and of the square), not the length of a side, since the square root was never taken` },
        giveDiameter
          ? { text: `$${sp(diameter)}$`, isCorrect: false,
              reason: `$${sp(diameter)}$ results from using the diameter, $${diameter}$, as the radius, which quadruples the area of the circle` }
          : { text: `$${halfPi(radius)}$`, isCorrect: false,
              reason: `$${halfPi(radius)}$ results from setting the perimeter of the square, $4s$, equal to the circumference of the circle, $${pi(diameter)}$, instead of setting the areas equal` }
      ];
    } else {
      optionsData = [
        { text: `$${perimeter}$`, isCorrect: true, reason: '' },
        { text: `$${side}$`, isCorrect: false,
          reason: `$${side}$ is the length of one side of the square, not its perimeter` },
        { text: `$${pi(diameter)}$`, isCorrect: false,
          reason: `$${pi(diameter)}$ is the circumference of the circle, which would be the perimeter of the square only if the perimeters, not the areas, were equal` },
        giveDiameter
          ? { text: `$${sp(4 * diameter)}$`, isCorrect: false,
              reason: `$${sp(4 * diameter)}$ results from using the diameter, $${diameter}$, as the radius, which quadruples the area of the circle` }
          : { text: `$${pi(4 * radius)}$`, isCorrect: false,
              reason: `$${pi(4 * radius)}$ is $4(${pi(radius)})$, which results from ${rootOfR2Only}` }
      ];
    }

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Build the stem and the explanation from the same live variables.
    const circleText = giveDiameter ? `a circle with diameter $${diameter}$` : `a circle with radius $${radius}$`;
    const asked = askPerimeter ? 'the perimeter of a square' : 'the length of one side of a square';
    const radiusStep = giveDiameter ? `The radius of the circle is half the diameter, or $\\frac{${diameter}}{2} = ${radius}$. ` : '';
    const perimeterStep = askPerimeter ? ` The perimeter of the square is $4s = 4(${side}) = ${perimeter}$.` : '';

    const explanation =
      `Choice ${correctOption.letter} is correct. ${radiusStep}The area of the circle is $\\pi r^2 = \\pi(${radius})^2 = ${pi(r2)}$. ` +
      `A square with side length $s$ has area $s^2$, so $s^2 = ${pi(r2)}$. Since $s$ is positive, $s = \\sqrt{${r2}\\pi} = \\sqrt{${r2}}\\sqrt{\\pi} = ${side}$.${perimeterStep} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `What is ${asked} that has the same area as ${circleText}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

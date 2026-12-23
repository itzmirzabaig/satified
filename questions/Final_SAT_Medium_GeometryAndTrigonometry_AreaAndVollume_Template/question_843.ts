import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 843
 * 
 * ANALYSIS:
 * - Skill: Area of a Circle
 * - Issue Fixed: LaTeX rendering of Pi. `\\\\pi` resulted in "b\pi" reading as text "bpi". 
 *   Changed to `\\pi` to correctly render the symbol $\pi$.
 * - Precision: Added rounding to ensure 'b' is a clean decimal (max 2 places).
 */

export const generator_843 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },
  
  // Fixed (Q1314): the explanation did not start with "The correct answer is N.", and every draw
  // gave the radius in inches. Now it gives either the radius or the diameter (so the student must
  // halve it first), the unit varies, and the explanation starts with the answer. b = r^2 is exact.
  generate: (): QuestionData => {
    // STEP 1: Generate random values. Radius in tenths (e.g., 1.5, 2.1).
    const radiusTenths = getRandomInt(15, 25);
    const radius = radiusTenths / 10;
    const giveDiameter = getRandomInt(0, 1) === 1;
    const diameter = (2 * radiusTenths) / 10;
    const unit = ['inches', 'centimeters', 'feet', 'meters'][getRandomInt(0, 3)];

    // STEP 2: Area = pi * r^2 = b * pi, so b = r^2. toFixed removes float noise (2.2^2 = 4.84).
    const b = Number((radius * radius).toFixed(2));

    const given = giveDiameter
      ? `a diameter of ${diameter} ${unit}`
      : `a radius of ${radius} ${unit}`;
    const radiusStep = giveDiameter
      ? `The radius is half the diameter, so $r = \\dfrac{${diameter}}{2} = ${radius}$. `
      : `The radius is $r = ${radius}$. `;

    // STEP 3: Return question data
    return {
      questionText: `A circle has ${given}. The area of the circle is $b\\pi$ square ${unit}, where $b$ is a constant. What is the value of $b$?`,
      figureCode: null,
      options: [],
      correctAnswer: b.toString(),
      explanation: `The correct answer is ${b}. The area of a circle is $A = \\pi r^2$, where $r$ is the radius. ${radiusStep}The area is then $A = \\pi(${radius})^2 = ${b}\\pi$ square ${unit}. Since the area is given as $b\\pi$, $b = ${b}$.`
    };
  }
};

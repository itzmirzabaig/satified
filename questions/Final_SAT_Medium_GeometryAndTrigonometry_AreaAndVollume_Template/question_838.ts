import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 838
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [circumference: 31π]
 * - Difficulty factors: [Circumference to diameter, C = πd]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Circumference coefficient equals diameter for C = πd]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_838 = {
  metadata: {
    id: "838",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1309): the explanation had four backslashes in the file (\\\\pi), so a stray backslash
  // broke the math on the page; it did not start with "The correct answer is N."; the stem wrote
  // the circumference as plain text (23π) outside math; and every draw asked for the diameter.
  // Now it asks for the diameter or the radius from a circumference of nπ, or for k when the
  // circumference of a circle with a given radius is kπ, with typeset steps that start with the answer.
  generate: (): QuestionData => {
    const mode = getRandomElement(['diameter', 'radius', 'k'] as const);

    if (mode === 'diameter') {
      const diameter = getRandomInt(20, 50);
      return {
        questionText: `A circle has a circumference of $${diameter}\\pi$ centimeters. What is the diameter, in centimeters, of the circle?`,
        figureCode: null,
        options: [],
        correctAnswer: diameter.toString(),
        explanation: `The correct answer is ${diameter}. The circumference of a circle is $C = \\pi d$, where $d$ is the diameter. Substituting $C = ${diameter}\\pi$ gives $\\pi d = ${diameter}\\pi$. Dividing both sides by $\\pi$ gives $d = ${diameter}$, so the diameter of the circle is $${diameter}$ centimeters.`
      };
    }

    if (mode === 'radius') {
      const radius = getRandomInt(10, 25);
      const coeff = 2 * radius;
      return {
        questionText: `A circle has a circumference of $${coeff}\\pi$ centimeters. What is the radius, in centimeters, of the circle?`,
        figureCode: null,
        options: [],
        correctAnswer: radius.toString(),
        explanation: `The correct answer is ${radius}. The circumference of a circle is $C = 2\\pi r$, where $r$ is the radius. Substituting $C = ${coeff}\\pi$ gives $2\\pi r = ${coeff}\\pi$. Dividing both sides by $2\\pi$ gives $r = ${radius}$, so the radius of the circle is $${radius}$ centimeters.`
      };
    }

    const radius = getRandomInt(10, 25);
    const k = 2 * radius;
    return {
      questionText: `A circle has a radius of ${radius} centimeters. The circumference of the circle is $k\\pi$ centimeters, where $k$ is a constant. What is the value of $k$?`,
      figureCode: null,
      options: [],
      correctAnswer: k.toString(),
      explanation: `The correct answer is ${k}. The circumference of a circle is $C = 2\\pi r$, where $r$ is the radius. Substituting $r = ${radius}$ gives $C = 2\\pi(${radius}) = ${k}\\pi$. Since the circumference is $k\\pi$, it follows that $k\\pi = ${k}\\pi$, so $k = ${k}$.`
    };
  }
};

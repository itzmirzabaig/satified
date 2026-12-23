import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 857
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius: 43 (double-digit)]
 * - Difficulty factors: [Circle area formula, squaring double-digit numbers]
 * - Distractor patterns: [A: r/2, B: r, C: 2r (circumference)]
 * - Constraints: [Radius should be such that r² is clean]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1328): choices were raw TeX outside $...$ with no comma in values like 1225, reasons used
// "incorrect;" and named no values, the radius sat outside math in the explanation, and r/2 times pi
// ("halves the radius before applying pi") was no real slip; every draw gave the radius in meters.
// Now the circle is given by its radius or its diameter in varied units, choices are typeset with
// {,} commas, and each wrong choice is a real slip (circumference, not squaring the radius, mixing up
// radius and diameter) whose reason names its value.

const UNITS = ['meters', 'centimeters', 'inches', 'feet'];

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

export const generator_857 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const radius = getRandomInt(30, 50); // double digits like the original 43
    const diameter = 2 * radius;
    const unit = getRandomElement(UNITS);
    const givesDiameter = Math.random() < 0.5;
    const area = radius * radius;

    // Treating the radius as the diameter gives a radius of r/2 and an area of (r^2/4)pi.
    const quarter = area % 4 === 0 ? fmt(area / 4) : `\\frac{${fmt(area)}}{4}`;

    // All four values are distinct for every radius from 30 to 50.
    const optionsData = givesDiameter
      ? [
          { text: `$${fmt(area)}\\pi$`, isCorrect: true, reason: '' },
          { text: `$${fmt(diameter)}\\pi$`, isCorrect: false,
            reason: `$${fmt(diameter)}\\pi$ is $\\pi(${diameter})$, the circumference of the circle, not its area` },
          { text: `$${fmt(diameter * diameter)}\\pi$`, isCorrect: false,
            reason: `$${fmt(diameter * diameter)}\\pi$ is $\\pi(${diameter})^2$, which uses the diameter in place of the radius` },
          { text: `$${radius}\\pi$`, isCorrect: false,
            reason: `$${radius}\\pi$ is $\\pi(${radius})$, which multiplies the radius by $\\pi$ without squaring it` }
        ]
      : [
          { text: `$${fmt(area)}\\pi$`, isCorrect: true, reason: '' },
          { text: `$${fmt(diameter)}\\pi$`, isCorrect: false,
            reason: `$${fmt(diameter)}\\pi$ is $2\\pi(${radius})$, the circumference of the circle, not its area` },
          { text: `$${radius}\\pi$`, isCorrect: false,
            reason: `$${radius}\\pi$ is $\\pi(${radius})$, which multiplies the radius by $\\pi$ without squaring it` },
          { text: `$${quarter}\\pi$`, isCorrect: false,
            reason: `$${quarter}\\pi$ is $\\pi\\left(\\frac{${radius}}{2}\\right)^2$, which treats the radius as the diameter and halves it` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = givesDiameter
      ? `The radius of a circle is half its diameter, so the radius is $\\frac{${diameter}}{2} = ${radius}$ ${unit}. The area of a circle with radius $r$ is $\\pi r^2$, so the area is $\\pi(${radius})^2 = ${fmt(area)}\\pi$ square ${unit}.`
      : `The area of a circle with radius $r$ is $\\pi r^2$. Substituting $${radius}$ for $r$ gives an area of $\\pi(${radius})^2 = ${fmt(area)}\\pi$ square ${unit}.`;

    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `A circle has a ${givesDiameter ? 'diameter' : 'radius'} of $${givesDiameter ? diameter : radius}$ ${unit}. What is the area, in square ${unit}, of the circle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

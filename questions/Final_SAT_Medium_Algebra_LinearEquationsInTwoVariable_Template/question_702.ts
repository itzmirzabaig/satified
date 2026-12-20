import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 702
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [distance: 210 miles, speed1: 60 mph, speed2: 50 mph, x: 1]
 * - Difficulty factors: [Setting up distance equation, substitution]
 * - Distractor patterns: [Not applicable - fill in blank]
 * - Constraints: [y must be positive integer]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None]
 */

export const generator_702 = {
  metadata: {
    id: "702",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: the variables and equations were plain text instead of math, the stem said
  // "On a 342-mile trip", both speeds could be the same even though the story changes
  // speed, and the question always gave x and asked for y. Now either one can be given.
  generate: (): QuestionData => {
    const speed1 = getRandomInt(40, 70);
    let speed2 = getRandomInt(30, 60);
    while (speed2 === speed1) speed2 = getRandomInt(30, 60);
    const xHours = getRandomInt(2, 6);
    let yHours = getRandomInt(2, 6);
    while (yHours === xHours) yHours = getRandomInt(2, 6);
    const totalDistance = speed1 * xHours + speed2 * yHours;

    const askY = getRandomElement([true, false]);
    const given = askY ? 'x' : 'y';
    const asked = askY ? 'y' : 'x';
    const givenHours = askY ? xHours : yHours;
    const answer = askY ? yHours : xHours;
    const givenSpeed = askY ? speed1 : speed2;
    const askedSpeed = askY ? speed2 : speed1;
    const givenMiles = givenSpeed * givenHours;
    const askedMiles = askedSpeed * answer;
    const substituted = askY
      ? `${speed1}(${xHours}) + ${speed2}y = ${totalDistance}`
      : `${speed1}x + ${speed2}(${yHours}) = ${totalDistance}`;
    const simplified = askY
      ? `${givenMiles} + ${speed2}y = ${totalDistance}`
      : `${speed1}x + ${givenMiles} = ${totalDistance}`;

    return {
      questionText: `On a trip of ${totalDistance} miles, a driver traveled at an average speed of ${speed1} miles per hour for the first $x$ hours. The driver then completed the trip at an average speed of ${speed2} miles per hour for the remaining $y$ hours. If $${given} = ${givenHours}$, what is the value of $${asked}$?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. Distance is speed multiplied by time. Traveling ${speed1} miles per hour for $x$ hours covers $${speed1}x$ miles, and traveling ${speed2} miles per hour for $y$ hours covers $${speed2}y$ miles. The whole trip is ${totalDistance} miles, so the equation $${speed1}x + ${speed2}y = ${totalDistance}$ represents this situation. Substituting $${givenHours}$ for $${given}$ gives $${substituted}$, or $${simplified}$. Subtracting ${givenMiles} from both sides gives $${askedSpeed}${asked} = ${askedMiles}$. Dividing both sides by ${askedSpeed} gives $${asked} = ${answer}$.`
    };
  }
};

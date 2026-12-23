import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 954
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [numSides: 10-20]
 * - Difficulty factors: [Simple probability with geometry context, fill-in-blank]
 * - Constraints: [Each vertex has a different letter; answer is favorable / numSides]
 * - Question type: [Word Problem->Fill in the Blank]
 *
 * FIX NOTES: before, the stem read "a 18-sided polygon" (wrong a/an and hyphenated
 * phrasing) and always asked for the letter D, so the answer was always 1/n. Now the
 * stem says "a polygon with 18 sides", and each draw asks for a random single letter,
 * a vowel, or one of a few named letters, so the favorable count also varies.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const generator_954 = {
  metadata: {
    id: "954",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const numSides = getRandomInt(10, 20);
    const letters = Array.from({ length: numSides }, (_, i) => String.fromCharCode(65 + i));
    const lastLetter = letters[numSides - 1];

    const mode = getRandomInt(0, 2);
    let event = '';
    let favorableText = '';
    let favorable = 0;
    if (mode === 0) {
      // One specific letter.
      const L = letters[getRandomInt(0, numSides - 1)];
      favorable = 1;
      event = `the letter ${L} will be at the selected vertex`;
      favorableText = `exactly 1 of the ${numSides} vertices is labeled ${L}`;
    } else if (mode === 1) {
      // A vowel: A, E, I always appear (numSides >= 10); O appears when numSides >= 15.
      const vowels = letters.filter(l => 'AEIOU'.includes(l));
      favorable = vowels.length;
      event = `the letter at the selected vertex will be a vowel`;
      const list = vowels.slice(0, -1).join(', ') + ', and ' + vowels[vowels.length - 1];
      favorableText = `the vowels among the letters A through ${lastLetter} are ${list}, so ${favorable} of the ${numSides} vertices are labeled with a vowel`;
    } else {
      // Two or three named letters.
      const k = getRandomInt(2, 3);
      const picked = shuffle(letters.slice()).slice(0, k).sort();
      favorable = k;
      const list = k === 2 ? `${picked[0]} or ${picked[1]}` : `${picked[0]}, ${picked[1]}, or ${picked[2]}`;
      event = `the letter at the selected vertex will be ${list}`;
      favorableText = `exactly ${k} of the ${numSides} vertices are labeled ${list}`;
    }

    const g = gcd(favorable, numSides);
    const num = favorable / g;
    const den = numSides / g;
    const correctAnswer = den === 1 ? `${num}` : `${num}/${den}`;
    const reduced = g > 1 ? `, which reduces to $\\frac{${num}}{${den}}$` : '';

    return {
      questionText: `Each vertex of a polygon with ${numSides} sides is labeled with one of the letters A through ${lastLetter}, with a different letter at each vertex. If one vertex is selected at random, what is the probability that ${event}? (Express your answer as a fraction or decimal, not as a percent.)`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is $\\frac{${num}}{${den}}$. A polygon with ${numSides} sides has ${numSides} vertices, and each vertex is equally likely to be selected. The probability equals the number of favorable vertices divided by the total number of vertices. Because each vertex is labeled with a different letter, ${favorableText}. So the probability is $\\frac{${favorable}}{${numSides}}$${reduced}.`
    };
  }
};

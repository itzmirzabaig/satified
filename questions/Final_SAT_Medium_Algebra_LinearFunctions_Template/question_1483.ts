import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1483
 * 
 * ANALYSIS:
 * - Context: Linear Modeling (Weight/Length).
 * - Function: W(L) = A*L + C.
 * - Given: Length L, calculate W.
 * - Variables: decimals common (e.g. 0.6).
 */
export const generator_1483 = {
  metadata: {
    id: "1483",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Easy"
  },

  // Fixed: the spring was 0.2 to 0.9 meters long but stretched 2 to 6 meters per kilogram (not
  // a real spring), a weight of 1.0 printed as "1 kilograms", the explanation did not start
  // with "The correct answer is" and was a stack of bare equations with stray indentation, and
  // it always asked for the length. Now the spring is measured in centimeters with realistic
  // stretch, the weight is at least 1.5 kilograms, values are exact by construction (integer
  // hundredths), the steps are sentences, and it asks for either the length or the weight.
  generate: (): QuestionData => {
    // Exact decimal text from an integer number of hundredths (no floating point drift).
    const fmt = (hundredths: number): string => {
      const whole = Math.floor(hundredths / 100);
      const frac = hundredths % 100;
      if (frac === 0) return String(whole);
      return `${whole}.${String(frac).padStart(2, '0')}`.replace(/0$/, '');
    };

    const base10 = getRandomInt(80, 300);   // unstretched length, tenths of a cm: 8.0 to 30.0
    const rate2 = getRandomInt(3, 9);       // stretch per kg, halves of a cm: 1.5 to 4.5
    const w2 = getRandomInt(3, 16);         // weight, halves of a kg: 1.5 to 8

    const base = base10 * 10;               // all in hundredths
    const rate = rate2 * 50;
    const w = w2 * 50;
    const stretch = rate2 * w2 * 25;        // (rate2/2)*(w2/2) cm, in hundredths
    const total = base + stretch;

    const B = fmt(base), R = fmt(rate), W = fmt(w), S = fmt(stretch), T = fmt(total);
    const setup = `A spring is ${B} centimeters long when no weight is attached to it. For each kilogram of weight attached to the spring, the spring stretches ${R} centimeters.`;
    const model = `The spring starts at a length of $${B}$ centimeters and stretches $${R}$ centimeters for each kilogram of weight, so its length $L$, in centimeters, when a weight of $w$ kilograms is attached is $L = ${R}w + ${B}$.`;

    if (getRandomElement([true, false])) {
      // Ask for the length.
      return {
        questionText: `${setup} What is the length of the spring, in centimeters, when a weight of ${W} kilograms is attached?`,
        figureCode: null,
        options: [],
        correctAnswer: T,
        explanation: `The correct answer is ${T}. ${model} Substituting $${W}$ for $w$ gives $L = ${R}(${W}) + ${B} = ${S} + ${B} = ${T}$. Therefore, the length of the spring is $${T}$ centimeters.`
      };
    }

    // Ask for the weight.
    return {
      questionText: `${setup} When a certain weight is attached, the spring is ${T} centimeters long. What is this weight, in kilograms?`,
      figureCode: null,
      options: [],
      correctAnswer: W,
      explanation: `The correct answer is ${W}. ${model} Substituting $${T}$ for $L$ gives $${T} = ${R}w + ${B}$. Subtracting $${B}$ from both sides gives $${S} = ${R}w$, and dividing both sides by $${R}$ gives $w = ${W}$. Therefore, the weight is $${W}$ kilograms.`
    };
  }
};

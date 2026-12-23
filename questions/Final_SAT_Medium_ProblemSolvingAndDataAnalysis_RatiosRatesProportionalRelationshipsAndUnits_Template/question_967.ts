import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 967
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [r objects = t mass, find mass of 146r objects]
 * - Difficulty factors: [Proportional reasoning with algebraic expressions]
 * - Distractor patterns: [A: 146-t (subtraction), B: 146+t (addition), C: t/146 (division)]
 * - Constraints: [Must scale proportionally]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_967 = {
  metadata: {
    id: "967",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES).
    // Original: r objects = t, 146r objects = 146t.
    const multiplier = getRandomInt(50, 200); // like 146

    // STEP 2: Correct answer — scale the mass by the same factor.
    // All options are wrapped in $...$ so they render as math consistently.
    const correctAnswer = `$${multiplier}t$`;

    // STEP 3: Create distractors. Each is a distinct algebraic expression;
    // none can equal the correct scaling expression for any multiplier.
    const optionsData = [
      // Fixed: reasons did not start with or name their values; now each names the choice and the slip.
      { text: `$${multiplier} - t$`, isCorrect: false, reason: `$${multiplier} - t$ subtracts the mass $t$ from ${multiplier}, but multiplying the number of objects by ${multiplier} multiplies the mass by ${multiplier}` },
      { text: `$${multiplier} + t$`, isCorrect: false, reason: `$${multiplier} + t$ adds ${multiplier} to the mass $t$ instead of multiplying the mass by ${multiplier}` },
      { text: `$\\frac{t}{${multiplier}}$`, isCorrect: false, reason: `$\\frac{t}{${multiplier}}$ divides the mass by ${multiplier}, which is the mass of $\\frac{r}{${multiplier}}$ objects, not $${multiplier}r$ objects` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The total mass, in kilograms, of $r$ identical objects is $t$. Which expression represents the total mass, in kilograms, of $(${multiplier}r)$ of these objects?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      // Fixed: the explanation wrote the answer as "(159t)" in odd parentheses.
      explanation: `Choice ${correctLetter} is correct. The mass of one object is $\\frac{t}{r}$ kilograms. The mass of $${multiplier}r$ objects is $${multiplier}r \\cdot \\frac{t}{r} = ${multiplier}t$ kilograms. Equivalently, there are ${multiplier} times as many objects as before, so the total mass is ${multiplier} times the original mass $t$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

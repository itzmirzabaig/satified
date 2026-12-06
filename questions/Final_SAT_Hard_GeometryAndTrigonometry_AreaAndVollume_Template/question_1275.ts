import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1275
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume A: 22]
 * - Difficulty factors: [Cylinder volume scaling: double radius (4× area), half height (1/2) → net 2×]
 * - Distractor patterns: [A: 11 (half), B: 22 (same), C: 44 (correct), D: 66 (3×)]
 * - Constraints: [Understanding how r² scales vs h scales]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1275 = {
  metadata: {
    id: "1275",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate base volume.
    // Before: the "half" choice was Math.round(V/2), so for an odd V its value
    // did not match its reason; the "triple" choice was an arbitrary multiple;
    // reasons never named their values; the explanation used times signs.
    // Now V is even so V/2 is exact, and every wrong choice is a real slip.
    const baseVolume = 2 * getRandomInt(8, 25);

    // STEP 2: New radius 2r makes r^2 four times as large; new height h/2
    // halves it. Net factor 4(1/2) = 2.
    const newVolume = baseVolume * 2;

    // STEP 3: Distractors that are real slips
    const distractorHalf = baseVolume / 2;   // ignored the radius change, only halved the height
    const distractorSame = baseVolume;       // doubled the radius factor without squaring it: 2(1/2) = 1
    const distractorFour = baseVolume * 4;   // squared the radius factor but forgot to halve the height

    const correctText = newVolume.toString();

    const optionsData = [
      { text: distractorHalf.toString(), isCorrect: false, reason: `${distractorHalf} is the result of halving the volume for the height and ignoring the change in the radius` },
      { text: distractorSame.toString(), isCorrect: false, reason: `${distractorSame} is the result of treating the doubled radius as doubling the volume instead of multiplying it by $2^2 = 4$, so the factors 2 and $\\frac{1}{2}$ seem to cancel` },
      { text: correctText, isCorrect: true, reason: '' },
      { text: distractorFour.toString(), isCorrect: false, reason: `${distractorFour} is the result of multiplying the volume by 4 for the doubled radius but not halving it for the halved height` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The volume of right circular cylinder A is $${baseVolume}$ cubic centimeters. What is the volume, in cubic centimeters, of a right circular cylinder with twice the radius and half the height of cylinder A?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The volume of a right circular cylinder is $V = \\pi r^2 h$. Doubling the radius makes $r^2$ become $(2r)^2 = 4r^2$, so it multiplies the volume by 4. Halving the height multiplies the volume by $\\frac{1}{2}$. Together, the volume is multiplied by $4\\left(\\frac{1}{2}\\right) = 2$, so the new volume is $2(${baseVolume}) = ${newVolume}$ cubic centimeters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

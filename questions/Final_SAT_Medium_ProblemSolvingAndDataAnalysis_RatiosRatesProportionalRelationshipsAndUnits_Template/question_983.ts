import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 983
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [ratio 1:26, x coaches, find athletes]
 * - Difficulty factors: [Ratio application, algebraic expression]
 * - Distractor patterns: [A: x/26 (division), C: x+26 (addition), D: 26/x (inverted)]
 * - Constraints: [Maintaining ratio when scaling]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_983 = {
  metadata: {
    id: "983",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: ratio 1:26 (coaches:athletes)
    const coachRatio = 1;
    const athleteRatio = getRandomInt(10, 40); // like 26
    const coachVar = 'x';
    
    // STEP 2: Correct answer is athleteRatio * x
    const correctExpression = `${athleteRatio}x`;
    
    // STEP 3: Create distractors
    // Before: two choices were plain text (23x, x + 23) next to two typeset fractions, and every
    // reason was the generic "may result from conceptual or calculation errors". Now every choice
    // is typeset and each reason names its expression and the slip behind it.
    const optionsData = [
      { text: `$\\frac{x}{${athleteRatio}}$`, isCorrect: false, reason: `$\\frac{x}{${athleteRatio}}$ divides the number of coaches by ${athleteRatio} instead of multiplying, which would give fewer athletes than coaches` }, // division
      { text: `$${correctExpression}$`, isCorrect: true, reason: '' }, // correct: multiplication
      { text: `$x + ${athleteRatio}$`, isCorrect: false, reason: `$x + ${athleteRatio}$ adds ${athleteRatio} to the number of coaches instead of multiplying, so it does not keep the ratio $${coachRatio}$ to $${athleteRatio}$ for every value of $x$` }, // addition
      { text: `$\\frac{${athleteRatio}}{x}$`, isCorrect: false, reason: `$\\frac{${athleteRatio}}{x}$ divides ${athleteRatio} by the number of coaches, so the number of athletes would decrease as the number of coaches increases` } // inverted
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    return {
      questionText: `At a particular track meet, the ratio of coaches to athletes is $${coachRatio}$ to $${athleteRatio}$. If there are $x$ coaches at the track meet, which of the following expressions represents the number of athletes at the track meet?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption!.text,
      explanation: `Choice ${correctLetter} is correct. It's given that at a particular track meet, the ratio of coaches to athletes is $${coachRatio}$ to $${athleteRatio}$. If one number in a ratio is multiplied by a value, the other number must be multiplied by the same value in order to maintain the same ratio. If there are $x$ coaches at the track meet, multiplying both numbers in the ratio by $x$ yields $${coachRatio}(x)$ to $${athleteRatio}(x)$, or $x$ to $${athleteRatio}x$. Therefore, the expression $${athleteRatio}x$ represents the number of athletes at the track meet. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

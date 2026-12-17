import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 560
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Function notation interpretation m(330) ≈ 362
 * - Number ranges: Days 330, mass 362 kg
 * - Difficulty: Medium - interpreting function output in context
 */

export const generator_560 = {
  metadata: {
    id: "560",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: two wrong choices said "days/7 days" or "days/7 kg", which no student would write
    // (dividing by 7 gives weeks, yet the choice still said days), reasons named no values, and a
    // mass equal to days was nudged by 7. Now the wrong choices are real misreadings (swapped input
    // and output, reading the output as the gain since birth, reading it as a gain per day), each
    // reason names its values, and equal values are redrawn.
    // days stays within the stated domain t <= 390
    const days = getRandomInt(200, 385);
    let mass = getRandomInt(300, 500);
    while (mass === days) mass = getRandomInt(300, 500);

    const questionText = `The function $m$ gives the predicted body mass $m(t)$, in kilograms (kg), of a certain animal $t$ days after it was born in a wildlife reserve, where $t \\leq 390$. Which of the following is the best interpretation of the statement "$m(${days})$ is approximately equal to ${mass}" in this context?`;
    
    const correctAnswer = `The predicted body mass of the animal was approximately ${mass} kg ${days} days after it was born.`;
    
    const optionsData = [
      { text: `The predicted body mass of the animal was approximately ${days} kg ${mass} days after it was born.`, isCorrect: false, reason: `it swaps the input and the output: ${days} is the input $t$, the number of days after birth, and ${mass} is the output $m(t)$, the mass in kilograms` },
      { text: `The predicted body mass of the animal was approximately ${mass} kg ${days} days after it was born.`, isCorrect: true, reason: '' },
      { text: `The predicted body mass of the animal increased by approximately ${mass} kg during the first ${days} days after it was born.`, isCorrect: false, reason: `it reads ${mass} as the gain in mass since birth, but $m(${days})$ is the predicted mass itself on day ${days}, not the change from the mass at birth` },
      { text: `The predicted body mass of the animal increased by approximately ${mass} kg each day for ${days} days after it was born.`, isCorrect: false, reason: `it reads ${mass} as a gain in mass per day, but $m(${days})$ is a single output of the function, the predicted mass on day ${days}` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. The input $t$ of the function $m$ is the number of days after the animal was born, and the output $m(t)$ is the predicted body mass, in kilograms, at that time. In the statement $m(${days}) \\approx ${mass}$, the input is $t = ${days}$ and the output is approximately ${mass}. So the statement means that the predicted body mass of the animal was approximately ${mass} kg ${days} days after it was born. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 551
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Exponential function evaluation at x=0
 * - Number ranges: Coefficient 200-300, base 0.1
 * - Difficulty: Medium - understanding f(0) for exponential
 * - Distractor patterns: f(1) instead of f(0), calculation errors
 */

export const generator_551 = {
  metadata: {
    id: "551",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the base was always 0.1; reasons named no values and read "because it
    // incorrectly thinks..."; f(1) sat outside math; "non-zero" was hyphenated.
    // Now the base varies and each reason starts with its value and the slip.
    const coefficient = getRandomInt(200, 300);
    const base = getRandomElement([0.1, 0.2, 0.4, 0.5]);
    const f1 = String(parseFloat((coefficient * base).toFixed(4)));

    const questionText = `The function $f$ is defined by $f(x)=${coefficient}(${base})^{x}$. What is the value of $f(0)$?`;

    const correctAnswer = coefficient.toString(); // Any number to power 0 is 1

    const optionsData = [
      { text: "0", isCorrect: false, reason: `0 comes from treating $(${base})^{0}$ as 0, but any nonzero number raised to the power 0 is 1, not 0` },
      { text: "1", isCorrect: false, reason: `1 is the value of $(${base})^{0}$ alone; it still has to be multiplied by ${coefficient}` },
      { text: f1, isCorrect: false, reason: `${f1} is $f(1)=${coefficient}(${base})$, the value when $x=1$, not when $x=0$` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. To find $f(0)$, substitute $x=0$: $f(0)=${coefficient}(${base})^{0}=${coefficient}(1)=${coefficient}$, since any nonzero number raised to the power 0 equals 1. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 579
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Rectangle area expression interpretation
 * - Number ranges: Width w, length w+29
 * - Difficulty: Medium - understanding area formula components
 * - Distractor patterns: Confusing width with length, confusing area with dimension
 */

export const generator_579 = {
  metadata: {
    id: "579",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const diff = getRandomInt(15, 35);
    
    const questionText = `The area $A$, in square centimeters, of a rectangular painting can be represented by the expression $w(w+${diff})$, where $w$ is the width, in centimeters, of the painting. Which expression represents the length, in centimeters, of the painting?`;
    
    // Fixed: the explanation used a bare × sign in plain text and every reason
    // read "because it represents ..." without naming the value or the slip.
    // Now the area formula is in math and each reason starts with its value.
    const correctAnswer = `$w + ${diff}$`;

    const optionsData = [
      { text: `$w$`, isCorrect: false, reason: `$w$ is the width of the painting, the factor the question already names, not the length` },
      { text: `$${diff}$`, isCorrect: false, reason: `${diff} is how many centimeters longer the length is than the width, not the length itself` },
      { text: `$w + ${diff}$`, isCorrect: true, reason: '' },
      { text: `$w(w + ${diff})$`, isCorrect: false, reason: `$w(w + ${diff})$ is the whole area of the painting, the product of the width and the length, not the length` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. The area of a rectangle is its width times its length. The area of the painting is given as $w(w + ${diff})$, which is the product of the two factors $w$ and $w + ${diff}$. Since $w$ is the width, the other factor, $w + ${diff}$, must be the length, in centimeters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

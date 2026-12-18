import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 557
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Rectangle area expression interpretation
 * - Number ranges: Width w, length w+9
 * - Difficulty: Medium - same as 97158b3a
 */

export const generator_557 = {
  metadata: {
    id: "557",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const diff = getRandomInt(5, 15);
    
    const questionText = `The area $A$, in square centimeters, of a rectangular cutting board can be represented by the expression $w(w+${diff})$, where $w$ is the width, in centimeters, of the cutting board. Which expression represents the length, in centimeters, of the cutting board?`;
    
    const correctAnswer = `$(w+${diff})$`;
    
    // Fixed: reasons named no values ("it represents the area, not a dimension") and
    // the explanation wrote "Area = length × width" outside math. Now each reason
    // starts with its expression and the explanation is in math.
    const optionsData = [
      { text: `$w(w+${diff})$`, isCorrect: false, reason: `$w(w+${diff})$ is the whole expression for the area $A$, which is the length times the width, not the length alone` },
      { text: `$w$`, isCorrect: false, reason: `$w$ is the width of the cutting board, the factor the length is multiplied by, not the length` },
      { text: `$${diff}$`, isCorrect: false, reason: `${diff} is how many centimeters longer the length is than the width; the length itself is $w+${diff}$` },
      { text: `$(w+${diff})$`, isCorrect: true, reason: '' }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. The area of a rectangle is its length times its width. The area of the cutting board is $A=w(w+${diff})$, and its width is $w$. So $w(w+${diff})$ is the width $w$ times $(w+${diff})$, which means the length is $(w+${diff})$ centimeters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

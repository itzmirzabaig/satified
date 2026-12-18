import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_591 = {
  metadata: {
    id: "591",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const multiplier = getRandomInt(5, 25);
    
    const questionText = `A rectangle has a length that is $${multiplier}$ times its width. The function $y = (${multiplier}w)(w)$ represents this situation, where $y$ is the area, in square feet, of the rectangle and $y > 0$. Which of the following is the best interpretation of $${multiplier}w$ in this context?`;
    
    // Before: reasons named no expression or value ("incorrectly suggests subtraction", "(w)"
    // outside math) and the explanation quoted the stem. Now each reason starts with the
    // expression it is about and names the slip.
    const optionsData = [
      { text: `The length of the rectangle, in feet`, isCorrect: true, reason: '' },
      { text: `The area of the rectangle, in square feet`, isCorrect: false, reason: `the area is the whole product $y = (${multiplier}w)(w)$, the length times the width, while $${multiplier}w$ is only one of its two factors` },
      { text: `The difference between the length and the width of the rectangle, in feet`, isCorrect: false, reason: `the difference between the length and the width is $${multiplier}w - w = ${multiplier - 1}w$, not $${multiplier}w$` },
      { text: `The width of the rectangle, in feet`, isCorrect: false, reason: `the width is $w$, the other factor, and $${multiplier}w$ is ${multiplier} times the width` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = correctOption!.text;
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The area of a rectangle is its length times its width, so $y = (${multiplier}w)(w)$ is the product of two dimensions of the rectangle. The length is ${multiplier} times the width, so if the width is $w$ feet, the length is $${multiplier}w$ feet. Therefore, $${multiplier}w$ is the length of the rectangle, in feet, and $w$ is the width. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
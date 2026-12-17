import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 561
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Quadratic function interpretation - initial height
 * - Number ranges: Coefficient 16, linear coefficient 110, constant 72
 * - Difficulty: Medium - identifying y-intercept meaning in context
 * - Distractor patterns: Confusing initial height with max height, speed vs height
 */

export const generator_561 = {
  metadata: {
    id: "561",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: the question always asked about the constant term, so the answer was always
    // "the initial height", and the wrong choice reasons were generic ("confuses height with
    // speed") with no values. Now it asks about either the constant term or the coefficient of t,
    // and each reason names the real value (the maximum height is computed at the vertex; the
    // coefficient of t is a multiple of 8 so the vertex time and maximum height are exact).
    const gravityCoeff = 16;
    const j = getRandomInt(10, 15);
    const linearCoeff = 8 * j; // 80 to 120
    const initialHeight = getRandomInt(50, 100);
    const vertexT = j / 4; // linearCoeff / (2 * 16)
    const maxHeight = initialHeight + j * j; // h(vertexT) = c + b^2 / 64
    const askConstant = Math.random() < 0.5;
    const asked = askConstant ? initialHeight : linearCoeff;

    const questionText = `The function $h(t)=-${gravityCoeff} t^{2}+${linearCoeff} t+${initialHeight}$ models the height $h$, in feet, of an object above ground $t$ seconds after being launched straight up in the air. What does the number ${asked} represent in the function?`;

    const textInitH = `The initial height, in feet, of the object`;
    const textMaxH = `The maximum height, in feet, of the object`;
    const textInitV = `The initial speed, in feet per second, of the object`;
    const textMaxV = `The maximum speed, in feet per second, of the object`;
    const maxReason = `${maxHeight} feet is the maximum height, the value of $h$ at the vertex, where $t = \\frac{${linearCoeff}}{2(${gravityCoeff})} = ${vertexT}$, while ${initialHeight} is the height at $t = 0$`;

    const optionsData = askConstant
      ? [
          { text: textInitH, isCorrect: true, reason: '' },
          { text: textMaxH, isCorrect: false, reason: maxReason },
          { text: textInitV, isCorrect: false, reason: `the initial speed is ${linearCoeff} feet per second, the coefficient of $t$, while ${initialHeight} is the value of $h(0)$, a height in feet` },
          { text: textMaxV, isCorrect: false, reason: `${initialHeight} is the constant term, which has the same units as $h(t)$, feet, so it is a height and not a speed in feet per second` }
        ]
      : [
          { text: textInitV, isCorrect: true, reason: '' },
          { text: textInitH, isCorrect: false, reason: `the initial height is ${initialHeight} feet, the constant term, since $h(0) = ${initialHeight}$` },
          { text: textMaxH, isCorrect: false, reason: maxReason },
          { text: textMaxV, isCorrect: false, reason: `the object moves at ${linearCoeff} feet per second only at launch; it lands lower than its launch height of ${initialHeight} feet, so it is moving faster than ${linearCoeff} feet per second when it hits the ground` }
        ];
    const correctAnswer = askConstant ? textInitH : textInitV;
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const solution = askConstant
      ? `In the function $h(t)=-${gravityCoeff} t^{2}+${linearCoeff} t+${initialHeight}$, the variable $t$ represents the number of seconds after launch, so the object is launched at $t=0$. When $t=0$, the height is $h(0)=-${gravityCoeff}(0)^{2}+${linearCoeff}(0)+${initialHeight}=${initialHeight}$ feet. Therefore, ${initialHeight} is the initial height, in feet, of the object.`
      : `In a model of the form $h(t) = -16t^2 + v_0 t + h_0$ for an object launched straight up, $v_0$ is the speed at which the object is launched and $h_0$ is the height from which it is launched. The term $${linearCoeff}t$ is in feet and $t$ is in seconds, so ${linearCoeff} is in feet per second, a speed. Since the object is launched at $t = 0$, ${linearCoeff} is the initial speed, in feet per second, of the object.`;
    const explanation = `Choice ${correctLetter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

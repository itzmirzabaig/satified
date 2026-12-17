import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 550
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Quadratic projectile - initial height identification
 * - Number ranges: Coefficient 4.9, linear 7, constant 9
 * - Difficulty: Medium - identifying constant term meaning
 */

export const generator_550 = {
  metadata: {
    id: "550",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const gravityCoeff = 4.9;
    const initialHeight = getRandomInt(5, 15);
    // Fixed: a collision used to be dodged by nudging the velocity by 1; now it is
    // redrawn. The reasons named no values ("it represents ground level"); now each
    // starts with its value and says which slip gives it.
    let velocityCoeff = getRandomInt(5, 12);
    while (velocityCoeff === initialHeight) velocityCoeff = getRandomInt(5, 12);
    
    const questionText = `An object is kicked from a platform. The equation $h = -${gravityCoeff}t^2 + ${velocityCoeff}t + ${initialHeight}$ represents this situation, where $h$ is the height of the object above the ground, in meters, $t$ seconds after it is kicked. Which number represents the height, in meters, from which the object was kicked?`;
    
    const correctAnswer = initialHeight.toString();
    
    const optionsData = [
      { text: "0", isCorrect: false, reason: "0 is the value of $t$ at the moment the object is kicked, not the value of $h$ at that moment; a height of 0 meters would mean the object started on the ground" },
      { text: gravityCoeff.toString(), isCorrect: false, reason: `${gravityCoeff} comes from the term $-${gravityCoeff}t^2$, which describes how gravity slows the object (half of 9.8 meters per second squared), not its starting height` },
      { text: velocityCoeff.toString(), isCorrect: false, reason: `${velocityCoeff} is the coefficient of $t$, the initial upward speed of the object in meters per second, not its starting height` },
      { text: initialHeight.toString(), isCorrect: true, reason: '' }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. The object is kicked at $t=0$, so its height at that moment is $h = -${gravityCoeff}(0)^2 + ${velocityCoeff}(0) + ${initialHeight} = ${initialHeight}$. So the object was kicked from a height of ${initialHeight} meters, the constant term of the equation. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

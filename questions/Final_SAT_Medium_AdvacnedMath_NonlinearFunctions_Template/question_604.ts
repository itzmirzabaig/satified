import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

export const generator_604 = {
  metadata: {
    id: "604",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const initial = getRandomInt(3, 8) * 100;
    const halfLife = getRandomInt(8, 20);
    
    // Before: the wrong choices were initial/40, initial/100 and 2, with no real slip behind them
    // and the same reason for all three ("may result from conceptual or calculation errors").
    // Now each is a real slip: (0.5)^0 read as 0.5, (0.5)^0 read as 0, or the half life in the
    // exponent taken as the starting count. All four values are distinct: halfLife <= 20 < initial/2.

    // Fixed: \\frac instead of \\\\frac
    const questionText = `The function $f$ models the intensity of an X-ray beam, in number of particles in the X-ray beam, $t$ millimeters below the surface of a sample of iron. According to the model, what is the estimated number of particles in the X-ray beam when it is at the surface of the sample of iron? $$f(t) = ${initial}(0.5)^{\\frac{t}{${halfLife}}}$$`;
    
    const optionsData = [
      { text: `$${initial}$`, isCorrect: true, reason: '' },
      { text: `$${initial / 2}$`, isCorrect: false, reason: `${initial / 2} comes from treating $(0.5)^0$ as $0.5$, but $(0.5)^0 = 1$. The model gives ${initial / 2} particles at ${halfLife} millimeters below the surface, not at the surface` },
      { text: `$0$`, isCorrect: false, reason: `0 comes from treating $(0.5)^0$ as 0, but any nonzero number raised to the power 0 is 1` },
      { text: `$${halfLife}$`, isCorrect: false, reason: `${halfLife} is the number of millimeters it takes for the number of particles to be cut in half, not the number of particles at the surface` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `${initial}`;
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    // Fixed: \\frac instead of \\\\frac
    const explanation = `Choice ${correctLetter} is correct. When the X-ray beam is at the surface, it is $0$ millimeters below the surface, so $t=0$. Substituting $0$ for $t$: $f(0) = ${initial}(0.5)^{\\frac{0}{${halfLife}}} = ${initial}(0.5)^0 = ${initial}(1) = ${initial}$. Therefore, the estimated number of particles at the surface is ${initial}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
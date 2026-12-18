import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

export const generator_593 = {
  metadata: {
    id: "593",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: coeff and xVal could share a factor (6/18, 4/24), so the fractions were shown
    // unreduced; reasons did not name their values. Now redraw until they are coprime (all
    // fractions then reduced), and each reason starts with its value and names the slip.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let coeff: number, xVal: number;
    do {
      coeff = getRandomInt(2, 8);
      xVal = getRandomInt(15, 30);
    } while (gcd(coeff, xVal) !== 1);

    const questionText = `The function $f$ is defined by $f(x)=${coeff}x^{-1}$. What is the value of $f(${xVal})$?`;

    const wrongA = -1 * coeff * xVal;

    const optionsData = [
      { text: `$${wrongA}$`, isCorrect: false, reason: `$${wrongA}$ results from reading $x^{-1}$ as $-x$, which gives $${coeff}(-${xVal}) = ${wrongA}$` },
      { text: `$\\frac{1}{${coeff * xVal}}$`, isCorrect: false, reason: `$\\frac{1}{${coeff * xVal}}$ results from applying the exponent $-1$ to the coefficient too, as if $f(x)$ were $(${coeff}x)^{-1} = \\frac{1}{${coeff}x}$` },
      { text: `$\\frac{${coeff}}{${xVal}}$`, isCorrect: true, reason: '' },
      { text: `$\\frac{${xVal}}{${coeff}}$`, isCorrect: false, reason: `$\\frac{${xVal}}{${coeff}}$ results from applying the exponent $-1$ to the coefficient instead of to $x$, as if $f(x)$ were $${coeff}^{-1}x = \\frac{x}{${coeff}}$` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$\\frac{${coeff}}{${xVal}}$`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. To find $f(${xVal})$, substitute $x = ${xVal}$ into $f(x) = ${coeff}x^{-1}$. The exponent $-1$ applies only to $x$, and $x^{-1} = \\frac{1}{x}$. Therefore, $f(${xVal}) = ${coeff} \\cdot \\frac{1}{${xVal}} = \\frac{${coeff}}{${xVal}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
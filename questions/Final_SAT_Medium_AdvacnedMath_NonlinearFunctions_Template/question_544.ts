import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



// Before: wrong choices were floor(y/2) and twice the larger integer (not real
// slips; floor even changed the value for odd y), reasons were joined with
// semicolons and did not start with their values, products of 1,000 and up had
// no commas, and the explanation never expanded the quadratic. Now d is a
// multiple of k so a sign slip in the factors, (y + Y)(ky - X) = 0, gives the
// whole number X/k as a wrong choice; the other wrong choices are the larger
// integer and the sum of the two integers (answering a different question).
export const generator_544 = {
  metadata: {
    id: "544",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const y = getRandomInt(10, 20);
    const k = getRandomElement([2, 3]);
    const d = k === 2 ? getRandomElement([4, 6, 8, 10, 12, 14]) : getRandomElement([6, 9, 12, 15]);
    const x = k * y + d;
    const product = x * y;
    const signSlip = x / k; // whole number because k divides d
    const sum = x + y;

    const fmtText = (n: number) => n.toLocaleString('en-US');
    const fmtMath = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const questionText = `The product of two positive integers is ${fmtText(product)}. If the first integer is ${d} greater than ${k} times the second integer, what is the smaller of the two integers?`;

    const optionsData = [
      { text: `$${y}$`, isCorrect: true, reason: '' },
      { text: `$${x}$`, isCorrect: false, reason: `${x} is the larger of the two integers, $${k}(${y}) + ${d}$, not the smaller one` },
      { text: `$${signSlip}$`, isCorrect: false, reason: `${signSlip} comes from a sign error in the factors, writing $(y + ${y})(${k}y - ${x}) = 0$ and taking $y = \\frac{${x}}{${k}}$; if the smaller integer were ${signSlip}, the larger would be ${k * signSlip + d} and the product would be ${fmtText(signSlip * (k * signSlip + d))}, not ${fmtText(product)}` },
      { text: `$${sum}$`, isCorrect: false, reason: `${sum} is the sum of the two integers, $${x} + ${y}$, not the smaller integer` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$${y}$`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Let the smaller integer be $y$ and the larger integer be $x$. Then $xy = ${fmtMath(product)}$ and $x = ${k}y + ${d}$. Substituting the second equation into the first gives $(${k}y + ${d})y = ${fmtMath(product)}$, or $${k}y^2 + ${d}y - ${fmtMath(product)} = 0$. This factors as $(y - ${y})(${k}y + ${x}) = 0$, so $y = ${y}$ or $y = -\\frac{${x}}{${k}} = -${signSlip}$. Since both integers are positive, $y = ${y}$. The larger integer is then $x = ${k}(${y}) + ${d} = ${x}$, and $${x} \\cdot ${y} = ${fmtMath(product)}$, so the smaller of the two integers is ${y}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

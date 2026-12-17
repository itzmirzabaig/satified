import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_549 = {
  metadata: {
    id: "549",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const minValue = getRandomInt(30, 80);

    const questionText = `The function $g$ is defined by $g(x) = x^2 + ${minValue}$. What is the minimum value of $g(x)$?`;

    const correctAnswer = `$${minValue}$`;

    // Fixed: the wrong choices 2m ("adding m + m") and m^2 ("squaring m") were not
    // real slips, m^2 had no comma, and the reasons were joined with "incorrect;".
    // Now: 0 (the x value of the vertex), -m (sign slip) and g(1) = m + 1
    // (assuming the smallest x is 1).
    const optionsData = [
      { text: `$0$`, isCorrect: false, reason: `0 is the value of $x$ at which the minimum occurs, and also the minimum of $x^2$ alone, but $g$ adds ${minValue} to $x^2$` },
      { text: `$${minValue}$`, isCorrect: true, reason: '' },
      { text: `$-${minValue}$`, isCorrect: false, reason: `$-${minValue}$ has the wrong sign; $x^2\\geq 0$, so $g(x)=x^2+${minValue}$ is never less than ${minValue}, let alone negative` },
      { text: `$${minValue + 1}$`, isCorrect: false, reason: `${minValue + 1} is $g(1)=1^2+${minValue}$, the value at $x=1$; $x$ can be 0, which gives the smaller value $g(0)=${minValue}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The graph of $g(x) = x^2 + ${minValue}$ is a parabola that opens upward, so its minimum value occurs at the vertex. Since $x^2 \\geq 0$ for every real number $x$, with equality when $x = 0$, the smallest possible value of $g(x)$ is $g(0) = 0^2 + ${minValue} = ${minValue}$, which occurs at $x = 0$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

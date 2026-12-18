import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_594 = {
  metadata: {
    id: "594",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: every draw was identical (f, c, choices f(0) to f(3)), and the reasons were joined
    // with "is incorrect; this is". Now the function and constant letters vary, one wrong choice
    // is the real slip of using c as the input, the other inputs vary, and each reason starts
    // with its expression.
    const fn = getRandomElement(['f', 'g', 'h', 'p']);
    const c = getRandomElement(['c', 'b', 'k', 'd']);
    const [k1, k2] = shuffle([-2, -1, 1, 2, 3]).slice(0, 2).sort((a, b) => a - b);
    const questionText = `In the $xy$-plane, the $y$-coordinate of the $y$-intercept of the graph of the function $${fn}$ is $${c}$. Which of the following must be equal to $${c}$?`;

    const wrongInput = (k: number) => ({
      text: `$${fn}(${k})$`,
      isCorrect: false,
      reason: `$${fn}(${k})$ is the $y$-coordinate of the point on the graph where $x = ${k}$, and that point is not on the $y$-axis because its $x$-coordinate is not $0$`
    });
    const optionsData = [
      { text: `$${fn}(0)$`, isCorrect: true, reason: '' },
      { text: `$${fn}(${c})$`, isCorrect: false, reason: `$${fn}(${c})$ uses $${c}$ as the input, but $${c}$ is the output at the $y$-intercept, and the input there is $x = 0$` },
      wrongInput(k1),
      wrongInput(k2)
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$${fn}(0)$`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The $y$-intercept of a graph is the point where the graph crosses the $y$-axis. At any point on the $y$-axis, the $x$-coordinate is $0$. Therefore, the $y$-intercept of the graph of $${fn}$ is the point $(0, ${fn}(0))$, and its $y$-coordinate is $${fn}(0)$. Since this $y$-coordinate is given as $${c}$, it must be true that $${c} = ${fn}(0)$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
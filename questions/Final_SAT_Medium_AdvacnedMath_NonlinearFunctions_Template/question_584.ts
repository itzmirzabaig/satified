import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_584 = {
  metadata: {
    id: "584",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const constant = getRandomInt(20, 99);
    
    const questionText = `$$p(x)+${constant}=x^2$$ The given equation relates the value of $x$ and its corresponding value of $p(x)$ for the function $p$. What is the minimum value of the function $p$?`;
    
    // Fixed: squares of 1,000 or more were shown without a comma (8649), the
    // explanation wrote (x-0)^2 and the reasons did not start with their
    // values. Now the squares use {,}, the explanation argues from x^2 >= 0
    // and each reason names its value.
    const sq = constant * constant;
    const sqTex = sq.toLocaleString('en-US').replace(/,/g, '{,}');

    const optionsData = [
      { text: `$-${sqTex}$`, isCorrect: false, reason: `$-${sqTex}$ is the opposite of $${constant}^2$, which comes from squaring ${constant} instead of subtracting it from $x^2$` },
      { text: `$-${constant}$`, isCorrect: true, reason: "" },
      { text: `$${constant}$`, isCorrect: false, reason: `${constant} drops the negative sign, since subtracting ${constant} from both sides of the equation gives $p(x) = x^2 - ${constant}$, not $x^2 + ${constant}$` },
      { text: `$${sqTex}$`, isCorrect: false, reason: `$${sqTex}$ is $${constant}^2$, which squares ${constant} instead of subtracting it and also ignores the negative sign` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$-${constant}$`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. To find the minimum value of the function $p$, first rewrite the given equation by subtracting ${constant} from both sides: $$p(x) = x^2 - ${constant}$$ Since the coefficient of the $x^2$ term is positive, the graph of $p$ is a parabola that opens upward, so the minimum value of the function occurs at the vertex. The square $x^2$ is never negative, and its least value is $0$, when $x = 0$. So the least value of $p(x) = x^2 - ${constant}$ is $0 - ${constant} = -${constant}$, and the vertex of the graph is $(0, -${constant})$. Therefore, the minimum value of the function $p$ is $-${constant}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_608 = {
  metadata: {
    id: "608",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const tNice = getRandomInt(10, 20);
    const h0 = 16 * tNice * tNice;
    // Before: heights of 1,600 and up printed without a comma, the stem said "approximately" for an
    // exact whole answer with .00 on every choice, and two wrong choices were half the answer and 7
    // times the answer ("conceptual or calculation errors"). Now each wrong choice is a real slip:
    // stopping at t^2, skipping the division by 16, or dividing the square root by 16 instead of 4.
    const h0Math = h0.toLocaleString('en-US').replace(/,/g, '{,}');
    const tSq = tNice * tNice;
    const sqrtH0 = 4 * tNice;
    const quarter = tNice / 4;

    const questionText = `The function $h(t) = -16t^2 + b$ estimates an object's height, in feet, above the ground $t$ seconds after the object is dropped, where $b$ is a constant. The function estimates that the object is $${h0Math}$ feet above the ground when it is dropped at $t = 0$. How many seconds after being dropped does the function estimate the object will hit the ground?`;

    const optionsData = [
      { text: `$${tNice}$`, isCorrect: true, reason: '' },
      { text: `$${tSq}$`, isCorrect: false, reason: `$${tSq}$ is the value of $t^2$, so it leaves out taking the square root to find $t$` },
      { text: `$${sqrtH0}$`, isCorrect: false, reason: `$${sqrtH0}$ is the square root of $${h0Math}$, which skips dividing by $16$ before taking the square root` },
      { text: `$${quarter}$`, isCorrect: false, reason: `$${quarter}$ comes from taking the square root of $${h0Math}$ and then dividing by $16$, but $\\sqrt{${h0Math} \\div 16}$ equals $\\sqrt{${h0Math}} \\div 4$, not $\\sqrt{${h0Math}} \\div 16$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. At $t = 0$, $h(0) = b$, so $b = ${h0Math}$ and $h(t) = -16t^2 + ${h0Math}$. The object hits the ground when $h(t) = 0$, so $0 = -16t^2 + ${h0Math}$. Adding $16t^2$ to both sides gives $16t^2 = ${h0Math}$. Dividing both sides by $16$ gives $t^2 = ${tSq}$. Since $t$ is a time after the drop, it is positive, so $t = \\sqrt{${tSq}} = ${tNice}$. The function estimates that the object hits the ground $${tNice}$ seconds after it is dropped. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

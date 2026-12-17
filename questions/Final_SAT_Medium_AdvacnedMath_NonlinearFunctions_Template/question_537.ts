import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_537 = {
  metadata: {
    id: "537",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: the starting value 1,000+ was written "1200" in the choices and
    // explanation and "1,200" (plain comma) inside math in the stem; the
    // 0.10 and 2.0 bases kept trailing zeros; reasons did not name the base
    // they discussed. Now numbers inside math use {,}, decimals have no
    // trailing zeros, and each reason starts from its base value.
    const initial = getRandomInt(8, 20) * 100;
    const rate = getRandomInt(5, 12);
    const growthFactor = String((100 + rate) / 100); // e.g. 1.09
    const rateDecimal = String(rate / 100); // e.g. 0.09
    const tenTimes = String((10 + rate) / 10); // decimal slip: 1 + rate/10, e.g. 1.9
    const initM = initial.toLocaleString('en-US').replace(/,/g, '{,}');

    const questionText = `A company has a newsletter. In January 2018, there were ${initial.toLocaleString('en-US')} customers subscribed to the newsletter. For the next 24 months after January 2018, the total number of customers subscribed to the newsletter each month was ${rate}% greater than the total number subscribed the previous month. Which equation gives the total number of customers, $c$, subscribed to the company's newsletter $m$ months after January 2018, where $m \\le 24$?`;

    const optionsData = [
      {
        text: `$c = ${initM}(${rateDecimal})^{m}$`,
        isCorrect: false,
        reason: `the base ${rateDecimal} is only the ${rate}% increase, so each month the number would be multiplied by ${rateDecimal}, a decrease of ${100 - rate}% per month instead of an increase of ${rate}%`
      },
      { text: `$c = ${initM}(${growthFactor})^{m}$`, isCorrect: true, reason: '' },
      {
        text: `$c = ${initM}(${tenTimes})^{m}$`,
        isCorrect: false,
        reason: `the base ${tenTimes} comes from writing ${rate}% as ${rate / 10} instead of ${rateDecimal}, which models an increase of ${rate * 10}% per month instead of ${rate}%`
      },
      {
        text: `$c = ${initM}(${rate})^{m}$`,
        isCorrect: false,
        reason: `the base ${rate} multiplies the number of customers by ${rate} each month, an increase of ${((rate - 1) * 100).toLocaleString('en-US')}% per month instead of ${rate}%`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The number of customers is multiplied by the same factor each month, so it grows exponentially. The starting value in January 2018 is ${initial.toLocaleString('en-US')}. Each month the number is ${rate}% greater than the previous month, so the growth factor is $1 + \\frac{${rate}}{100} = ${growthFactor}$. An exponential model has the form $c = a(b)^{m}$, where $a$ is the starting value and $b$ is the growth factor, which gives $c = ${initM}(${growthFactor})^{m}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

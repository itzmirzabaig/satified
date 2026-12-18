import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 575
 *
 * Fixed: the starting value (3,000 to 8,000) printed with no comma in the stem
 * and explanation; the reasons were joined with semicolons ("is incorrect;")
 * and did not start from a value. Now commas (plain text) and {,} (math), and
 * each reason names the value it gets wrong (for example the first year's
 * increase, initial times the rate).
 */
export const generator_575 = {
  metadata: {
    id: "575",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const initial = getRandomInt(30, 80) * 100;
    const growthRate = getRandomInt(70, 95);
    // Display factor exactly matches growthRate: 83 -> "1.83", 70 -> "1.7"
    const factorStr = String((100 + growthRate) / 100);
    const rateStr = String(growthRate / 100);
    const t = (v: number) => v.toLocaleString('en-US');          // plain text
    const m = (v: number) => t(v).replace(/,/g, '{,}');           // inside math
    const firstIncrease = initial * growthRate / 100;             // whole, since initial is a multiple of 100

    const questionText = `The equation $D = ${m(initial)}(${factorStr})^t$ estimates the global data traffic $D$, in terabytes, for the year that is $t$ years after 2010. What is the best interpretation of the number ${t(initial)} in this context?`;

    const optionsData = [
      { text: `The estimated amount of increase of data traffic, in terabytes, each year`, isCorrect: false, reason: `the increase from 2010 to 2011 is $${m(initial)}(${rateStr})=${m(firstIncrease)}$ terabytes, not ${t(initial)}, and since the equation is exponential, the amount of increase grows each year rather than staying the same` },
      { text: `The estimated percent increase in the data traffic, in terabytes, each year`, isCorrect: false, reason: `the percent increase each year is ${growthRate}%, which comes from the factor $${factorStr}=1+${rateStr}$, not ${t(initial)}` },
      { text: `The estimated data traffic, in terabytes, for the year that is $t$ years after 2010`, isCorrect: false, reason: `the estimated data traffic for the year that is $t$ years after 2010 is $D$, which changes with $t$; the number ${t(initial)} is the value of $D$ only when $t=0$` },
      { text: `The estimated data traffic, in terabytes, in 2010`, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `The estimated data traffic, in terabytes, in 2010`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Since $t$ represents the number of years after 2010, the estimated data traffic in 2010 is the value of $D$ when $t=0$. Substituting 0 for $t$ in the given equation yields $D=${m(initial)}(${factorStr})^{0}=${m(initial)}(1)=${m(initial)}$. Thus, ${t(initial)} represents the estimated data traffic, in terabytes, in 2010. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

export const generator_588 = {
  metadata: {
    id: "588",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const initial = getRandomInt(2, 8) * 10000;
    const doublingTime = getRandomInt(400, 1200);
    
    // Before: the initial count (20000 to 80000) had no comma in math, and the reasons named
    // no values. Now {,} in math and each reason starts with its value and names the slip.
    const initTex = initial.toLocaleString('en-US').replace(/,/g, '{,}');
    const initTxt = initial.toLocaleString('en-US');
    // Doubling times of 1,000 and up also get commas (1,063 in text, 1{,}063 in math).
    const dTxt = doublingTime.toLocaleString('en-US');
    const dTex = dTxt.replace(/,/g, '{,}');
    const d2Txt = (2 * doublingTime).toLocaleString('en-US');
    const d2Tex = d2Txt.replace(/,/g, '{,}');
    const questionText = `The function $f(t) = ${initTex}(2)^{\\frac{t}{${dTex}}}$ gives the number of bacteria in a population $t$ minutes after an initial observation. How much time, in minutes, does it take for the number of bacteria in the population to double?`;

    const optionsData = [
      { text: `$2$`, isCorrect: false, reason: `2 is the growth factor in the base of the power, not the time it takes to double` },
      { text: `$${dTex}$`, isCorrect: true, reason: '' },
      { text: `$${d2Tex}$`, isCorrect: false, reason: `${d2Txt} is twice the doubling time, which is when the exponent equals 2 and the population has quadrupled` },
      { text: `$${initTex}$`, isCorrect: false, reason: `${initTxt} is the number of bacteria at the initial observation, not a time` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$${dTex}$`; // same text as the correct option, so the grader matches it
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. At $t = 0$, the population is $f(0) = ${initTex}(2)^{0} = ${initTex}$. The population has doubled when the factor $(2)^{\\frac{t}{${dTex}}}$ equals $2$, which happens when the exponent $\\frac{t}{${dTex}}$ equals $1$. Solving $\\frac{t}{${dTex}} = 1$ gives $t = ${dTex}$, and then $f(${dTex}) = ${initTex}(2) = ${(2 * initial).toLocaleString('en-US').replace(/,/g, '{,}')}$, which is twice the initial count. Therefore, it takes ${dTxt} minutes for the population to double. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
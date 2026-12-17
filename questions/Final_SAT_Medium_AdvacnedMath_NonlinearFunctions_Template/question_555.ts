import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_555 = {
  metadata: {
    id: "555",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const initial = getRandomInt(20, 50) * 100;
    const decayFactor = (getRandomInt(70, 85) / 100);
    const percentDecrease = Math.round((1 - decayFactor) * 100);
    
    const endValue = Math.round(initial * Math.pow(decayFactor, 8));
    // Fixed: the stem had \\leq written with a doubled backslash, which rendered as
    // "x leq 8"; numbers of 1,000 and up had no commas; reasons were joined with
    // "incorrect;". Now the stem reads 0 <= x <= 8, commas are added, and each
    // reason shows the value that choice really describes.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fmtM = (n: number) => fmt(n).replace(/,/g, '{,}');
    const df8 = Math.pow(decayFactor, 8);

    const questionText = `A conservation scientist implemented a program to reduce the population of a certain species in an area. The function $f(x)=${fmtM(initial)}(${decayFactor})^{x}$ estimates this species' population $x$ years after 2008, where $0 \\leq x \\leq 8$. Which of the following is the best interpretation of ${fmt(initial)} in this context?`;

    const optionsData = [
      { text: `The estimated percent decrease in the population for this species and area every 8 years after 2008`, isCorrect: false, reason: `over 8 years the population is multiplied by $(${decayFactor})^{8}\\approx ${df8.toFixed(2)}$, a decrease of about ${Math.round((1 - df8) * 100)}%, so ${fmt(initial)} is not that percent decrease` },
      { text: `The estimated percent decrease in the population for this species and area each year after 2008`, isCorrect: false, reason: `the base ${decayFactor} means each year's population is ${Math.round(decayFactor * 100)}% of the previous year's, a decrease of ${percentDecrease}% each year, so ${fmt(initial)} is not that percent decrease` },
      { text: `The estimated population for this species and area 8 years after 2008`, isCorrect: false, reason: `the estimated population 8 years after 2008 is $f(8)=${fmtM(initial)}(${decayFactor})^{8}\\approx ${fmtM(endValue)}$, not ${fmt(initial)}` },
      { text: `The estimated initial population for this species and area in 2008`, isCorrect: true, reason: '' }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `The estimated initial population for this species and area in 2008`;
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Substituting 0 for $x$ in the given equation yields $f(0)=${fmtM(initial)}(${decayFactor})^{0}=${fmtM(initial)}(1)=${fmtM(initial)}$. It's given that the function estimates the species' population $x$ years after 2008, so the estimated population in 2008 (when $x=0$) is ${fmt(initial)}. Therefore, the best interpretation of ${fmt(initial)} is the estimated initial population in 2008. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
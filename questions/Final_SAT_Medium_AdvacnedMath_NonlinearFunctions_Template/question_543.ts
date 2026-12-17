import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



// Before: the stem wrote $x \\leq 7$ (double backslash in the output), which
// MathJax rendered as a line break and the letters "leq"; the population (2,000
// to 8,000) had no comma in text or in math; the year bound was always 7; the
// wrong choice reasons were joined with semicolons. Now \leq renders, the
// population is shown as 7,300 in text and 7{,}300 in math, the year bound
// varies from 5 to 10, and each reason starts with what the choice describes
// and its value.
export const generator_543 = {
  metadata: {
    id: "543",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const initial = getRandomInt(20, 80) * 100;
    const decayPct = getRandomInt(70, 90);
    const decayBase = decayPct / 100;
    const percentDecrease = 100 - decayPct;
    const years = getRandomInt(5, 10);

    const fmtText = (n: number) => n.toLocaleString('en-US');
    const fmtMath = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const endValue = Math.round(initial * Math.pow(decayBase, years));
    const totalPctDecrease = Math.round((1 - Math.pow(decayBase, years)) * 100);

    const questionText = `An entomologist recommended a program to reduce a certain invasive beetle population in an area. The function $f(x)=${fmtMath(initial)}(${decayBase})^{x}$ estimates this beetle species' population $x$ years after 2012, where $0 \\leq x \\leq ${years}$. Which of the following is the best interpretation of ${fmtText(initial)} in this context?`;

    const optionsData = [
      { text: `The estimated initial beetle population for this species and area in 2012`, isCorrect: true, reason: '' },
      { text: `The estimated beetle population for this species and area ${years} years after 2012`, isCorrect: false, reason: `the estimated population ${years} years after 2012 is $f(${years})=${fmtMath(initial)}(${decayBase})^{${years}}$, which is about ${fmtText(endValue)}, not ${fmtText(initial)}` },
      { text: `The estimated percent decrease in the beetle population for this species and area each year after 2012`, isCorrect: false, reason: `the estimated percent decrease each year comes from the base ${decayBase}: it is $100\\% - ${decayPct}\\% = ${percentDecrease}\\%$, not ${fmtText(initial)}` },
      { text: `The estimated percent decrease in the beetle population for this species and area every ${years} years after 2012`, isCorrect: false, reason: `the estimated percent decrease over ${years} years is about ${totalPctDecrease}%, found from $1-(${decayBase})^{${years}}$, not ${fmtText(initial)}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `The estimated initial beetle population for this species and area in 2012`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. For an exponential function in the form $f(x)=a(b)^{x}$, where $a$ and $b$ are positive constants and $b<1$, the initial value of $f(x)$, or the value of $f(x)$ when $x=0$, is $a$. In the function $f(x)=${fmtMath(initial)}(${decayBase})^{x}$, substituting $x=0$ yields $f(0)=${fmtMath(initial)}(${decayBase})^{0}=${fmtMath(initial)}(1)=${fmtMath(initial)}$. Since $x$ is the number of years after 2012, $x=0$ is the year 2012, so the best interpretation of ${fmtText(initial)} is the estimated initial beetle population in 2012. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

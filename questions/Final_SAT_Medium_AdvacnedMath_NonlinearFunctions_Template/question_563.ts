import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_563 = {
  metadata: {
    id: "563",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the x+1 form used c / base rounded to 2 decimals, so it was NOT equivalent to the
    // others (c = 25, base 1.2 gave 20.83); coefficients showed trailing zeros (67.50); every wrong
    // reason read "because it while equivalent, the coefficient is not c" (broken grammar, c outside
    // math); and the question always asked about f(0), so the answer was always the plain x form.
    // Now every form is built from an integer coefficient a = f(-1) with exact integer arithmetic,
    // the question asks about f(k) for k = -1, 0, 1 or 2, and each wrong reason names the input
    // whose output its coefficient is.
    const baseNum = getRandomInt(12, 20); // base = baseNum / 10
    const a = getRandomInt(10, 50); // f(-1)

    // Exact decimal string of a * (baseNum / 10)^p for p = 0..3.
    const exactStr = (p: number): string => {
      const num = a * Math.pow(baseNum, p);
      const den = Math.pow(10, p);
      const whole = Math.floor(num / den);
      const frac = num % den;
      if (frac === 0) return `${whole}`;
      return `${whole}.${String(frac).padStart(p, '0')}`.replace(/0+$/, '');
    };
    const baseStr = baseNum % 10 === 0 ? `${baseNum / 10}` : (baseNum / 10).toFixed(1);

    // Form with exponent x - s has coefficient f(s) = a * base^(s + 1).
    const shifts = [-1, 0, 1, 2];
    const expStr = (s: number) => (s === 0 ? 'x' : s < 0 ? `x+${-s}` : `x-${s}`);
    const coef = (s: number) => exactStr(s + 1);
    const formText = (s: number) => `$f(x)=${coef(s)}(${baseStr})^{${expStr(s)}}$`;

    const k = getRandomElement(shifts);
    const c = coef(k);

    const questionText = `For the exponential function $f$, the value of $f(${k})$ is $c$, where $c$ is a constant. Which of the following equivalent forms of the function $f$ shows the value of $c$ as the coefficient?`;

    const optionsData = shifts.map(s => ({
      text: formText(s),
      isCorrect: s === k,
      reason: s === k
        ? ''
        : `its coefficient, ${coef(s)}, is the value of $f(${s})$, since the exponent $${expStr(s)}$ equals 0 when $x = ${s}$; the value of $f(${k})$ is ${c}`
    }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = formText(k);

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. In a form $f(x)=A(${baseStr})^{x-h}$, the exponent equals 0 when $x = h$, so $f(h) = A(${baseStr})^0 = A$. That is, the coefficient $A$ is the value of $f$ at the input that makes the exponent 0. In choice ${correctLetter}, the exponent is $${expStr(k)}$, which equals 0 when $x = ${k}$: $f(${k}) = ${c}(${baseStr})^0 = ${c}(1) = ${c}$. So $c = ${c}$, and this form shows $c$ as its coefficient. The four forms are equivalent because $A(${baseStr})^{x-h} = ${baseStr}A(${baseStr})^{x-(h+1)}$: lowering the exponent by 1 multiplies the coefficient by ${baseStr}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

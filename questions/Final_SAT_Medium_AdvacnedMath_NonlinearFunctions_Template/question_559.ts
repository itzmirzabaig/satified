import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_559 = {
  metadata: {
    id: "559",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: the initial amount was any whole number, so the year 1 and year 2 amounts were
    // silently rounded to cents, the stem never said so, and the explanation just stated the
    // rate without getting it from the table. Wrong choice reasons named no values.
    // Now the initial amount is a multiple of 10, so the year 1 amount is exact to the cent
    // (442.00 x 1.004 style division gives the growth factor exactly); only year 2 is rounded,
    // and the stem says the amounts are rounded to the nearest cent.
    const m = getRandomInt(30, 90);
    const initialAmount = 10 * m;
    const k = getRandomInt(2, 8);
    const rateDecimal = k / 1000;

    // Amounts in whole cents, computed with integers.
    const cents0 = initialAmount * 100;
    const cents1 = cents0 + m * k; // P(1 + k/1000) in cents, exact
    const cents2Exact = (m * (1000 + k) * (1000 + k)) / 1000; // P(1 + k/1000)^2 in cents
    const cents2 = Math.round(cents2Exact);
    const fmtCents = (c: number) => (c / 100).toFixed(2);

    const year0 = fmtCents(cents0);
    const year1 = fmtCents(cents1);
    const year2 = fmtCents(cents2);
    // Exact value of P(1 + r)^2 = m(1000 + k)^2 / 100000, written without float error.
    const n2 = m * (1000 + k) * (1000 + k);
    const year2Exact = `${Math.floor(n2 / 100000)}.${String(n2 % 100000).padStart(5, '0')}`.replace(/0+$/, '').replace(/\.$/, '');
    const year2IsExact = Number.isInteger(cents2Exact);
    const growthString = (1 + rateDecimal).toFixed(3);

    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="border: 1px solid currentColor; padding: 8px;">Time (years)</th><th style="border: 1px solid currentColor; padding: 8px;">Total amount (dollars)</th></tr></thead><tbody><tr><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">0</td><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${year0}</td></tr><tr><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">1</td><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${year1}</td></tr><tr><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">2</td><td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${year2}</td></tr></tbody></table>`;
    
    const questionText = `A student opened a savings account at a bank. The table shows the exponential relationship between the time $t$, in years, since the account was opened and the total amount $n$, in dollars, in the account, rounded to the nearest cent. If the student made no additional deposits or withdrawals, which of the following equations best represents the relationship between $t$ and $n$?`;

    const rateString = rateDecimal.toFixed(3);

    const optionsData = [
      { text: `$n = (1 + ${initialAmount})^t$`, isCorrect: false, reason: `this equation uses the initial amount, ${initialAmount}, in place of the growth rate and leaves out the starting amount, so at $t=0$ it gives $n=1$ instead of $n=${initialAmount}$` },
      { text: `$n = (1 + ${rateString})^t$`, isCorrect: false, reason: `this equation has the correct growth factor, ${growthString}, but leaves out the initial amount, so at $t=0$ it gives $n=1$ instead of $n=${initialAmount}$` },
      { text: `$n = ${initialAmount}(1 + ${rateString})^t$`, isCorrect: true, reason: '' },
      { text: `$n = ${rateString}(1 + ${initialAmount})^t$`, isCorrect: false, reason: `this equation swaps the initial amount, ${initialAmount}, and the growth rate, ${rateString}, so at $t=0$ it gives $n=${rateString}$ instead of $n=${initialAmount}$` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `$n = ${initialAmount}(1 + ${rateString})^t$`;
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const year2Check = year2IsExact
      ? `$${initialAmount}(${growthString})^2 = ${year2}$`
      : `$${initialAmount}(${growthString})^2 = ${year2Exact} \\approx ${year2}$`;
    const explanation = `Choice ${correctLetter} is correct. An exponential growth relationship can be written as $n = P(1 + r)^t$, where $P$ is the amount at $t=0$ and $1 + r$ is the factor the amount is multiplied by each year. From the table, when $t=0$, $n=${year0}$, so $P=${initialAmount}$. Dividing the amount at $t=1$ by the amount at $t=0$ gives $\\frac{${year1}}{${year0}} = ${growthString}$, so $1 + r = 1 + ${rateString}$ and the growth rate is $r = ${rateString}$, or ${(rateDecimal * 100).toFixed(1)}% per year. As a check, ${year2Check}, which matches the amount in the table for $t=2$. Therefore, the equation is $n = ${initialAmount}(1 + ${rateString})^t$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
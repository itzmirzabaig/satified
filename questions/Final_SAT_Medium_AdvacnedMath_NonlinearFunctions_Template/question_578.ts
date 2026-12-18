import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_578 = {
  metadata: {
    id: "578",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the explanation wrote \\\\frac (a TeX line break, shown as "frac"),
    // the stem attached random sales figures and rates to real United States
    // CD sales (false facts), the base 18 was called "extreme decay" though it
    // is growth, reasons named no values, decimals showed trailing zeros (0.90)
    // and the years never changed. Now the setting is a certain country, the
    // start year varies, decimals are exact and each reason names its value.
    // The stem also showed a literal backslash (18\%): \% outside math is not
    // processed, so plain % is used outside $...$.
    const initial = getRandomInt(4, 8) * 100;
    const rate = getRandomInt(10, 20);
    const startYear = getRandomInt(2003, 2008);
    const endYear = startYear + 9;
    const keep = 100 - rate;
    // Exact decimals without trailing zeros (10 -> 0.1, 90 -> 0.9, 120 -> 1.2)
    const dec = (n: number) => String(n / 100);
    const decayStr = dec(keep);
    const rateStr = dec(rate);
    const growthStr = dec(100 + rate);

    const questionText = `From ${startYear} through ${endYear}, the number of music CDs sold in a certain country declined each year by approximately ${rate}% of the number sold the preceding year. In ${startYear}, approximately $${initial}$ million CDs were sold in the country. Of the following, which best models $C$, the number of millions of CDs sold in the country, $t$ years after ${startYear}?`;

    const optionsData = [
      { text: `$C = ${initial}(${rateStr})^t$`, isCorrect: false, reason: `${rateStr} is the ${rate}% decline written as a decimal, which is the fraction of sales lost each year, but the base must be the fraction kept each year, $1 - ${rateStr} = ${decayStr}$` },
      { text: `$C = ${initial}(${decayStr})^t$`, isCorrect: true, reason: '' },
      { text: `$C = ${initial}(${growthStr})^t$`, isCorrect: false, reason: `${growthStr} is $1 + ${rateStr}$, which models sales increasing by ${rate}% each year instead of declining` },
      { text: `$C = ${initial}(${rate})^t$`, isCorrect: false, reason: `${rate} is the percent used as the base, which would multiply the sales by ${rate} each year` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Each year the number of CDs sold is ${rate}% less than the year before, so each year's sales are $100\\% - ${rate}\\% = ${keep}\\%$ of the preceding year's sales. As a decimal, ${keep}% is $${decayStr}$, so the sales are multiplied by $${decayStr}$ once for each year after ${startYear}. Starting from $${initial}$ million CDs in ${startYear}, the number of millions of CDs sold $t$ years after ${startYear} is $C = ${initial}(${decayStr})^t$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
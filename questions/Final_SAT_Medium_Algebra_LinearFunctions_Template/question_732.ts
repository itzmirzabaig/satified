import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 732
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [1991: 57, 2011: 224, find 2015]
 * - Difficulty factors: [Linear extrapolation over time]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - multi-step calculation]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_732 = {
  metadata: {
    id: "732",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the explanation did not start with "The correct answer is", showed a rounded rate
    // such as 9.41 as if it were exact, put a multiplication with the × sign outside math, and
    // added a rounded increase; it also always asked for the year after the two given years.
    // Now the rate and the change are kept as exact fractions (a decimal is shown with = only
    // when it is exact, otherwise with \approx), draws whose value sits too close to a half are
    // redrawn so rounding is never in doubt, and the unknown year is either after the two given
    // years or between them.
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const frac = (n: number, d: number) => {
      const g = gcd(n, d);
      const nn = n / g, dd = d / g;
      return dd === 1 ? `${nn}` : `\\frac{${nn}}{${dd}}`;
    };
    // Decimal of n/d: "= value" when it ends within 2 places, otherwise "\approx value".
    const dec = (n: number, d: number) => {
      if ((n * 100) % d === 0) return `= ${String(Number((n / d).toFixed(2)))}`;
      return `\\approx ${(n / d).toFixed(2)}`;
    };

    let questionText = '';
    let explanation = '';
    let answer = 0;
    for (let tries = 0; tries < 200; tries++) {
      const startYear = getRandomInt(1990, 2000);
      const midYear = startYear + getRandomInt(15, 25);
      const startPop = getRandomInt(40, 80);
      const midPop = getRandomInt(180, 280);
      const yearsDiff = midYear - startYear;
      const popDiff = midPop - startPop;
      const after = Math.random() < 0.5;
      // The unknown year is after midYear (as before) or strictly between the two given years.
      const year = after ? midYear + getRandomInt(3, 6) : startYear + getRandomInt(3, yearsDiff - 3);
      const baseYear = after ? midYear : startYear;
      const basePop = after ? midPop : startPop;
      const k = year - baseYear;
      // Exact value is basePop + popDiff*k/yearsDiff; skip draws near a half.
      const changeNum = popDiff * k;
      const exact = basePop + changeNum / yearsDiff;
      const part = exact - Math.floor(exact);
      if (Math.abs(part - 0.5) < 0.02) continue;
      answer = Math.round(exact);
      const endYear = after ? year : midYear;
      // The stem says the population "was" these values, so keep every year in the past.
      if (endYear > 2024) continue;
      const listed = after
        ? `${startPop} thousand in ${startYear}, ${midPop} thousand in ${midYear}, and $x$ thousand in ${year}`
        : `${startPop} thousand in ${startYear}, $x$ thousand in ${year}, and ${midPop} thousand in ${midYear}`;
      questionText = `A linear model estimates the population of a city from ${startYear} to ${endYear}. The model estimates the population was ${listed}. To the nearest whole number, what is the value of $x$?`;
      const rateFrac = frac(popDiff, yearsDiff);
      const rateStep = gcd(popDiff, yearsDiff) === 1 ? `\\frac{${popDiff}}{${yearsDiff}}` : `\\frac{${popDiff}}{${yearsDiff}} = ${rateFrac}`;
      const changeText = dec(changeNum, yearsDiff);
      const exactText = dec(basePop * yearsDiff + changeNum, yearsDiff);
      explanation = `The correct answer is ${answer}. The population changes at a constant rate of $\\frac{${midPop} - ${startPop}}{${midYear} - ${startYear}} = ${rateStep}$ thousand per year. From ${baseYear} to ${year} is $${year} - ${baseYear} = ${k}$ years, so the population increases by $${rateFrac}(${k}) ${changeText}$ thousand. Then $x = ${basePop} + ${rateFrac}(${k}) ${exactText}$${Number.isInteger(exact) ? '' : `, which rounds to $${answer}$`}.`;
      break;
    }

    return {
      questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation
    };
  }
};

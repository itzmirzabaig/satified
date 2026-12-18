import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 566
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 233, growth: 70% every 2 days, base 1.70, exponent x/2]
 * - Difficulty factors: [Periodic growth rate, setting up exponent for time period]
 * - Distractor patterns: [A/B: wrong base (decay), D: wrong exponent (2x instead of x/2)]
 * - Constraints: [Growth over 2-day periods, so exponent is x/2]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - word problem]
 */

export const generator_566 = {
  metadata: {
    id: "566",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: 233 views, 70% every 2 days
    // Randomize: initial (150-400), growth rate (50-80%), period (2-4 days)
    const initial = getRandomInt(15, 40) * 10; // 150 to 400
    const rate = getRandomInt(50, 80); // 50% to 80%
    const growthFactor = 1 + rate/100;
    const period = getRandomInt(2, 4); // 2 to 4 days
    
    // STEP 2: Calculate derived values
    
    // STEP 3: Build question text
    // Before: the stem and explanation printed "56\%" (a TeX escape outside math shows the
    // backslash), the explanation said "3-day periods" (hyphenated), factors like 1.50 kept a
    // trailing zero, and two reasons named no values ("uses the wrong exponent structure").
    // Now % is plain text, numbers are trimmed, and each reason works out what the choice does
    // after one period of ${period} days.
    const questionText = `On April 1, there were ${initial} views of an advertisement posted on a website. Every ${period} days after April 1, the number of views of the advertisement had increased by ${rate}% of the number of views ${period} days earlier. The function $f$ gives the predicted number of views $x$ days after April 1. Which equation defines $f$?`;

    // STEP 4: Create options with tracking
    const trim = (n: number) => n.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    const rateDecimal = trim(rate / 100);
    const factorStr = trim(growthFactor);
    const p3 = period * period;

    const optionsData = [
      { text: `$f(x)=${initial}(${rateDecimal})^{\\frac{x}{${period}}}$`, isCorrect: false, reason: `it uses the rate of increase, ${rateDecimal}, as the base instead of the growth factor $1 + ${rateDecimal} = ${factorStr}$; a base less than 1 would make the views fall to ${rate}% of the earlier number every ${period} days` },
      { text: `$f(x)=${initial}(${rateDecimal})^{${period}x}$`, isCorrect: false, reason: `it uses the rate of increase, ${rateDecimal}, as the base, so the views would decrease, and its exponent $${period}x$ equals ${p3} after ${period} days instead of 1` },
      { text: `$f(x)=${initial}(${factorStr})^{\\frac{x}{${period}}}$`, isCorrect: true, reason: '' },
      { text: `$f(x)=${initial}(${factorStr})^{${period}x}$`, isCorrect: false, reason: `its exponent $${period}x$ equals ${p3} when $x = ${period}$, so after ${period} days the views would be multiplied by ${factorStr} a total of ${p3} times instead of once` }
    ];
    
    // STEP 5: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    // Fixed: \\frac instead of \\\\frac
    const correctAnswer = `$f(x)=${initial}(${factorStr})^{\\frac{x}{${period}}}$`;

    // STEP 6: Build explanation with dynamic letters
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The number of views on April 1, when $x = 0$, is ${initial}. An increase of ${rate}% means each new number of views is the earlier number plus ${rate}% of it, so the growth factor is $1 + \\frac{${rate}}{100} = ${factorStr}$. This increase happens once every ${period} days, so after $x$ days the number of periods of ${period} days is $\\frac{x}{${period}}$, and the views have been multiplied by ${factorStr} that many times. Therefore, $f(x) = ${initial}(${factorStr})^{\\frac{x}{${period}}}$. As a check, the exponent is $\\frac{${period}}{${period}} = 1$ when $x = ${period}$, so $f(${period}) = ${initial}(${factorStr}) = ${trim(initial * (100 + rate) / 100)}$, which is ${rate}% more than ${initial}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    // STEP 7: Return question data
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
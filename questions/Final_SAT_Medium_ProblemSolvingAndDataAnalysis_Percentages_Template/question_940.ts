import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 940
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [percentage: 9%, correct: 1.09x]
 * - Difficulty factors: [Same as 7cab9fe1 - percent increase expression]
 * - Distractor patterns: [B: just 0.09x (the increase), C: x+9 (adding 9 instead of 9%), D: x+0.09 (adding number not percent)]
 * - Constraints: [Must use 1 + percent/100 format]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (site Q1411 review): the explanation wrote the percent with a literal
 * backslash in plain prose (the page showed a backslash before the % sign),
 * the choices and the x in the reasons were plain text instead of math, one
 * reason could print a wrong article ("a 85% decrease"), x + 0.10 kept a
 * trailing zero, and it only ever asked about an increase. Now it asks about
 * an increase or a decrease, everything is typeset, articles follow how the
 * number is read, and each reason names its expression and slip.
 */

export const generator_940 = {
  metadata: {
    id: "940",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values
    const percent = getRandomInt(5, 15); // 5% to 15%
    const increase = Math.random() < 0.6;
    const clean = (v: number) => v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
    // a/an by how the number is read aloud ("an 8%", "an 85%", "an 11%")
    const art = (n: number) => (n === 8 || n === 11 || n === 18 || (n >= 80 && n <= 89) ? 'an' : 'a');

    // STEP 2: Create options
    const decimal = clean(percent / 100);                                  // 0.09
    const multiplier = clean((increase ? 100 + percent : 100 - percent) / 100); // 1.09 or 0.91
    const sign = increase ? '+' : '-';
    const change = increase ? 'increase' : 'decrease';
    const verbing = increase ? 'increasing' : 'decreasing';
    const keep = 100 - percent; // 0.09x keeps only 9% of x, which is a decrease of 91%

    const optionsData = [
      { text: `$${multiplier}x$`, isCorrect: true, reason: '' },
      { text: `$${decimal}x$`, isCorrect: false, reason: `$${decimal}x$ is only the amount of the ${change}, ${percent}% of $x$; replacing $x$ with $${decimal}x$ would be ${art(keep)} ${keep}% decrease` },
      { text: `$x ${sign} ${percent}$`, isCorrect: false, reason: `$x ${sign} ${percent}$ ${increase ? 'adds' : 'subtracts'} the number ${percent} instead of ${percent}% of $x$` },
      { text: `$x ${sign} ${decimal}$`, isCorrect: false, reason: `$x ${sign} ${decimal}$ ${increase ? 'adds' : 'subtracts'} the number ${decimal} instead of ${decimal} times $x$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Return question data
    return {
      questionText: `Which of the following represents the result of ${verbing} the quantity $x$ by ${percent}%, where $x > 0$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${multiplier}x$`,
      explanation: `Choice ${correctOption.letter} is correct. The ${change} is ${percent}% of $x$, which is $${decimal}x$. ${increase ? 'Adding this to' : 'Subtracting this from'} the original quantity gives $x ${sign} ${decimal}x = ${multiplier}x$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

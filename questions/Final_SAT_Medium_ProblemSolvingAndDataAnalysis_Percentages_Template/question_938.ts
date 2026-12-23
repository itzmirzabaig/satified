import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 938
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [percentage: 43%, variable: w]
 * - Difficulty factors: [Algebraic expression with percent increase, converting to decimal multiplier]
 * - Distractor patterns: [B: decrease (1-0.43), C: multiply by 43 (forgot decimal), D: just the increase (0.43w)]
 * - Constraints: [Correct form is 1.43w = w + 0.43w]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (site Q1409 review): the explanation wrote the percent with a literal
 * backslash in plain prose (the page showed a backslash before the % sign),
 * the choices were plain text instead of math, no wrong choice reason named
 * its value, and it only ever asked about an increase. Now it asks about an
 * increase or a decrease, the choices are typeset, the "multiply by 35"
 * choice is replaced by the common slip of adding or subtracting the number
 * 35 itself, and every reason names its expression. 50% is skipped because
 * 0.5w would appear twice.
 */

export const generator_938 = {
  metadata: {
    id: "938",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values
    let percent = 0;
    do { percent = getRandomInt(11, 79); } while (percent === 50); // at 50%, 0.5w would be two choices
    const increase = Math.random() < 0.6;
    const clean = (x: number) => x.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');

    // STEP 2: Create options
    const decimal = clean(percent / 100);                 // 0.35
    const up = clean((100 + percent) / 100);              // 1.35
    const down = clean((100 - percent) / 100);            // 0.65
    const correct = increase ? up : down;
    const opposite = increase ? down : up;
    const sign = increase ? '+' : '-';
    const word = increase ? 'increasing' : 'decreasing';
    const change = increase ? 'increase' : 'decrease';

    const optionsData = [
      { text: `$${correct}w$`, isCorrect: true, reason: '' },
      { text: `$${opposite}w$`, isCorrect: false, reason: `$${opposite}w$ is the result of ${increase ? 'decreasing' : 'increasing'} $w$ by ${percent}%, not ${word} it` },
      { text: `$${decimal}w$`, isCorrect: false, reason: `$${decimal}w$ is only the amount of the ${change}, ${percent}% of $w$, not the new quantity` },
      { text: `$w ${sign} ${percent}$`, isCorrect: false, reason: `$w ${sign} ${percent}$ ${increase ? 'adds' : 'subtracts'} the number ${percent} itself instead of ${percent}% of $w$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Return question data
    return {
      questionText: `Which expression represents the result of ${word} a positive quantity $w$ by ${percent}%?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${correct}w$`,
      explanation: `Choice ${correctOption.letter} is correct. The ${change} is ${percent}% of $w$, which is $${decimal}w$. ${increase ? 'Adding the increase to' : 'Subtracting the decrease from'} the original quantity gives $w ${sign} ${decimal}w = ${correct}w$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 942
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base: 50, percent greater: 36%, multiplier: 1.36]
 * - Difficulty factors: [Finding multiplier r where k = 50 * r and k is 36% greater than 50]
 * - Distractor patterns: [A: 36 (raw percent), B: 3.6 (decimal error), D: 0.36 (just the increase portion)]
 * - Constraints: [r = 1 + percent/100 = 1.36]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 *
 * FIXED (site Q1413 review): the explanation wrote the percent with a literal
 * backslash in plain prose (the page showed a backslash before the % sign),
 * one wrong choice was ten times the answer with the vague reason "misplacing
 * the decimal point", reasons named no values, the k in a reason was not in
 * math, and the percent was only ever 20, 25, 30 or 35 and always "greater".
 * Now k can be a percent greater or less than the base, the percent ranges
 * from 11 to 79, and the wrong choices are real slips (the bare percent, the
 * rate alone, the factor for the opposite direction), each naming its value.
 */

export const generator_942 = {
  metadata: {
    id: "942",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values
    const base = getRandomInt(4, 10) * 10; // 40 to 100
    let percent = 0;
    do { percent = getRandomInt(11, 79); } while (percent === 50); // at 50%, 0.5 would be two choices
    const greater = Math.random() < 0.6;
    const clean = (v: number) => v.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');

    // STEP 2: Calculate answer (factor in hundredths, so it is exact)
    const rH = greater ? 100 + percent : 100 - percent;
    const r = clean(rH / 100);                          // 1.36 or 0.64
    const otherR = clean((greater ? 100 - percent : 100 + percent) / 100);
    const rate = clean(percent / 100);                  // 0.36
    const k = clean((base * rH) / 100);                 // exact to two decimals
    const word = greater ? 'greater' : 'less';
    const sign = greater ? '+' : '-';

    const optionsData = [
      { text: r, isCorrect: true, reason: '' },
      { text: String(percent), isCorrect: false, reason: `${percent} is the percent itself; ${percent}% must be written as ${rate} and then ${greater ? 'added to' : 'subtracted from'} 1` },
      { text: rate, isCorrect: false, reason: `${rate} would be the value of $r$ if $k$ were ${percent}% of ${base}, not ${percent}% ${word} than ${base}` },
      { text: otherR, isCorrect: false, reason: `${otherR} would be the value of $r$ if $k$ were ${percent}% ${greater ? 'less' : 'greater'} than ${base}, not ${percent}% ${word}` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Return question data
    return {
      questionText: `The number $k$ is ${percent}% ${word} than ${base}. If $k$ is the product of ${base} and $r$, what is the value of $r$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: r,
      explanation: `Choice ${correctOption.letter} is correct. Since $k$ is ${percent}% ${word} than ${base}, $k = ${base} ${sign} ${rate}(${base}) = ${base}(1 ${sign} ${rate}) = ${base}(${r})$, which is ${k}. Since $k = ${base}r$, it follows that $r = ${r}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1433
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [88x ounces in 5y minutes, find for 9y minutes]
 * - Difficulty factors: [Proportion with abstract variables, cross-multiplication]
 * - Distractor patterns: [9x/440: inverted/wrong, 440x/9: wrong operation, 5x/792: wrong]
 * - Constraints: [Rate = 88x/5y, new amount = rate × 9y = (88x/5y) × 9y = 792x/5]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 */

export const generator_1433 = {
  metadata: {
    id: "1433",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate coefficients.
    // time2 must be strictly greater than time1 so the question asks about a
    // DIFFERENT (longer) window than the one given — otherwise the problem is
    // degenerate (the answer would just be the stated expression). Keeping the
    // two windows distinct also guarantees the four option strings below never
    // collide, so no random filler distractor is ever needed.
    // Before, any values were allowed, so the answer often showed an unreduced
    // fraction (68, 6, 10 gave 680x/6 instead of 340x/3). Now rateNum is coprime
    // to both times and the times are coprime to each other, so the correct
    // answer and all three wrong choices are already in lowest terms.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let rateNum = 88, time1 = 5, time2 = 9;
    for (let guard = 0; guard < 200; guard++) {
      const r = getRandomInt(60, 100); // 88 in original
      const t1 = getRandomInt(3, 7); // 5 in original
      const t2 = t1 + getRandomInt(1, 5); // 9 in original; always > time1
      if (gcd(r, t1) === 1 && gcd(r, t2) === 1 && gcd(t1, t2) === 1) { rateNum = r; time1 = t1; time2 = t2; break; }
    }

    // STEP 2: Calculate answer
    // Rate = rateNum × x / (time1 × y)
    // Amount in time2 × y = Rate × time2 × y = (rateNum × x / (time1 × y)) × time2 × y = rateNum × time2 × x / time1
    // Products reach 1,200, so numbers of 1,000 and up get a math comma {,}
    // (before, 1067x/6 was printed without one).
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const numerator = rateNum * time2;
    const correctExpression = `\\frac{${fm(numerator)}x}{${time1}}`;

    // STEP 3: Distractors (each is a genuine wrong setup, never a random fill).
    // A: (rateNum × time1)/time2 — swaps the two time values in the answer.
    const distractorSwap = `\\frac{${rateNum * time1}x}{${time2}}`;
    // B: time1/(rateNum × time2) — reciprocal of the correct rate (inverted).
    const distractorInvert = `\\frac{${time1}x}{${fm(rateNum * time2)}}`;
    // C: time2/(rateNum × time1) — reciprocal of the swapped setup.
    const distractorRecipSwap = `\\frac{${time2}x}{${rateNum * time1}}`;

    // STEP 4: Create and shuffle options. Because time2 > time1 and
    // rateNum ≥ 60, these four fraction strings are always pairwise distinct
    // (verified exhaustively across the full range), so no dedup/filler is used.
    const optionsData = [
      // Before, the reasons were generic ("setting up the proportion incorrectly");
      // each now names its value and the slip.
      { text: distractorSwap, isCorrect: false, reason: `$${distractorSwap}$ multiplies $${rateNum}x$ by $${time1}$ and divides by $${time2}$, which swaps the two times` },
      { text: distractorInvert, isCorrect: false, reason: `$${distractorInvert}$ is the reciprocal of the correct coefficient: it divides $${time1}$ by $${rateNum} \\times ${time2}$ instead of dividing $${rateNum} \\times ${time2}$ by $${time1}$` },
      { text: distractorRecipSwap, isCorrect: false, reason: `$${distractorRecipSwap}$ divides $${time2}x$ by $${rateNum} \\times ${time1}$, which both swaps the two times and inverts the rate` },
      { text: correctExpression, isCorrect: true, reason: '' }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    // Before, "In 9y minutes" sat outside math; every expression is now in $...$.
    const explanation = `Choice ${correctLetter} is correct. The hose puts $${rateNum}x$ ounces in $${time1}y$ minutes, so its rate is $\\frac{${rateNum}x}{${time1}y}$ ounces per minute. In $${time2}y$ minutes it puts $\\frac{${rateNum}x}{${time1}y} \\times ${time2}y = \\frac{${rateNum} \\times ${time2}x}{${time1}} = ${correctExpression}$ ounces in the bucket. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: `A landscaper uses a hose that puts $${rateNum}x$ ounces of water in a bucket in $${time1}y$ minutes. Which expression represents the number of ounces of water the hose puts in the bucket in $${time2}y$ minutes at this rate?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctExpression,
      explanation: explanation
    };
  }
};

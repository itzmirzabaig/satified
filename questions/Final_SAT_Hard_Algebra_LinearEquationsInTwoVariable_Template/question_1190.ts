import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1190
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [25% solution, 10% solution, 3 liters, target 15%]
 * - Difficulty factors: [Mixture problem with percentages]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [0.25x + 0.10(3) = 0.15(x+3)]
 * - Question type: [Text → Fill in blank]
 * - Figure generation: [None]
 */

export const generator_1190 = {
  metadata: {
    id: "1190",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values.
    // strongPct% * x + weakPct% * weakLiters = targetPct% * (x + weakLiters)
    //   => strongPct*x + weakPct*weakLiters = targetPct*x + targetPct*weakLiters
    //   => x(strongPct - targetPct) = weakLiters*(targetPct - weakPct)
    //   => x = weakLiters * (targetPct - weakPct) / (strongPct - targetPct)
    // Constrain the draw so x is a whole number: (strongPct - targetPct) must
    // divide weakLiters*(targetPct - weakPct) exactly. This keeps the exact
    // solution as the stored fill-in answer and makes the explanation chain true.
    // Fallback values solve to exactly 3 liters (the old fallback, 40, 12 and 16,
    // really solved to 0.5 but stored 3).
    let strongPct = 40;
    let weakPct = 10;
    let weakLiters = 3;
    let targetPct = 25;
    let x = 3;
    let tries = 0;
    while (tries++ < 50) {
      const sp = getRandomInt(20, 40);
      const wp = getRandomInt(5, 15);
      const wl = getRandomInt(2, 5);
      const tp = getRandomInt(wp + 2, sp - 5);
      const num = wl * (tp - wp);
      const den = sp - tp;
      if (den > 0 && num % den === 0) {
        const candidate = num / den;
        if (candidate >= 1 && candidate <= 30) {
          strongPct = sp; weakPct = wp; weakLiters = wl; targetPct = tp; x = candidate;
          break;
        }
      }
    }

    const result = x;
    // Render a whole-number percent as a two-digit decimal, e.g. 6 -> "0.06", 40 -> "0.40".
    const dec = (pct: number): string => `0.${pct < 10 ? '0' : ''}${pct}`;

    // Review fix: the stem printed "a 8%", "a 11%" and "a 18%".
    const art = (pct: number): string => ([8, 11, 18].includes(pct) ? 'an' : 'a');

    return {
      questionText: `How many liters of a ${strongPct}% saline solution must be added to ${weakLiters} liters of ${art(weakPct)} ${weakPct}% saline solution to obtain ${art(targetPct)} ${targetPct}% saline solution?`,
      figureCode: null,
      options: [],
      correctAnswer: result.toString(),
      // Review fix: the explanation did not open with the answer and skipped steps.
      explanation: `The correct answer is ${result}. Let $x$ be the number of liters of the ${strongPct}% saline solution that must be added. The amount of salt in the two solutions combined must equal the amount of salt in the final solution, which has a volume of $x + ${weakLiters}$ liters: $${dec(strongPct)}x + ${dec(weakPct)}(${weakLiters}) = ${dec(targetPct)}(x + ${weakLiters})$. Multiplying both sides by $100$ and distributing gives $${strongPct}x + ${weakPct * weakLiters} = ${targetPct}x + ${targetPct * weakLiters}$. Subtracting $${targetPct}x$ and $${weakPct * weakLiters}$ from both sides gives $${strongPct - targetPct}x = ${targetPct * weakLiters - weakPct * weakLiters}$. Dividing both sides by $${strongPct - targetPct}$ gives $x = ${result}$.`
    };
  }
};

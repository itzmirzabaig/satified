import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1236
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: ax+by=72, 6x+2by=56, intersection at (4,y)]
 * - Difficulty factors: [System with parameters, elimination with constraint]
 * - Distractor patterns: [Calculation errors, wrong substitution]
 * - Constraints: [x=4 must satisfy both equations after finding a]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: null
 */

export const generator_1236 = {
  metadata: {
    id: "1236",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the wrong choices were the answer minus 11, 10 and 8 (no real slip
    // behind them, with fallbacks that could collide), and all three reasons were
    // the same "arithmetic or sign error". Each wrong choice now comes from a
    // named slip in the elimination, and the solving steps are all shown.
    let attempts = 0;
    const maxAttempts = 200;
    let result: QuestionData | null = null;

    while (attempts < maxAttempts && !result) {
      attempts++;

      const x_val = getRandomInt(2, 6);
      const b = getRandomInt(2, 5);
      const c1 = getRandomInt(60, 100);
      const c2 = getRandomInt(40, 80);

      // Adding -2 times the first equation to the second gives (6 - 2a)x = rhs.
      const rhs = c2 - 2 * c1;
      if (rhs % x_val !== 0) continue;
      const k = rhs / x_val;                 // value of 6 - 2a
      if ((6 - k) % 2 !== 0) continue;
      const a = (6 - k) / 2;
      // a = 3 makes the lines parallel (slopes a/b and 3/b), so there would be
      // no single intersection point.
      if (a <= 0 || a === 3) continue;

      // Both equations must hold at x = x_val for the same y.
      const y_val = (c1 - a * x_val) / b;
      if (Math.abs(6 * x_val + 2 * b * y_val - c2) > 1e-9) continue;

      const signSlip = (6 + k) / 2;          // used 6 - 2a = -k
      const noDivide = (6 - rhs) / 2;        // forgot to divide by x
      const halfSlip = -a;                   // divided both sides of -2a = k - 6 by 2, not -2
      const values = [a, signSlip, noDivide, halfSlip];
      if (new Set(values).size !== 4) continue;

      const optionsData = [
        { text: `$${a}$`, isCorrect: true, reason: '' },
        { text: `$${signSlip}$`, isCorrect: false, reason: `$${signSlip}$ results from a sign error, writing $6 - 2a = ${-k}$ instead of $6 - 2a = ${k}$` },
        { text: `$${noDivide}$`, isCorrect: false, reason: `$${noDivide}$ results from not dividing both sides of $(6 - 2a)(${x_val}) = ${rhs}$ by $${x_val}$, which gives $6 - 2a = ${rhs}$` },
        { text: `$${halfSlip}$`, isCorrect: false, reason: `$${halfSlip}$ results from dividing both sides of $-2a = ${k - 6}$ by $2$ instead of by $-2$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));

      const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

      result = {
        questionText: `In the given system of equations, $a$ and $b$ are constants. The graphs of these equations in the $xy$-plane intersect at the point $(${x_val}, y)$. What is the value of $a$? $$ax + by = ${c1}$$ $$6x + 2by = ${c2}$$`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. Multiplying both sides of the first equation by $-2$ gives $-2ax - 2by = ${-2 * c1}$. Adding this equation to the second equation eliminates $y$, since $-2by + 2by = 0$, and gives $6x - 2ax = ${c2} - ${2 * c1}$, or $(6 - 2a)x = ${rhs}$. The graphs intersect at a point where $x = ${x_val}$, so substituting $${x_val}$ for $x$ gives $(6 - 2a)(${x_val}) = ${rhs}$. Dividing both sides by $${x_val}$ gives $6 - 2a = ${k}$. Subtracting $6$ from both sides gives $-2a = ${k - 6}$, and dividing both sides by $-2$ gives $a = ${a}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }

    if (!result) {
      throw new Error('Failed to generate valid question after max attempts');
    }

    return result;
  }
};

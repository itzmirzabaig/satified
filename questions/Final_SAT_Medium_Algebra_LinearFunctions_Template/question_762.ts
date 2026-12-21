import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 762
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient a: 3-6, k integer, f(5) given, find f(10)]
 * - Difficulty factors: [Two-step: find k, then evaluate at new point]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [k must be integer for clean arithmetic]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 *
 * FIXED:
 * - Answer-first construction: pick integer k directly, then set f(5) = 5a + 4k.
 *   This guarantees integer k (no float) and removes the previously UNBOUNDED
 *   retry loop that adjusted the target value until k came out integer.
 * - Balanced the explanation's $...$ delimiters (the "4k = ..." step was bare
 *   text with a stray closing $).
 * - Dropped unused getRandomElement/shuffle imports (fill-in needs neither).
 */

export const generator_762 = {
  metadata: {
    id: "762",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed (Q1233): the explanation did not start with "The correct answer is N.", and every draw
  // used the name f, the form k(x - 1), the given value f(5) and asked for f(10), so the answer
  // was always 10 plus 9 times k. Now the function name, the number subtracted inside k( ), the
  // given input and the asked input vary, and it asks either for a function value or for the
  // input that gives a stated value. The explanation starts with the answer.
  generate: (): QuestionData => {
    // STEP 1: Generate random values (answer-first, all integers)
    // f(x) = a*x + k*(x - c), with a, k and c positive integers.
    const fn = getRandomElement(['f', 'g', 'h']);
    const a = getRandomInt(3, 6);       // leading coefficient (3..6)
    const k = getRandomInt(2, 7);       // the constant to find (2..7)
    const c = getRandomInt(1, 3);       // number subtracted inside k( )
    const p = c + getRandomInt(2, 5);   // given input, so p - c is 2..5
    const ask = getRandomElement(['value', 'input']);

    // STEP 2: The given value f(p) = a*p + k*(p - c) (integer by construction).
    const givenVal = a * p + k * (p - c);
    const slope = a + k;
    const constant = k * c;             // f(x) = (a + k)x - kc

    const intro = `The function $${fn}$ is defined by $${fn}(x)=${a}x+k(x-${c})$, where $k$ is a constant, and $${fn}(${p})=${givenVal}$.`;
    const findK = `First find $k$. Substituting $${p}$ for $x$ gives $${fn}(${p}) = ${a}(${p}) + k(${p}-${c}) = ${a * p} + ${p - c}k$. Setting this equal to $${givenVal}$ gives $${a * p} + ${p - c}k = ${givenVal}$, so $${p - c}k = ${givenVal - a * p}$ and $k = ${k}$. Then $${fn}(x) = ${a}x + ${k}(x-${c}) = ${slope}x - ${constant}$.`;

    if (ask === 'value') {
      // STEP 3a: Evaluate at a new input q.
      // q differs from the given input p (p can be 8 when c is 3).
      let q = getRandomInt(8, 12);
      while (q === p) q = getRandomInt(8, 12);
      const fq = slope * q - constant;
      return {
        questionText: `${intro} What is the value of $${fn}(${q})$?`,
        figureCode: null,
        options: [],
        correctAnswer: fq.toString(),
        explanation: `The correct answer is ${fq}. ${findK} So $${fn}(${q}) = ${slope}(${q}) - ${constant} = ${slope * q} - ${constant} = ${fq}$.`
      };
    }

    // STEP 3b: Ask for the input x0 (not the given input p) whose output is T.
    let x0 = getRandomInt(6, 12);
    while (x0 === p) x0 = getRandomInt(6, 12);
    const T = slope * x0 - constant;
    return {
      questionText: `${intro} For what value of $x$ is $${fn}(x)=${T}$?`,
      figureCode: null,
      options: [],
      correctAnswer: x0.toString(),
      explanation: `The correct answer is ${x0}. ${findK} Setting $${slope}x - ${constant} = ${T}$ and adding $${constant}$ to both sides gives $${slope}x = ${T + constant}$. Dividing both sides by $${slope}$ gives $x = ${x0}$.`
    };
  }
};

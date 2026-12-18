import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1475
 *
 * ANALYSIS:
 * - Context: Factoring Quadratics.
 * - Problem: x^2 + bx + k = 0 (b a positive constant) has two integer
 *   solutions. Find a possible value of b.
 * - Logic: integer solutions means x^2 + bx + k = (x + m)(x + n) with
 *   positive integers m, n (both roots negative), so mn = k and m + n = b.
 *   Correct b is the sum of a factor pair with m < n (m = n would give a
 *   repeated root, not two solutions). Distractors must not equal the sum
 *   of ANY factor pair of k, or the question would have multiple defensible
 *   answers.
 *
 * REVIEW FIX:
 * - The wrong choices were k + 2, k - 1 and the answer plus 3, which are not
 *   mistakes a student makes, and one shared sentence dismissed all three.
 *   They are now the constant term itself, the difference of a factor pair
 *   (which gives the constant term the wrong sign), and the sum of two
 *   factors whose product is not k, each with its own reason.
 */
export const generator_1475 = {
  metadata: {
    id: "1475",
    assessment: "SAT",
    domain: "Advanced Math",
    skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // k values with several factor pairs.
    const k = getRandomElement([12, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48]);

    // All positive factor pairs (m, n) with m <= n and m * n = k.
    const pairs: [number, number][] = [];
    for (let i = 1; i * i <= k; i++) {
      if (k % i === 0) pairs.push([i, k / i]);
    }

    // Correct b comes from a pair with m < n (two DISTINCT integer solutions).
    // Sums of ALL pairs (including 6 + 6 for k = 36) are banned as distractors.
    const validPairs = pairs.filter(([m, n]) => m < n);
    const [p, q] = getRandomElement(validPairs);
    const correctB = p + q;
    const taken = new Set<number>([...pairs.map(([m, n]) => m + n), k]);

    // Difference of a factor pair: the chosen pair when possible, otherwise
    // another pair. A difference of 1 is skipped so "1x" is never printed.
    const usableDiff = ([m, n]: [number, number]) => n - m > 1 && !taken.has(n - m);
    const [dm, dn] = usableDiff([p, q]) ? [p, q] : getRandomElement(validPairs.filter(usableDiff));
    const diff = dn - dm;
    taken.add(diff);

    // Sum of two factors (neither 1 nor k) whose product is not k.
    const factors: number[] = [];
    for (let i = 2; i < k; i++) if (k % i === 0) factors.push(i);
    const wrongPairs: [number, number][] = [];
    for (const i of factors)
      for (const j of factors)
        if (i < j && i * j !== k && !taken.has(i + j)) wrongPairs.push([i, j]);
    const [wm, wn] = getRandomElement(wrongPairs);

    const optionsData = [
      { text: String(correctB), isCorrect: true, reason: '' },
      { text: String(k), isCorrect: false, reason: `$${k}$ is the constant term, which is the product of the two factors, not their sum` },
      { text: String(diff), isCorrect: false, reason: `$${diff}$ is the difference of the factors $${dn}$ and $${dm}$, and $(x + ${dn})(x - ${dm}) = x^2 + ${diff}x - ${k}$ has a constant term of $-${k}$, not $${k}$` },
      { text: String(wm + wn), isCorrect: false, reason: `$${wm + wn}$ is the sum of $${wm}$ and $${wn}$, which are both factors of $${k}$ but have a product of $${wm * wn}$, not $${k}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In the equation $x^2 + bx + ${k} = 0$, $b$ is a positive constant. If the equation has two integer solutions, which of the following could be the value of $b$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. If the equation has two integer solutions, it can be written as $(x + m)(x + n) = 0$, where $m$ and $n$ are integers. Expanding gives $x^2 + (m + n)x + mn = 0$, so $mn = ${k}$ and $m + n = b$. Since $${k}$ and $b$ are both positive, $m$ and $n$ are both positive. One pair of positive integers with a product of $${k}$ is $${p}$ and $${q}$, and their sum is $${p} + ${q} = ${correctB}$. With $b = ${correctB}$, the equation becomes $(x + ${p})(x + ${q}) = 0$, which has the two integer solutions $${-p}$ and $${-q}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

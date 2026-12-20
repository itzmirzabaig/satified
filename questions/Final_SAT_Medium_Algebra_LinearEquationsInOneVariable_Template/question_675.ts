import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 675
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fractions: 1/4, 1/3, result: -7, solution: 79]
 * - Difficulty factors: [Fractions with common binomial, negative result]
 * - Distractor patterns: [A is negative miscalculation, B makes terms zero, D is far off]
 * - Constraints: [(1/4 - 1/3)(x+5) = -7 → (-1/12)(x+5) = -7 → x+5 = 84 → x = 79]
 * - Question type: [Multiple Choice Text]
 */

export const generator_675 = {
  metadata: {
    id: "675",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // Fixed: two wrong choices (-x/6 rounded, and 3x - c) came from no real mistake, no choice
  // had a reason, and the fractions were always 1/4 and 1/3. Now the denominators vary and
  // every wrong choice is the result of one named slip.
  generate: (): QuestionData => {
    // Denominators that differ by 1, so 1/a - 1/b is exactly 1/(ab) or -1/(ab).
    const [a, b] = getRandomElement([[2, 3], [3, 2], [3, 4], [4, 3], [4, 5], [5, 4], [5, 6], [6, 5]]);
    const c = getRandomInt(3, 9);
    const m = getRandomInt(3, 9);
    const den = a * b;
    const sign = b > a ? 1 : -1;      // sign of 1/a - 1/b
    const sum = den * m;              // x + c
    const x = sum - c;                // always positive, because sum is at least 18
    const result = sign * m;

    const diffTex = `${sign === -1 ? '-' : ''}\\frac{1}{${den}}`;
    const flipTex = `${sign === -1 ? '' : '-'}\\frac{1}{${den}}`;
    const signedDen = sign * den;

    const pool = [
      { value: sum, reason: `${sum} is the value of $x + ${c}$, not the value of $x$` },
      { value: sum + c, reason: `${sum + c} comes from adding ${c} to both sides of $x + ${c} = ${sum}$ instead of subtracting it` },
      { value: -sum - c, reason: `$${-sum - c}$ comes from using $${flipTex}$ instead of $${diffTex}$ for $\\frac{1}{${a}} - \\frac{1}{${b}}$` },
      { value: -m - c, reason: `$${-m - c}$ comes from subtracting the denominators, which treats $\\frac{1}{${a}} - \\frac{1}{${b}}$ as $\\frac{1}{${a} - ${b}}$` },
      { value: -c, reason: `$${-c}$ makes $x + ${c}$ equal to 0, so the left side would be 0 instead of $${result}$` }
    ];

    const optionsData = [
      { text: `$${x}$`, isCorrect: true, reason: '' },
      ...shuffle(pool).slice(0, 3).map(o => ({ text: `$${o.value}$`, isCorrect: false, reason: o.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `$$\\frac{1}{${a}}(x+${c})-\\frac{1}{${b}}(x+${c})=${result}$$ What value of $x$ is the solution to the given equation?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Both terms on the left side contain $x + ${c}$, so it can be factored out: $(x + ${c})\\left(\\frac{1}{${a}} - \\frac{1}{${b}}\\right) = ${result}$. With the common denominator ${den}, $\\frac{1}{${a}} - \\frac{1}{${b}} = \\frac{${b}}{${den}} - \\frac{${a}}{${den}} = ${diffTex}$, so the equation becomes $${diffTex}(x + ${c}) = ${result}$. Multiplying both sides by $${signedDen}$ gives $x + ${c} = ${sum}$. Subtracting ${c} from both sides gives $x = ${x}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
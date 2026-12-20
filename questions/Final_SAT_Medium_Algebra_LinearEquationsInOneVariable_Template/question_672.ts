import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 672
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 4, constant: -1/2, right side: -5]
 * - Difficulty factors: [Manipulating equation to target expression, working with fractions]
 * - Distractor patterns: [A is wrong sign, B is miscalculation, C is half of right side]
 * - Constraints: [Target expression 8x-1 is exactly 2×(4x - 1/2)]
 * - Question type: [Multiple Choice Text]
 */

export const generator_672 = {
  metadata: {
    id: "672",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // Fixed: no wrong choice had a reason, one was a made up fraction such as -7/6, and the
  // multiplier was always 2. Now the multiplier and the sign in the equation change, and
  // each wrong choice is a real slip.
  generate: (): QuestionData => {
    const gcd = (u: number, v: number): number => (v === 0 ? Math.abs(u) : gcd(v, u % v));

    // a*x - 1/m = c (or a*x + 1/m = c). Multiplying by m gives m*a*x - 1 = m*c.
    let a = 3, m = 2, c = -5, s = -1;
    let answer = 0, dropped = 0, noConstant = 0;
    do {
      a = getRandomInt(2, 7);
      m = getRandomInt(2, 5);
      c = getRandomInt(-9, 9);
      s = getRandomElement([-1, 1]);
      answer = m * c;
      noConstant = m * c - s;   // value of m*a*x alone
      dropped = m * c + s;      // used a*x = c, ignoring the fraction
    } while (Math.abs(c) < 2 || a === m);

    const ma = m * a;
    const sign = s < 0 ? '-' : '+';
    const left = `${a}x ${sign} \\frac{1}{${m}}`;
    const asked = `${ma}x ${sign} 1`;

    // x = (m*c - s) / (m*a), shown in lowest terms
    const g = gcd(noConstant, ma);
    const num = noConstant / g;
    const den = ma / g;
    const xTex = den === 1 ? `${num}` : `${num < 0 ? '-' : ''}\\frac{${Math.abs(num)}}{${den}}`;
    const xValue = num / den;

    const pool = [
      {
        value: noConstant,
        text: `$${noConstant}$`,
        reason: `$${noConstant}$ is the value of $${ma}x$, not the value of $${asked}$`
      },
      {
        value: dropped,
        text: `$${dropped}$`,
        reason: `$${dropped}$ is the result of leaving out the $\\frac{1}{${m}}$ and using $${a}x = ${c}$`
      },
      {
        value: xValue,
        text: `$${xTex}$`,
        reason: `$${xTex}$ is the value of $x$, not the value of $${asked}$`
      }
    ].filter(o => o.value !== answer && o.value !== c);

    const optionsData = [
      { text: `$${answer}$`, isCorrect: true, reason: '' },
      {
        text: `$${c}$`,
        isCorrect: false,
        reason: `$${c}$ is the value of $${left}$, which still has to be multiplied by $${m}$`
      },
      ...shuffle(pool).slice(0, 2).map(o => ({ text: o.text, isCorrect: false, reason: o.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `If $${left} = ${c}$, what is the value of $${asked}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The expression $${asked}$ is $${m}$ times the left side of the given equation, since $${m} \\cdot ${a}x = ${ma}x$ and $${m} \\cdot \\frac{1}{${m}} = 1$. Multiplying both sides of the given equation by $${m}$ gives $${asked} = ${m}(${c})$, so $${asked} = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

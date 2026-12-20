import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 677
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 9, 8, constants: 2, 18]
 * - Difficulty factors: [Solving for expression 4-3x]
 * - Distractor patterns: [A is sign error, B is value of x, C is too small]
 * - Constraints: [Let u = 4-3x, solve 9u+2=8u+18]
 * - Question type: [Multiple Choice Text]
 */

export const generator_677 = {
  metadata: {
    id: "677",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },
  
  // Fixed: one wrong choice was the answer plus 1, 2 or 3, choices that matched were moved
  // up by 1, and the wrong choices were only dismissed as "common errors". Now x is a whole
  // number, so the value of x can be a choice, and every wrong choice has its own reason.
  generate: (): QuestionData => {
    let a = 9, c = 8, b = 2, d = 18, e = 4, f = 3, x = -4, u = 16;
    let picked: { value: number; reason: string }[] = [];
    const sgn = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
    do {
      a = getRandomInt(5, 10);
      c = getRandomInt(2, a - 1);
      b = getRandomInt(1, 9);
      e = getRandomInt(2, 9);
      f = getRandomInt(2, 5);
      x = getRandomInt(-4, 4);
      u = e - f * x;                 // the value asked for
      d = b + (a - c) * u;
      const k = a - c;
      const thenDivide = k > 1 ? `, and then dividing by ${k}` : '';
      const pool = [
        { value: x, reason: `$${x}$ is the value of $x$, not the value of $${e} - ${f}x$` },
        { value: -u, reason: `$${-u}$ comes from subtracting $${d}$ from $${b}$ instead of subtracting $${b}$ from $${d}$${thenDivide}` }
      ];
      if (k > 1) pool.push({ value: d - b, reason: `$${d - b}$ is the value of $${k}(${e} - ${f}x)$, before both sides are divided by ${k}` });
      if ((d + b) % k === 0) pool.push({ value: (d + b) / k, reason: `$${(d + b) / k}$ comes from adding ${b} to both sides instead of subtracting it${thenDivide}` });
      picked = shuffle(pool).slice(0, 3);
    } while (x === 0 || Math.abs(u) < 2 || d === 0 || picked.length < 3
      || new Set([u, ...picked.map(p => p.value)]).size < 4);

    const k = a - c;
    const optionsData = [
      { text: `$${u}$`, isCorrect: true, reason: '' },
      ...picked.map(p => ({ text: `$${p.value}$`, isCorrect: false, reason: p.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // With a coefficient of 1 there is nothing to divide by.
    const solve = k === 1
      ? `Subtracting $${c}u$ from both sides gives $u + ${b} = ${d}$. Subtracting ${b} from both sides gives $u = ${u}$.`
      : `Subtracting $${c}u$ from both sides gives $${k}u + ${b} = ${d}$. Subtracting ${b} from both sides gives $${k}u = ${d - b}$. Dividing both sides by ${k} gives $u = ${u}$.`;

    return {
      questionText: `If $${a}(${e} - ${f}x) + ${b} = ${c}(${e} - ${f}x) ${sgn(d)}$, what is the value of $${e} - ${f}x$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The expression $${e} - ${f}x$ appears on both sides, so let $u = ${e} - ${f}x$. The equation becomes $${a}u + ${b} = ${c}u ${sgn(d)}$. ${solve} So the value of $${e} - ${f}x$ is $${u}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

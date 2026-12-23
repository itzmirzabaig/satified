import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 870
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angle R: 2π/3, difference: 5π/12 (fractions with different denominators)]
 * - Difficulty factors: [Adding fractions with different denominators, converting to degrees]
 * - Distractor patterns: [A=just the difference in degrees, B=angle R in degrees only, C=correct, D=calculation error]
 * - Constraints: [Must find common denominator 12, convert final result to degrees]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_870 = {
  metadata: {
    id: "870",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1341): the reasons were not in the "Choice X is incorrect because" form and named no
    // values, one wrong choice (twice the answer) was "a calculation error" with no real slip, the
    // radian fractions could be unreduced (2π/6, 6π/12), T sat outside math, and angle T was always
    // greater than angle R with the difference always in twelfths. Now both fractions are reduced
    // with varied denominators, T can be greater or less than R, and the wrong choices are real
    // slips (angle R alone, the difference alone, the opposite operation) whose reasons name values.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const lcm = (a: number, b: number): number => (a * b) / gcd(a, b);
    const frac = (n: number, d: number) => `\\frac{${n === 1 ? '' : n}\\pi}{${d}}`;

    let n1 = 1, d1 = 2, n2 = 1, d2 = 12, greater = true;
    let rDeg = 0, diffDeg = 0, tDeg = 0, oppDeg = 0;
    for (let tries = 0; tries < 500; tries++) {
      d1 = getRandomElement([2, 3, 4, 6]);
      n1 = getRandomInt(1, 2 * d1 - 1);
      d2 = getRandomElement([4, 6, 12]);
      n2 = getRandomInt(1, d2 - 1);
      greater = getRandomInt(0, 1) === 1;
      // Reduced fractions only, and different denominators so a common denominator is needed.
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1 || d1 === d2) continue;
      rDeg = (180 * n1) / d1;
      diffDeg = (180 * n2) / d2;
      tDeg = greater ? rDeg + diffDeg : rDeg - diffDeg;
      oppDeg = greater ? rDeg - diffDeg : rDeg + diffDeg;
      // All four choices positive and distinct by value.
      if (rDeg - diffDeg <= 0) continue;
      if (new Set([tDeg, rDeg, diffDeg, oppDeg]).size === 4) break;
    }

    const L = lcm(d1, d2);
    const m1 = n1 * (L / d1);
    const m2 = n2 * (L / d2);
    const totalNum = greater ? m1 + m2 : m1 - m2;
    const op = greater ? '+' : '-';
    const word = greater ? 'greater' : 'less';

    const optionsData = [
      { text: `$${tDeg}$`, isCorrect: true, reason: '' },
      { text: `$${rDeg}$`, isCorrect: false,
        reason: `$${rDeg}$ is the measure of angle $R$ in degrees, not the measure of angle $T$` },
      { text: `$${diffDeg}$`, isCorrect: false,
        reason: `$${diffDeg}$ is only the difference, $${frac(n2, d2)}$ radians, converted to degrees, without ${greater ? 'adding it to' : 'subtracting it from'} the measure of angle $R$` },
      { text: `$${oppDeg}$`, isCorrect: false,
        reason: `$${oppDeg}$ comes from ${greater ? 'subtracting the difference from' : 'adding the difference to'} the measure of angle $R$, but angle $T$ is ${word} than angle $R$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = `The measure of angle $T$ is $${frac(n1, d1)} ${op} ${frac(n2, d2)}$ radians. ` +
      `Using the common denominator $${L}$, this is $${frac(m1, L)} ${op} ${frac(m2, L)} = ${frac(totalNum, L)}$ radians. ` +
      `Since $\\pi$ radians equals $180$ degrees, multiplying by $\\frac{180}{\\pi}$ converts radians to degrees: ` +
      `$${frac(totalNum, L)} \\cdot \\frac{180}{\\pi} = \\frac{${totalNum} \\cdot 180}{${L}} = ${tDeg}$. So the measure of angle $T$ is $${tDeg}$ degrees.`;

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `The measure of angle $R$ is $${frac(n1, d1)}$ radians. The measure of angle $T$ is $${frac(n2, d2)}$ radians ${word} than the measure of angle $R$. What is the measure of angle $T$, in degrees?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

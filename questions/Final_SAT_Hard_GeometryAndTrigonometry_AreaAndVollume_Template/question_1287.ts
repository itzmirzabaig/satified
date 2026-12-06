import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1287
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [surface area: 54]
 * - Difficulty factors: [Surface area to volume, cube formulas]
 * - Distractor patterns: [A: 18 (6×3), B: 27 (correct), C: 36 (6²), D: 81 (9²)]
 * - Constraints: [SA must be divisible by 6 for integer side]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1287 = {
  metadata: {
    id: "1287",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the ratio was shown unreduced (like 6282/3222, which is just
    // (2s^2 + 8sh)/(2s^2 + 4sh) with the numbers plugged in), "K cm²" sat outside
    // math, the wrong choices were s - 4, s + 1, 2s with no reasons, and the
    // explanation skipped the algebra ("solving yields"). Now the ratio is reduced
    // like the original (92/47), every wrong choice is a real slip, and the
    // explanation solves the equation step by step.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const fmtM = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Even side length so that the "two lateral faces" slip (s/2) is a whole number.
    const s = getRandomElement([4, 6, 8, 10, 12]);
    const h = getRandomInt(60, 120);

    // Dividing both surface areas by 2s: K/(2s) = s + 2h and new/(2s) = s + 4h.
    const top = s + 4 * h;
    const bottom = s + 2 * h;
    const g = gcd(top, bottom);
    const p = top / g;
    const q = bottom / g;
    // Solve q(s + 4h) = p(s + 2h): (p - q)s = 4hq - 2hp.
    const lhs = 4 * h * q - 2 * h * p;
    const coef = p - q;

    const optionsData = [
      { value: s, isCorrect: true, reason: '' },
      // Lateral area taken as 2sh (two side faces) instead of 4sh: solves to s/2.
      { value: s / 2, isCorrect: false, reason: `${s / 2} comes from using only two rectangular side faces, $2s^2 + 2s(${h})$, for the surface area of each prism instead of four side faces` },
      // Only one square base counted per prism: solves to 2s.
      { value: 2 * s, isCorrect: false, reason: `${2 * s} comes from counting only one square base in each surface area, $s^2 + 4s(${h})$, instead of two square bases` },
      // Reports the area of the base instead of its side length.
      { value: s * s, isCorrect: false, reason: `${s * s} is the area, in square centimeters, of each square base, $${s}^2$, not its side length` }
    ];

    if (new Set(optionsData.map(o => o.value)).size !== 4) {
      return generator_1287.generate();
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: opt.value.toString(),
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const ratio = `\\frac{${p}}{${q}}`;

    return {
      questionText: `Two identical rectangular prisms each have a height of $${h}$ centimeters (cm). The base of each prism is a square, and the surface area of each prism is $K$ square centimeters. If the prisms are glued together along a square base, the resulting prism has a surface area of $${ratio}K$ square centimeters. What is the side length, in cm, of each square base?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Let $s$ be the side length of each square base. Each prism has two square bases and four rectangular side faces, so $K = 2s^2 + 4s(${h}) = 2s^2 + ${fmtM(4 * h)}s$. Gluing the prisms along a square base makes one prism with height $${2 * h}$ cm, so its surface area is $2s^2 + 4s(${2 * h}) = 2s^2 + ${fmtM(8 * h)}s$. Setting this equal to $${ratio}K$ gives $2s^2 + ${fmtM(8 * h)}s = ${ratio}(2s^2 + ${fmtM(4 * h)}s)$. Dividing both sides by $2s$ gives $s + ${4 * h} = ${ratio}(s + ${2 * h})$, and multiplying both sides by $${q}$ gives $${q}(s + ${4 * h}) = ${p}(s + ${2 * h})$, or $${q}s + ${fmtM(4 * h * q)} = ${p}s + ${fmtM(2 * h * p)}$. Subtracting gives $${fmtM(lhs)} = ${coef}s$, so $s = ${s}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

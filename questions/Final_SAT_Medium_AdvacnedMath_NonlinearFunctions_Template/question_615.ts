import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 615
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [area: 270, base = height + 12, solution: height = 18]
 * - Difficulty factors: [Triangle area formula, setting up quadratic, solving]
 * - Distractor patterns: [A/C/D: various calculation errors]
 * - Constraints: [Area = 0.5 * base * height, base = h + 12]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - word problem]
 *
 * FIXED: the explanation wrote \\frac inside math (a TeX line break followed by the word
 * "frac"), the wrong choices were h / 1.2, h * 1.7 and 2h, each with the reason "may result
 * from conceptual or calculation errors", and the reasons were joined with semicolons.
 * Now every wrong choice is a real slip: the given difference d, the base h + d, and the
 * height found by leaving out the 1/2 in the area formula. That last slip only gives a whole
 * number for some triangles, so the draw comes from the list of (h, d) pairs, found by search,
 * where h(h + d) / 2 = h'(h' + d) for a whole number h'.
 */

// [height h, difference d, slip height h'] with h(h + d) / 2 = h'(h' + d).
const TRIANGLES: [number, number, number][] = [
  [9, 3, 6], [12, 4, 8], [15, 5, 10], [18, 6, 12], [8, 7, 5], [21, 7, 14], [48, 7, 33],
  [24, 8, 16], [27, 9, 18], [30, 10, 20], [33, 11, 22], [36, 12, 24], [39, 13, 26],
  [10, 14, 6], [16, 14, 10], [42, 14, 28], [45, 15, 30], [48, 16, 32], [7, 17, 4],
  [28, 17, 18], [15, 21, 9], [24, 21, 15], [12, 23, 7], [33, 23, 21]
];

export const generator_615 = {
  metadata: {
    id: "615",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const [h, diff, hSlip] = getRandomElement(TRIANGLES);
    const base = h + diff;
    const area = (base * h) / 2;
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const questionText = `The area of a triangle is ${area.toLocaleString('en-US')} square centimeters. The length of the base of the triangle is ${diff} centimeters greater than the height of the triangle. What is the height, in centimeters, of the triangle?`;

    const optionsData = [
      { text: `${h}`, isCorrect: true, reason: '' },
      { text: `${diff}`, isCorrect: false, reason: `${diff} is how many centimeters greater the base is than the height, not the height itself` },
      { text: `${base}`, isCorrect: false, reason: `${base} is the length of the base, $h + ${diff} = ${h} + ${diff}$, not the height` },
      { text: `${hSlip}`, isCorrect: false, reason: `${hSlip} comes from leaving out the $\\frac{1}{2}$ in the area formula: solving $h(h + ${diff}) = ${m(area)}$ gives $h = ${hSlip}$, since $${hSlip}(${hSlip + diff}) = ${m(area)}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Let $h$ be the height of the triangle, in centimeters. Then the base is $h + ${diff}$. The area of a triangle is $A = \\frac{1}{2}bh$, so $${m(area)} = \\frac{1}{2}(h + ${diff})h$. Multiplying both sides by $2$ gives $${m(2 * area)} = h^2 + ${diff}h$, or $h^2 + ${diff}h - ${m(2 * area)} = 0$. Factoring gives $(h + ${base})(h - ${h}) = 0$, so $h = -${base}$ or $h = ${h}$. Since a height must be positive, $h = ${h}$. Check: the base is $${h} + ${diff} = ${base}$, and $\\frac{1}{2}(${base})(${h}) = ${m(area)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

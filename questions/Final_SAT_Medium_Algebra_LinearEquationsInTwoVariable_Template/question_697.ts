import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 697
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [2 squares, 6 triangles, side lengths r and t, total perimeter: 210]
 * - Difficulty factors: [Calculating perimeters, setting up equation]
 * - Distractor patterns: [A: wrong calculations, B: counting shapes not perimeters, C: correct, D: reversed quantities]
 * - Constraints: [Clean equation setup]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_697 = {
  metadata: {
    id: "697",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: no wrong choice had a reason, the total perimeter was drawn on its own
    // instead of coming from real side lengths, and every draw used squares and
    // equilateral triangles. Now two different regular shapes are drawn (squares,
    // equilateral triangles, regular pentagons or regular hexagons), the total is built
    // from whole number side lengths, choices are compared by their coefficients, and
    // each wrong choice has a reason that names its coefficients and the slip.
    const shapes = [
      { one: 'square', many: 'squares', sides: 4 },
      { one: 'equilateral triangle', many: 'equilateral triangles', sides: 3 },
      { one: 'regular pentagon', many: 'regular pentagons', sides: 5 },
      { one: 'regular hexagon', many: 'regular hexagons', sides: 6 }
    ];
    const fmtMath = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const fmtText = (n: number): string => n.toLocaleString('en-US');

    // STEP 1: Generate parameters. Redraw (bounded) until all four choices have
    // different coefficient pairs (the reversed choice matches the answer when the
    // counts are equal, and the two switched choices match when n1/n2 = s1/s2).
    let shape1 = shapes[0];
    let shape2 = shapes[1];
    let n1 = 0;
    let n2 = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string; key: string }[] = [];
    let tries = 0;
    do {
      const picked = shuffle([...shapes]);
      shape1 = picked[0];
      shape2 = picked[1];
      n1 = getRandomInt(2, 8);
      n2 = getRandomInt(2, 8);
      const s1 = shape1.sides;
      const s2 = shape2.sides;
      optionsData = [
        { key: `${n1 * s1},${n2 * s2}`, isCorrect: true, reason: '', text: '' },
        // Switched side counts: each shape gets the other shape's number of sides.
        { key: `${n1 * s2},${n2 * s1}`, isCorrect: false, text: '',
          reason: `the coefficients $${n1 * s2}$ and $${n2 * s1}$ come from giving each ${shape1.one} ${s2} sides and each ${shape2.one} ${s1} sides, which switches the numbers of sides of the two shapes` },
        // Counted shapes only: forgot to multiply by the number of sides.
        { key: `${n1},${n2}`, isCorrect: false, text: '',
          reason: `the coefficients $${n1}$ and $${n2}$ are only the numbers of ${shape1.many} and ${shape2.many}; each count must be multiplied by the number of sides of that shape to give the perimeters` },
        // Reversed counts: the number of each shape is swapped with the other shape's.
        // Follow-up fix: the reason used to say the shapes were paired with the other side
        // length, which read literally gives different coefficients; it now says the counts
        // of the two shapes were switched, which is what produces these coefficients.
        { key: `${n2 * s1},${n1 * s2}`, isCorrect: false, text: '',
          reason: `the coefficients $${n2 * s1}$ and $${n1 * s2}$ come from using ${n2} ${shape1.many} and ${n1} ${shape2.many}, which switches the numbers of the two shapes` }
      ];
    } while (new Set(optionsData.map(o => o.key)).size !== optionsData.length && ++tries < 50);

    // Real whole number side lengths so the stated total actually happens.
    const r = getRandomInt(2, 9);
    const t = getRandomInt(2, 9);
    const c1 = n1 * shape1.sides;
    const c2 = n2 * shape2.sides;
    const totalPerimeter = c1 * r + c2 * t;
    for (const o of optionsData) {
      const [a, b] = o.key.split(',');
      o.text = `$${a}r + ${b}t = ${fmtMath(totalPerimeter)}$`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // Follow-up fix: the stem said "A total of 2 equilateral triangles each have side
    // length r", which read awkwardly; it now introduces both groups in one natural sentence.
    return {
      questionText: `There are ${n1} ${shape1.many}, each with side length $r$, and ${n2} ${shape2.many}, each with side length $t$. No two of these shapes share a side. The sum of the perimeters of all of these shapes is ${fmtText(totalPerimeter)}. Which equation represents this situation?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Each ${shape1.one} has ${shape1.sides} sides of length $r$, so its perimeter is $${shape1.sides}r$, and the ${n1} ${shape1.many} have a combined perimeter of $${n1}(${shape1.sides}r) = ${c1}r$. Each ${shape2.one} has ${shape2.sides} sides of length $t$, so its perimeter is $${shape2.sides}t$, and the ${n2} ${shape2.many} have a combined perimeter of $${n2}(${shape2.sides}t) = ${c2}t$. Adding these and setting the sum equal to $${fmtMath(totalPerimeter)}$ gives $${c1}r + ${c2}t = ${fmtMath(totalPerimeter)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

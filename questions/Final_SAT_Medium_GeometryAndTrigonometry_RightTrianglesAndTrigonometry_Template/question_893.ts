import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 893
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Leg1=43.2, Hypotenuse=196.8, Leg2=192 (decimal values, clean result)]
 * - Difficulty factors: [Pythagorean theorem with decimals, multi-step calculation]
 * - Distractor patterns: [Given leg, intermediate calculation, sum of squares instead of difference]
 * - Constraints: [Must result in clean integer or simple radical, hypotenuse > both legs]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None - word problem]
 */

// Lengths are kept as whole numbers of tenths, and squares as whole numbers of hundredths,
// so every value is exact (no floating point rounding).
const fmtTenths = (t: number): string => (t % 10 === 0 ? `${t / 10}` : `${Math.floor(t / 10)}.${t % 10}`);
const fmtHundredths = (u: number): string => {
  const whole = Math.floor(u / 100).toLocaleString('en-US').replace(/,/g, '{,}');
  const frac = u % 100;
  if (frac === 0) return whole;
  return `${whole}.${String(frac).padStart(2, '0').replace(/0$/, '')}`;
};

export const generator_893 = {
  metadata: {
    id: "893",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  // Fixed (Q1364): the "adds the squares" wrong choice was computed from the unscaled sides (for
  // legs 58.5 and hypotenuse 266.5 it showed 546) and rounded, another wrong choice was the
  // rounded average of the legs (no real slip), reasons named no values, numbers in the
  // explanation were outside math with no commas and "67600.00", choices were untypeset, and it
  // always used a 9-40-41 triangle in millimeters asking for a leg. Now the triple, decimal scale
  // and unit vary, it asks for the missing leg (shorter or longer) or the hypotenuse, every value
  // is exact and typeset, and each wrong choice is a real slip (lengths added or subtracted
  // without squaring, square root not taken, or a given length) with a reason naming its value.
  generate: (): QuestionData => {
    // STEP 1: Scaled Pythagorean triple with at least one decimal given length.
    const triples: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37], [11, 60, 61]];
    const unit = getRandomElement(['millimeters', 'centimeters', 'meters', 'inches', 'feet', 'yards']);
    const mode = getRandomElement(['leg', 'leg', 'hyp'] as const);
    let s = 0, l = 0, h = 0; // shorter leg, longer leg, hypotenuse (in tenths)
    let givenA = 0, givenB = 0, ans = 0;
    let slips: { val: number; hund: boolean; reason: string }[] = [];
    let ok = false;
    for (let guard = 0; guard < 500 && !ok; guard++) {
      const [p, q, r] = getRandomElement(triples);
      const m = getRandomInt(2, 60);
      if (m % 10 === 0) continue;           // scale in tenths that is not a whole number
      s = p * m; l = q * m; h = r * m;
      if (h > 3000 || s < 20) continue;     // hypotenuse at most 300, shortest side at least 2
      if (mode === 'leg') {
        const giveShort = Math.random() < 0.5;
        givenA = giveShort ? s : l;         // the given leg
        givenB = h;
        ans = giveShort ? l : s;
        if (givenA % 10 === 0 && givenB % 10 === 0) continue; // keep a decimal in the stem
        slips = [
          { val: givenB - givenA, hund: false, reason: `$${fmtTenths(givenB - givenA)}$ is $${fmtTenths(givenB)}-${fmtTenths(givenA)}$, the difference of the two lengths; the lengths must be squared before subtracting` },
          { val: givenB * givenB - givenA * givenA, hund: true, reason: `$${fmtHundredths(givenB * givenB - givenA * givenA)}$ is $x^2$, the square of the missing length; the square root must still be taken to find $x$` },
          { val: givenA, hund: false, reason: `$${fmtTenths(givenA)}$ is the length of the given leg, not the length of the other leg` }
        ];
      } else {
        givenA = s; givenB = l; ans = h;
        if (givenA % 10 === 0 && givenB % 10 === 0) continue;
        slips = [
          { val: givenA + givenB, hund: false, reason: `$${fmtTenths(givenA + givenB)}$ is $${fmtTenths(givenA)}+${fmtTenths(givenB)}$, the sum of the two leg lengths; the lengths must be squared before adding` },
          { val: givenA * givenA + givenB * givenB, hund: true, reason: `$${fmtHundredths(givenA * givenA + givenB * givenB)}$ is $x^2$, the square of the hypotenuse length; the square root must still be taken to find $x$` },
          { val: givenB, hund: false, reason: `$${fmtTenths(givenB)}$ is the length of the longer leg; the hypotenuse is the longest side of a right triangle, so it must be longer than $${fmtTenths(givenB)}$` }
        ];
      }
      // All four choices distinct by value (compare in hundredths).
      const vals = [ans * 10, ...slips.map(x => (x.hund ? x.val : x.val * 10))];
      ok = new Set(vals).size === 4;
    }

    // STEP 2: Options (typeset) with reasons.
    const optionsData = [
      { text: `$${fmtTenths(ans)}$`, isCorrect: true, reason: '' },
      ...slips.map(x => ({ text: `$${x.hund ? fmtHundredths(x.val) : fmtTenths(x.val)}$`, isCorrect: false, reason: x.reason }))
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Stem and explanation from the same live values.
    const a = fmtTenths(givenA), b = fmtTenths(givenB), x = fmtTenths(ans);
    const a2 = fmtHundredths(givenA * givenA), b2 = fmtHundredths(givenB * givenB);
    const ansSq = fmtHundredths(ans * ans);
    let questionText: string;
    let steps: string;
    if (mode === 'leg') {
      questionText = `One leg of a right triangle has a length of ${a} ${unit}, and the hypotenuse of the triangle has a length of ${b} ${unit}. What is the length, in ${unit}, of the other leg of the triangle?`;
      steps = `Let $x$ be the length, in ${unit}, of the other leg. By the Pythagorean theorem, the sum of the squares of the leg lengths equals the square of the hypotenuse length, so $${a}^2+x^2=${b}^2$. Subtracting $${a}^2$ from both sides gives $x^2=${b}^2-${a}^2=${b2}-${a2}=${ansSq}$. Since $x$ is a length, $x=\\sqrt{${ansSq}}=${x}$.`;
    } else {
      questionText = `The two legs of a right triangle have lengths of ${a} ${unit} and ${b} ${unit}. What is the length, in ${unit}, of the hypotenuse of the triangle?`;
      steps = `Let $x$ be the length, in ${unit}, of the hypotenuse. By the Pythagorean theorem, the sum of the squares of the leg lengths equals the square of the hypotenuse length, so $x^2=${a}^2+${b}^2=${a2}+${b2}=${ansSq}$. Since $x$ is a length, $x=\\sqrt{${ansSq}}=${x}$.`;
    }
    const explanation = `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

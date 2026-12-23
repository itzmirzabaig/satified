import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 895
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Legs: 28 and 20 (double-digit), Hypotenuse: 4√74 (simplified radical)]
 * - Difficulty factors: [Pythagorean theorem, simplifying radicals, recognizing non-perfect squares]
 * - Distractor patterns: [Unsimplified radical, integer approximation, squared value]
 * - Constraints: [Sum of squares must not be perfect square, result must simplify]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None - word problem]
 */

export const generator_895 = {
  metadata: {
    id: "895",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1366): the choices were raw TeX outside $...$ (\sqrt{74} showed as text), two wrong
    // choices (double the coefficient, the rounded root) were no real slip and their reasons said
    // "conceptual or calculation errors", c^2 of 1,000 or more had no comma, the legs were always
    // in the ratio 7 to 5 so the radicand was always 74, and it always asked for the hypotenuse.
    // Now the legs vary, it asks for the hypotenuse or a missing leg, every value is typeset with
    // {,} commas, and the wrong choices are real slips (forgot the square root, took the root of
    // each term separately, added or subtracted the squares the wrong way) whose reasons name values.
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const isSquare = (n: number) => Number.isInteger(Math.sqrt(n));
    // Largest perfect square factor k^2 of n, so that sqrt(n) = k sqrt(n / k^2).
    const split = (n: number) => {
      for (let k = Math.floor(Math.sqrt(n)); k >= 1; k--) {
        if (n % (k * k) === 0) return { k, r: n / (k * k) };
      }
      return { k: 1, r: n };
    };
    const rad = (n: number) => {
      const { k, r } = split(n);
      if (r === 1) return `${k}`;
      return k === 1 ? `\\sqrt{${r}}` : `${k}\\sqrt{${r}}`;
    };
    // "= sqrt(n)", then "= simplified form" when simplifying changes it.
    const tail = (n: number) => ` = \\sqrt{${fmt(n)}}` + (rad(n) !== `\\sqrt{${n}}` ? ` = ${rad(n)}` : '');
    const unit = getRandomElement(['centimeters', 'inches', 'meters', 'feet', 'millimeters', 'yards']);
    const askHyp = getRandomInt(0, 1) === 1;

    let a = 0, b = 0, h = 0, target = 0, kAns = 1, rAns = 2;
    for (let tries = 0; tries < 1000; tries++) {
      if (askHyp) {
        a = getRandomInt(6, 48);
        b = getRandomInt(6, 48);
        if (a <= b) continue;
        target = a * a + b * b;
      } else {
        h = getRandomInt(12, 60);
        a = getRandomInt(4, h - 3);
        target = h * h - a * a;
      }
      if (isSquare(target)) continue;
      const sp = split(target);
      kAns = sp.k; rAns = sp.r;
      // The answer must need simplifying (a perfect square factor greater than 1).
      if (kAns < 2) continue;
      const vals = askHyp
        ? [Math.sqrt(target), target, a + b, Math.sqrt(a * a - b * b)]
        : [Math.sqrt(target), target, h - a, Math.sqrt(h * h + a * a)];
      const distinct = vals.every((v, i) => vals.every((w, j) => i === j || Math.abs(v - w) > 1e-9));
      if (distinct) break;
    }
    const answer = rad(target);

    let optionsData;
    let solution;
    if (askHyp) {
      const diff = a * a - b * b;
      optionsData = [
        { text: `$${answer}$`, isCorrect: true, reason: '' },
        { text: `$${fmt(target)}$`, isCorrect: false,
          reason: `$${fmt(target)}$ is the square of the hypotenuse, $${a}^2 + ${b}^2$, and the square root was not taken` },
        { text: `$${a + b}$`, isCorrect: false,
          reason: `$${a + b}$ is the sum of the legs, $${a} + ${b}$, which treats $\\sqrt{${a}^2 + ${b}^2}$ as if it were $${a} + ${b}$` },
        { text: `$${rad(diff)}$`, isCorrect: false,
          reason: `$${rad(diff)}$ comes from subtracting the squares of the legs, $\\sqrt{${a}^2 - ${b}^2}${tail(diff)}$, but the squares of the legs must be added` },
      ];
      solution = `By the Pythagorean theorem, the square of the hypotenuse $c$ equals the sum of the squares of the legs: ` +
        `$c^2 = ${a}^2 + ${b}^2 = ${fmt(a * a)} + ${fmt(b * b)} = ${fmt(target)}$. ` +
        `So $c = \\sqrt{${fmt(target)}} = \\sqrt{${fmt(kAns * kAns)} \\cdot ${rAns}} = ${answer}$. ` +
        `The length of the hypotenuse is $${answer}$ ${unit}.`;
    } else {
      const sum = h * h + a * a;
      optionsData = [
        { text: `$${answer}$`, isCorrect: true, reason: '' },
        { text: `$${fmt(target)}$`, isCorrect: false,
          reason: `$${fmt(target)}$ is the square of the missing leg, $${h}^2 - ${a}^2$, and the square root was not taken` },
        { text: `$${h - a}$`, isCorrect: false,
          reason: `$${h - a}$ is the difference of the given lengths, $${h} - ${a}$, which treats $\\sqrt{${h}^2 - ${a}^2}$ as if it were $${h} - ${a}$` },
        { text: `$${rad(sum)}$`, isCorrect: false,
          reason: `$${rad(sum)}$ comes from adding the squares, $\\sqrt{${h}^2 + ${a}^2}${tail(sum)}$, which treats the hypotenuse of length $${h}$ as a leg` },
      ];
      solution = `By the Pythagorean theorem, $a^2 + b^2 = c^2$, where $a$ and $b$ are the lengths of the legs and $c$ is the length of the hypotenuse. ` +
        `With $c = ${h}$ and $a = ${a}$, this gives $b^2 = ${h}^2 - ${a}^2 = ${fmt(h * h)} - ${fmt(a * a)} = ${fmt(target)}$. ` +
        `So $b = \\sqrt{${fmt(target)}} = \\sqrt{${fmt(kAns * kAns)} \\cdot ${rAns}} = ${answer}$. ` +
        `The length of the other leg is $${answer}$ ${unit}.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    const questionText = askHyp
      ? `A right triangle has legs with lengths of $${a}$ ${unit} and $${b}$ ${unit}. What is the length of this triangle's hypotenuse, in ${unit}?`
      : `The hypotenuse of a right triangle has a length of $${h}$ ${unit}, and one leg has a length of $${a}$ ${unit}. What is the length of the other leg, in ${unit}?`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

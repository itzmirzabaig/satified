import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 853
 *
 * ANALYSIS:
 * - Skill: Volume of a Sphere
 * - Issue Fixed: LaTeX rendering. `\\\\frac` and `\\\\pi` were rendering as raw text "frac" and "pi".
 *   Changed to `\\frac` and `\\pi`.
 * - Logic Update: Added fraction simplification (GCD) so the resulting volume doesn't look like an unreduced raw calculation.
 */

// Helper to simplify fractions
const gcd = (a: number, b: number): number => {
  return b === 0 ? a : gcd(b, a % b);
};

// Numbers of 1,000 or more inside math get a typeset comma.
const fmt = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');

// A plain fraction n/d as written (d > 1).
const fracTex = (n: number, d: number): string => `\\frac{${fmt(n)}}{${fmt(d)}}`;

// A multiple of pi, (n/d)pi, reduced, written without "1" coefficients or "/1" denominators.
const piTex = (n: number, d: number): string => {
  const g = gcd(n, d);
  const a = n / g, b = d / g;
  if (b === 1) return a === 1 ? '\\pi' : `${fmt(a)}\\pi`;
  return `\\frac{${a === 1 ? '' : fmt(a)}\\pi}{${fmt(b)}}`;
};

const UNITS = ['feet', 'inches', 'meters', 'centimeters'];

export const generator_853 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  // Fixed (Q1324): choices were not inside $...$ and showed "/1" denominators (\frac{3\pi}{1});
  // the wrong choices had no reasons and one (den/num times pi) was no real slip; the explanation
  // used indented display blocks instead of the Choice X is correct format; the radius could be an
  // unreduced fraction (6/4); and every draw gave the radius in feet. Now it gives the radius or the
  // diameter in one of four units, and the wrong choices are real slips (squared instead of cubed,
  // dropped the 4/3, surface area formula, or diameter used as the radius) with reasons naming values.
  generate: (): QuestionData => {
    for (;;) {
      // STEP 1: Given length L = num / den in lowest terms, not a whole number.
      const num = getRandomInt(3, 7);
      const den = getRandomInt(2, 5);
      if (num % den === 0 || gcd(num, den) !== 1) continue;
      const givenDiameter = getRandomInt(0, 1) === 1;
      const unit = getRandomElement(UNITS);

      // Radius r = rn / rd in lowest terms (half the diameter when the diameter is given).
      const rn = givenDiameter && num % 2 === 0 ? num / 2 : num;
      const rd = givenDiameter ? (num % 2 === 0 ? den : 2 * den) : den;

      // STEP 2: Correct volume (4/3) pi r^3 and the slips, each as an unreduced pair [n, d].
      const r3n = rn ** 3, r3d = rd ** 3;
      const correct: [number, number] = [4 * r3n, 3 * r3d];
      const squared: [number, number] = [4 * rn * rn, 3 * rd * rd];   // r^2 instead of r^3
      const no43: [number, number] = [r3n, r3d];                      // pi r^3, dropped the 4/3
      const surface: [number, number] = [4 * rn * rn, rd * rd];       // 4 pi r^2, surface area formula
      const dAsR: [number, number] = [4 * num ** 3, 3 * den ** 3];   // diameter used as the radius

      const third = givenDiameter ? dAsR : surface;
      const vals = [correct, squared, no43, third].map(f => (f[0] / f[1]).toFixed(9));
      if (new Set(vals).size !== 4) continue; // redraw if two choices would be equal

      const rTex = fracTex(rn, rd);
      const optionsData = [
        { text: `$${piTex(...correct)}$`, isCorrect: true, reason: '' },
        { text: `$${piTex(...squared)}$`, isCorrect: false,
          reason: `$${piTex(...squared)}$ is $\\frac{4}{3}\\pi r^2$, which squares the radius instead of cubing it` },
        { text: `$${piTex(...no43)}$`, isCorrect: false,
          reason: `$${piTex(...no43)}$ is $\\pi r^3$, which leaves out the factor $\\frac{4}{3}$ in the volume formula` },
        givenDiameter
          ? { text: `$${piTex(...dAsR)}$`, isCorrect: false,
              reason: `$${piTex(...dAsR)}$ uses the diameter, $${fracTex(num, den)}$, as the radius instead of half of it` }
          : { text: `$${piTex(...surface)}$`, isCorrect: false,
              reason: `$${piTex(...surface)}$ is $4\\pi r^2$, which is the surface area of the sphere, not its volume` }
      ];

      // STEP 3: Shuffle
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 4: Explanation
      const radiusStep = givenDiameter
        ? `The radius is half the diameter, so $r = \\frac{1}{2} \\cdot ${fracTex(num, den)} = ${rTex}$. `
        : '';
      const g = gcd(correct[0], correct[1]);
      const unreduced = `\\frac{${fmt(correct[0])}}{${fmt(correct[1])}}\\pi`;
      const reduceStep = g === 1 ? '' : ` = ${piTex(...correct)}`;
      const explanation =
        `Choice ${correctOption.letter} is correct. The volume of a sphere with radius $r$ is $V = \\frac{4}{3}\\pi r^3$. ` +
        radiusStep +
        `Substituting $r = ${rTex}$ gives $V = \\frac{4}{3}\\pi\\left(${rTex}\\right)^3 = \\frac{4}{3} \\cdot ${fracTex(r3n, r3d)}\\pi = ${unreduced}${reduceStep}$. ` +
        `So the volume of the sphere is $${piTex(...correct)}$ cubic ${unit}. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      const given = givenDiameter ? 'diameter' : 'radius';
      return {
        questionText: `A sphere has a ${given} of $${fracTex(num, den)}$ ${unit}. What is the volume, in cubic ${unit}, of the sphere?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
  }
};

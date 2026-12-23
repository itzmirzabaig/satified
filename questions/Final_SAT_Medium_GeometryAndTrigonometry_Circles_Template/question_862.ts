import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 862
 *
 * ORIGINAL ANALYSIS:
 * - Intent: convert a whole-degree angle to its radian measure (a Circles skill).
 * - Question type: Text -> Multiple Choice Text.
 * - Figure generation: None.
 *
 * REPAIR NOTES:
 * - Old distractors were built as degrees/2 and min(degrees*2, 180). For 45/135
 *   this produced non-integer degrees fed through a gcd() that assumes integers
 *   (float artifacts), and for 90/120/135/150 the "double" distractor clamped to
 *   180 and collided with the hardcoded pi distractor -> DUP_OPTIONS.
 */

// Fixed (Q1333): the wrong choices were just other standard angles ("this is the radian measure
// of 135 degrees"), which is no real slip and named no slip; degree values sat outside math; it
// always converted degrees to radians from 7 angles. Now it converts degrees to radians or
// radians to degrees over a wider set of angles, and the wrong choices are real slips (the
// inverted conversion factor, dropping pi, and using the wrong number of degrees for pi
// radians), each reason naming its value. All values are exact reduced fractions.

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

// Reduced fraction n/d as TeX, with an optional factor such as \pi written after the numerator.
const fracTex = (n: number, d: number, factor = ''): string => {
  const g = gcd(n, d);
  const num = n / g;
  const den = d / g;
  const top = factor ? (num === 1 ? factor : `${fmt(num)}${factor}`) : fmt(num);
  return den === 1 ? top : `\\frac{${top}}{${fmt(den)}}`;
};

// Degrees to radians uses any of these; radians to degrees uses only the even ones so that the
// "half" slip (treating 2 pi radians as 180 degrees) stays a whole number.
const FORWARD_ANGLES = [15, 20, 30, 36, 40, 45, 60, 72, 75, 90, 105, 120, 135, 140, 150, 160, 210, 225, 240, 270, 300, 315, 330];
const REVERSE_ANGLES = [20, 30, 36, 40, 60, 72, 90, 120, 140, 150, 160, 210, 240, 270, 300, 330];

export const generator_862 = {
  metadata: {
    id: "862",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const toRadians = Math.random() < 0.5;
    const d = getRandomElement(toRadians ? FORWARD_ANGLES : REVERSE_ANGLES);
    const g = gcd(d, 180);
    const n = d / g;     // radian measure is n*pi/m
    const m = 180 / g;
    const radTex = fracTex(d, 180, '\\pi');
    const coefTex = fracTex(d, 180); // n/m without pi

    let questionText: string;
    let steps: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];

    if (toRadians) {
      const invertedTex = `\\frac{${fmt(180 * d)}}{\\pi}`;
      const halfTex = fracTex(d, 360, '\\pi');
      questionText = `The measure of angle $Z$ is $${d}^{\\circ}$. What is the measure, in radians, of angle $Z$?`;
      steps = `Since $180^{\\circ}$ is equal to $\\pi$ radians, multiply the degree measure by $\\frac{\\pi}{180}$: $${d} \\cdot \\frac{\\pi}{180} = \\frac{${d}\\pi}{180} = ${radTex}$. So the measure of angle $Z$ is $${radTex}$ radians.`;
      optionsData = [
        { text: `$${radTex}$`, isCorrect: true, reason: '' },
        { text: `$${invertedTex}$`, isCorrect: false,
          reason: `$${invertedTex}$ is $${d} \\cdot \\frac{180}{\\pi}$, which multiplies by $\\frac{180}{\\pi}$ instead of $\\frac{\\pi}{180}$` },
        { text: `$${coefTex}$`, isCorrect: false,
          reason: `$${coefTex}$ is $\\frac{${d}}{180}$, which leaves out the factor of $\\pi$` },
        { text: `$${halfTex}$`, isCorrect: false,
          reason: `$${halfTex}$ is $\\frac{${d}\\pi}{360}$, which treats $360^{\\circ}$ instead of $180^{\\circ}$ as equal to $\\pi$ radians` }
      ];
    } else {
      // Inverted factor: (n pi / m)(pi / 180) = n pi^2 / (180 m), reduced.
      const invertedTex = fracTex(n, 180 * m, '\\pi^2');
      const product = n === 1 ? `180` : `${n} \\cdot 180`;
      questionText = `The measure of angle $Z$ is $${radTex}$ radians. What is the measure, in degrees, of angle $Z$?`;
      steps = `Since $\\pi$ radians is equal to $180^{\\circ}$, multiply the radian measure by $\\frac{180}{\\pi}$: $${radTex} \\cdot \\frac{180}{\\pi} = ${m === 1 ? product : `\\frac{${product}}{${m}}`} = ${d}$. So the measure of angle $Z$ is $${d}^{\\circ}$.`;
      optionsData = [
        { text: `$${d}$`, isCorrect: true, reason: '' },
        { text: `$${2 * d}$`, isCorrect: false,
          reason: `$${2 * d}$ is $${coefTex} \\cdot 360$, which treats $\\pi$ radians as $360^{\\circ}$ instead of $180^{\\circ}$` },
        { text: `$${d / 2}$`, isCorrect: false,
          reason: `$${d / 2}$ is $${coefTex} \\cdot 90$, which treats $2\\pi$ radians as $180^{\\circ}$ instead of $360^{\\circ}$` },
        { text: `$${invertedTex}$`, isCorrect: false,
          reason: `$${invertedTex}$ is $${radTex} \\cdot \\frac{\\pi}{180}$, which multiplies by $\\frac{\\pi}{180}$ instead of $\\frac{180}{\\pi}$` }
      ];
    }

    // Values are distinct by construction: in each direction one choice has pi^2 or 1/pi,
    // one has no pi or is the answer, and the others differ from the answer by a factor of 2.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${steps} ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

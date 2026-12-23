import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 848
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base: 5, height: 3 (single-digit)]
 * - Difficulty factors: [Right triangle area, identifying base/height from figure]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Base and height must be clear from figure orientation]
 * - Question type: [Figure→Fill in blank]
 * - Figure generation: [Right triangle with legs labeled]
 *
 * FIXED:
 * - The legacy figure was a set of nested IIFEs whose SVG <text> nodes contained
 *   raw "${base" / "${height" fragments (TEMPLATE_LEFTOVER) and drew only axes,
 *   never the triangle. Rebuilt as a single self-contained SVG template literal
 *   (house style): a right triangle with the right angle at the lower-left, the
 *   horizontal leg labelled with `base` and the vertical leg labelled with
 *   `height`, plus a right-angle marker. Figure is schematic ("not drawn to
 *   scale"), so its fixed shape stays consistent with every numeric draw.
 * - Answer is a fill-in; area = base*height/2 is exact (one leg may be odd, giving
 *   a clean .5 decimal). Question text tells the student to enter a fraction or
 *   decimal so a value like 7.5 grades correctly.
 */

export const generator_848 = {
  metadata: {
    id: "848",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1319): the figure was a fixed shape marked "not drawn to scale" and used a hard
  // coded blue, so a triangle with legs 4 and 8 looked wide and flat and the color did not
  // follow dark mode; the explanation did not start with "The correct answer is N." and left
  // the leg lengths outside math; and every draw asked for the area. Now the triangle is drawn
  // to true proportions in currentColor (right angle on the left or right), and it asks for
  // the area (given both legs) or for a leg labeled x (given the area and the other leg).
  generate: (): QuestionData => {
    // STEP 1: Leg lengths (inches). The area b*h/2 is an integer or ends in .5, exact.
    const base = getRandomInt(4, 10);
    const height = getRandomInt(3, 8);
    const area = (base * height) / 2;
    const areaText = Number.isInteger(area) ? area.toString() : area.toFixed(1);
    // 0: ask the area, 1: ask the vertical leg x, 2: ask the horizontal leg x
    const mode = getRandomInt(0, 2);
    const rightAngleLeft = getRandomInt(0, 1) === 1;

    // STEP 2: Figure drawn to scale inside a 240 by 150 box, centered in the view.
    const s = Math.min(240 / base, 150 / height);
    const w = base * s, hgt = height * s;
    const r1 = (n: number) => Math.round(n * 10) / 10;
    const yB = r1(100 + hgt / 2), yT = r1(100 - hgt / 2);
    const xL = r1(180 - w / 2), xR = r1(180 + w / 2);
    const xA = rightAngleLeft ? xL : xR;          // vertex with the right angle
    const dir = rightAngleLeft ? 1 : -1;          // toward the other end of the base
    const m = 12;                                 // right-angle marker size
    const baseLabel = mode === 2 ? 'x' : String(base);
    const heightLabel = mode === 1 ? 'x' : String(height);
    const italic = (t: string) => (t === 'x' ? ' font-style="italic"' : '');
    const hx = rightAngleLeft ? xA - 12 : xA + 12;
    const hAnchor = rightAngleLeft ? 'end' : 'start';
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 360 215" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
  <polygon points="${xL},${yB} ${xR},${yB} ${xA},${yT}" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>
  <path d="M ${xA} ${r1(yB - m)} L ${r1(xA + dir * m)} ${r1(yB - m)} L ${r1(xA + dir * m)} ${yB}" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="180" y="${r1(yB + 24)}" text-anchor="middle" font-size="17" fill="currentColor"${italic(baseLabel)}>${baseLabel}</text>
  <text x="${hx}" y="${r1(100 + 6)}" text-anchor="${hAnchor}" font-size="17" fill="currentColor"${italic(heightLabel)}>${heightLabel}</text>
</svg></div>`;

    // STEP 3: Question by mode.
    if (mode === 0) {
      return {
        questionText: `The figure shows the lengths, in inches, of the two legs of a right triangle. What is the area of the triangle, in square inches?`,
        figureCode,
        options: [],
        correctAnswer: areaText,
        explanation: `The correct answer is ${areaText}. The area of a triangle is $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$. In a right triangle, the two legs are perpendicular, so one leg can be the base and the other the height. With legs of $${base}$ inches and $${height}$ inches, the area is $\\frac{1}{2}(${base})(${height}) = ${areaText}$ square inches.`
      };
    }

    const known = mode === 1 ? base : height;
    const unknown = mode === 1 ? height : base;
    return {
      questionText: `The right triangle shown has an area of $${areaText}$ square inches. The lengths of its legs are given in inches. What is the value of $x$?`,
      figureCode,
      options: [],
      correctAnswer: unknown.toString(),
      explanation: `The correct answer is ${unknown}. The area of a triangle is $\\frac{1}{2} \\times \\text{base} \\times \\text{height}$, and in a right triangle the two legs are the base and the height. So $\\frac{1}{2}(${known})x = ${areaText}$. Multiplying both sides by $2$ gives $${known}x = ${base * height}$, and dividing both sides by $${known}$ gives $x = ${unknown}$.`
    };
  }
};

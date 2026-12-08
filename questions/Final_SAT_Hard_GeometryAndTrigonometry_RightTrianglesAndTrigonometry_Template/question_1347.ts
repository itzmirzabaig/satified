import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1347
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [adjacent leg: 11, hypotenuse: 28, cos(x°) = 11/28]
 * - Difficulty factors: [Basic cosine ratio, identifying adjacent side and hypotenuse]
 * - Constraints: [cos = adjacent/hypotenuse]
 * - Question type: [Figure→Fill in the blank]
 * - Figure generation: [Right triangle with sides labeled]
 */

// Greatest common divisor (Euclid) so the ratio can be reduced to lowest terms.
function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

export const generator_1347 = {
  metadata: {
    id: "1347",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // cos(x°) = adjacent / hypotenuse. Adjacent leg is strictly shorter than the
    // hypotenuse for every draw, so the ratio is a valid cosine in (0, 1).
    // FIXED (review of site question 874): the adjacent leg could be as short as a
    // sixth of the hypotenuse, giving a sliver of a triangle where the angle arc ran
    // into the right angle mark, and the x° label sat at a fixed spot that overlapped
    // the right angle mark on steep triangles. The adjacent leg is now between 30%
    // and 90% of the hypotenuse, and the arc radius and label position are computed
    // from the drawn sides. The explanation now starts with the answer.
    const hypotenuse = getRandomInt(15, 30);
    const adjacent = getRandomInt(Math.ceil(0.3 * hypotenuse), Math.floor(0.9 * hypotenuse));

    // Length of the opposite leg (used only to shape the figure; never shown to
    // the student, so an irrational value here is fine).
    const opposite = Math.sqrt(hypotenuse * hypotenuse - adjacent * adjacent);

    // Reduce the cosine ratio to lowest terms for the canonical answer.
    const g = gcd(adjacent, hypotenuse);
    const reducedNum = adjacent / g;
    const reducedDen = hypotenuse / g;

    // ── Figure: angle x at A (bottom left), right angle at B (bottom right),
    // C above B. AB is the adjacent leg, AC the hypotenuse; drawn to true proportions.
    const W = 380, H = 300, padL = 40, padR = 50, padT = 30, padB = 40;
    const scale = Math.min((W - padL - padR) / adjacent, (H - padT - padB) / opposite);
    const ax = padL, ay = H - padB;
    const bx = ax + adjacent * scale, by = ay;
    const cx = bx, cy = by - opposite * scale;
    const baseLen = bx - ax;
    const hypPx = hypotenuse * scale;
    const ux = (cx - ax) / hypPx, uy = (cy - ay) / hypPx;

    // Right angle mark at B.
    const sq = 12;
    const rightAngleMark =
      `<path d="M ${(bx - sq).toFixed(1)} ${by} L ${(bx - sq).toFixed(1)} ${by - sq} L ${bx.toFixed(1)} ${by - sq}" ` +
      `fill="none" stroke="currentColor" stroke-width="1.5"/>`;

    // Arc at A, never more than 40% of the base so it stays clear of the right angle mark.
    const arcR = Math.min(26, 0.4 * baseLen);
    const arcEndX = ax + ux * arcR, arcEndY = ay + uy * arcR;
    const angleArc =
      `<path d="M ${(ax + arcR).toFixed(1)} ${ay} A ${arcR.toFixed(1)} ${arcR.toFixed(1)} 0 0 0 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}" ` +
      `fill="none" stroke="currentColor" stroke-width="1.5"/>`;
    // x° label on the bisector of the angle; further out when the angle is narrow.
    const half = Math.atan2(ay - cy, cx - ax) / 2;
    const lblD = half < Math.PI / 12 ? arcR + 40 : arcR + 14;
    const lblX = ax + lblD * Math.cos(half);
    const lblY = ay - lblD * Math.sin(half);
    // Hypotenuse label just outside the slanted side.
    const hypLX = (ax + cx) / 2 + 12 * uy, hypLY = (ay + cy) / 2 - 12 * ux;
    const vbTop = Math.floor(cy - 24);

    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 ${vbTop} ${W} ${H - vbTop}" style="width:100%;height:auto;display:block;font-family:sans-serif;" ` +
      `xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor">` +
      `<polygon points="${ax},${ay} ${bx.toFixed(1)},${by} ${cx.toFixed(1)},${cy.toFixed(1)}" ` +
      `fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      rightAngleMark +
      angleArc +
      `<text x="${lblX.toFixed(1)}" y="${(lblY + 5).toFixed(1)}" font-size="16" fill="currentColor" stroke="none">x&#176;</text>` +
      `<text x="${((ax + bx) / 2).toFixed(1)}" y="${ay + 24}" text-anchor="middle" font-size="16" fill="currentColor" stroke="none">${adjacent}</text>` +
      `<text x="${hypLX.toFixed(1)}" y="${(hypLY + 5).toFixed(1)}" text-anchor="end" font-size="16" fill="currentColor" stroke="none">${hypotenuse}</text>` +
      `</svg></div>`;

    const reduceStep = g > 1 ? ` = \\frac{${reducedNum}}{${reducedDen}}` : '';
    return {
      questionText: `In the right triangle shown, what is the value of $\\cos x^\\circ$? (Enter your answer as a fraction or decimal.)`,
      figureCode,
      options: [], // Fill in the blank
      correctAnswer: `${reducedNum}/${reducedDen}`,
      explanation: `The correct answer is $\\frac{${reducedNum}}{${reducedDen}}$. The cosine of an acute angle in a right triangle is the length of the leg adjacent to the angle divided by the length of the hypotenuse. In the triangle shown, the leg adjacent to the angle measuring $x^\\circ$ has length ${adjacent}, and the hypotenuse, the side opposite the right angle, has length ${hypotenuse}. Therefore $\\cos x^\\circ = \\frac{${adjacent}}{${hypotenuse}}${reduceStep}$.`
    };
  }
};

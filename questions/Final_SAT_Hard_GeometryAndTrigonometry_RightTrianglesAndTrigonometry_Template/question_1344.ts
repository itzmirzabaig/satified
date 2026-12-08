import { getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1344
 *
 * FIXES:
 * - Replaced broken/invisible figure with a clean SVG right triangle.
 * - Fixed LaTeX syntax `^\\\\circ` to `^{\\circ}` in the text.
 * - Used `x°` directly in SVG text to avoid LaTeX rendering issues inside the image.
 * - Added correct labels for "Opposite" and "Hypotenuse" values based on the random triple.
 *
 * FIXED (review of site question 871):
 * - The figure was always the same fixed shape whatever the side lengths, so a
 *   triangle labeled 7 and 25 (or 24 and 25) looked the same; it is now drawn to
 *   true proportions from the triple, with the angle arc and labels computed from
 *   the drawn sides.
 * - The explanation used markdown bullets and bare lines and did not start with the
 *   answer; it is now plain sentences starting "The correct answer is".
 */

export const generator_1344 = {
  metadata: {
    id: "1344",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Primitive Pythagorean triples, so opposite/hypotenuse is already in lowest terms.
    const triples = [
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
      [20, 21, 29]
    ];
    const triple = getRandomElement(triples) as [number, number, number];
    const [leg1, leg2, hyp] = triple;

    // Randomly choose which leg is opposite angle x
    const isLeg1Opposite = Math.random() < 0.5;
    const opposite = isLeg1Opposite ? leg1 : leg2;
    const adjacent = isLeg1Opposite ? leg2 : leg1;

    // ── Figure: true proportions. Angle x at the left vertex A, right angle at B
    // (bottom right), C above B. AB (horizontal) is adjacent to x, BC (vertical) is
    // opposite x, AC is the hypotenuse. Only the opposite leg and the hypotenuse
    // are labeled.
    const W = 360, H = 300, padL = 40, padR = 60, padT = 30, padB = 30;
    const k = Math.min((W - padL - padR) / adjacent, (H - padT - padB) / opposite);
    const ax = padL, ay = H - padB;
    const bx = ax + adjacent * k, by = ay;
    const cx = bx, cy = by - opposite * k;
    const hypPx = hyp * k;
    // unit vector from A toward C
    const ux = (cx - ax) / hypPx, uy = (cy - ay) / hypPx;
    // angle arc at A from the base ray to the hypotenuse ray
    const arcR = 28;
    const arcEndX = ax + arcR * ux, arcEndY = ay + arcR * uy;
    // label on the bisector of angle x
    const half = Math.atan2(-(cy - ay), cx - ax) / 2; // half of angle x, in radians
    // a narrow angle needs the label further out so it fits inside the wedge
    const lblD = half < Math.PI / 12 ? arcR + 38 : arcR + 14;
    const lblX = ax + lblD * Math.cos(half);
    const lblY = ay - lblD * Math.sin(half);
    // hypotenuse label: outside the triangle (up and to the left of the midpoint)
    const hmx = (ax + cx) / 2, hmy = (ay + cy) / 2;
    const hnx = uy, hny = -ux; // normal pointing away from B
    const hypLX = hmx + 14 * hnx, hypLY = hmy + 14 * hny;
    const sq = 14;
    const vbTop = Math.floor(cy - 24);

    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 ${vbTop} ${W} ${H - vbTop}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${ax},${ay} ${bx.toFixed(1)},${by} ${cx.toFixed(1)},${cy.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<polyline points="${(bx - sq).toFixed(1)},${by} ${(bx - sq).toFixed(1)},${by - sq} ${bx.toFixed(1)},${by - sq}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<path d="M ${ax + arcR} ${ay} A ${arcR} ${arcR} 0 0 0 ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${lblX.toFixed(1)}" y="${(lblY + 5).toFixed(1)}" text-anchor="start" font-size="15" fill="currentColor">x°</text>` +
      `<text x="${(hypLX).toFixed(1)}" y="${(hypLY + 5).toFixed(1)}" text-anchor="end" font-size="16" font-weight="bold" fill="currentColor">${hyp}</text>` +
      `<text x="${(bx + 10).toFixed(1)}" y="${((by + cy) / 2 + 5).toFixed(1)}" text-anchor="start" font-size="16" font-weight="bold" fill="currentColor">${opposite}</text>` +
      `</svg></div>`;

    return {
      questionText: `In the triangle shown, what is the value of $\\sin x^{\\circ}$?`,
      figureCode: svgCode,
      options: [], // Fill in the blank
      correctAnswer: `${opposite}/${hyp}`,
      explanation: `The correct answer is $\\frac{${opposite}}{${hyp}}$. In a right triangle, the sine of an acute angle is the length of the side opposite the angle divided by the length of the hypotenuse. In the triangle shown, the side opposite the angle measuring $x^{\\circ}$ has length ${opposite}, and the hypotenuse, the side opposite the right angle, has length ${hyp}. Therefore, $\\sin x^{\\circ} = \\frac{${opposite}}{${hyp}}$.`
    };
  }
};

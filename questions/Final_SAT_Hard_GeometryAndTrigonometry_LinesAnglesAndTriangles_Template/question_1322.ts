import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1322
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Parallel lines, triangle angle sum, exterior angle]
 * - Constraints: [g || t; angles a and b given; find w]
 * - Question type: [Figure -> Fill in the blank]
 *
 * REBUILT (earlier): the original figure had no labels and the answer formula
 * only worked for an isosceles apex. The figure became a labeled schematic:
 * parallel lines g and t, transversals r and s meeting on t, a = interior angle
 * at the top left, b = exterior angle at the top right, w = apex angle, so
 * w = 180 - a - (180 - b) = b - a.
 *
 * FIXED (review of site question 846):
 * - Before: the triangle was always drawn the same (about 58, 58 and 64 degrees)
 *   whatever a and b were, so the picture contradicted the numbers (a = 41 drawn
 *   as 58); the w label sat on top of the crossing lines; the explanation did
 *   not start with the answer.
 * - Now: the triangle is drawn to true proportions from a and b (base RS is
 *   sized so the apex lands on line t), the w label sits clear of the lines,
 *   and the explanation starts "The correct answer is w."
 */

export const generator_1322 = {
  metadata: {
    id: "1322",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Given angles. a is acute (interior, top left); b is obtuse
    // (exterior at top right). w = b - a is a positive integer.
    const a = getRandomInt(35, 55);
    const b = getRandomInt(110, 130);

    // STEP 2: interior angle at top right = 180 - b (linear pair along line g);
    // triangle sum: a + (180 - b) + w = 180, so w = b - a.
    const interiorTopRight = 180 - b;
    const w = b - a;

    // STEP 3: Figure drawn to true proportions. R and S on line g, apex P on
    // line t. With height h between the lines, RS = h (cot a + cot c), where
    // c = 180 - b is the interior angle at S.
    const width = 460;
    const height = 270;
    const yG = 75;          // line g (top)
    const yT = 205;         // line t (bottom, parallel to g)
    const h = yT - yG;
    const rad = (d: number) => (d * Math.PI) / 180;
    const cotA = 1 / Math.tan(rad(a));
    const cotC = 1 / Math.tan(rad(interiorTopRight));
    const base = h * (cotA + cotC);
    const xR = width / 2 - 10 - base / 2;
    const xS = xR + base;
    const xP = xR + h * cotA;

    // Extend each transversal past the lines it crosses so it reads as a line.
    const ext = (x1: number, y1: number, x2: number, y2: number, k: number) => {
      const dx = x2 - x1, dy = y2 - y1;
      return { x: +(x2 + dx * k).toFixed(1), y: +(y2 + dy * k).toFixed(1) };
    };
    const rTop = ext(xP, yT, xR, yG, 0.3);
    const rBot = ext(xR, yG, xP, yT, 0.3);
    const sTop = ext(xP, yT, xS, yG, 0.3);
    const sBot = ext(xS, yG, xP, yT, 0.3);
    const f = (n: number) => +n.toFixed(1);

    // Label spots: a inside the triangle near R (along the bisector of angle a),
    // b in the exterior angle at S (bisector of the angle between g to the right
    // and the ray down to P), w just above the apex inside the triangle.
    const bisect = (x: number, y: number, ang1: number, ang2: number, dist: number) => {
      const m = rad((ang1 + ang2) / 2);
      return { x: f(x + dist * Math.cos(m)), y: f(y + dist * Math.sin(m)) };
    };
    // Angles measured clockwise from the positive x direction (SVG y points down).
    const la = bisect(xR, yG, 0, a, 30);
    const lb = bisect(xS, yG, 0, 180 - interiorTopRight, 30);
    // w sits on the bisector of the apex angle, far enough up that the text
    // clears both sides even when the apex angle is narrow.
    const toR = { x: xR - xP, y: -h }, toS = { x: xS - xP, y: -h };
    const nR = Math.hypot(toR.x, toR.y), nS = Math.hypot(toS.x, toS.y);
    const bx = toR.x / nR + toS.x / nS, by = toR.y / nR + toS.y / nS;
    const nb = Math.hypot(bx, by);
    const dW = Math.min(16 / Math.sin(rad(w / 2)) + 4, h * 0.6);
    const lw = { x: f(xP + (bx / nb) * dW), y: f(yT + (by / nb) * dW + 5) };

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">`
      + `<line x1="25" y1="${yG}" x2="415" y2="${yG}" stroke="currentColor" stroke-width="2"/>`
      + `<text x="424" y="${yG + 5}" font-size="16" font-style="italic" fill="currentColor">g</text>`
      + `<path d="M 45 ${yG} l 8 -4 M 45 ${yG} l 8 4" fill="none" stroke="currentColor" stroke-width="1.5"/>`
      + `<line x1="25" y1="${yT}" x2="415" y2="${yT}" stroke="currentColor" stroke-width="2"/>`
      + `<text x="424" y="${yT + 5}" font-size="16" font-style="italic" fill="currentColor">t</text>`
      + `<path d="M 45 ${yT} l 8 -4 M 45 ${yT} l 8 4" fill="none" stroke="currentColor" stroke-width="1.5"/>`
      + `<line x1="${rTop.x}" y1="${rTop.y}" x2="${rBot.x}" y2="${rBot.y}" stroke="currentColor" stroke-width="2"/>`
      + `<text x="${f(rTop.x - 14)}" y="${f(rTop.y + 4)}" font-size="16" font-style="italic" fill="currentColor">r</text>`
      + `<line x1="${sTop.x}" y1="${sTop.y}" x2="${sBot.x}" y2="${sBot.y}" stroke="currentColor" stroke-width="2"/>`
      + `<text x="${f(sTop.x + 6)}" y="${f(sTop.y + 4)}" font-size="16" font-style="italic" fill="currentColor">s</text>`
      + `<text x="${la.x}" y="${la.y + 5}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">a&#176;</text>`
      + `<text x="${lb.x}" y="${lb.y + 5}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">b&#176;</text>`
      + `<text x="${lw.x}" y="${lw.y}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">w&#176;</text>`
      + `</svg></div>`;

    return {
      questionText: `In the figure, parallel lines $g$ and $t$ are intersected by transversals $r$ and $s$, which meet to form a triangle. If $a = ${a}$ and $b = ${b}$, what is the value of $w$?`,
      figureCode,
      options: [],
      correctAnswer: w.toString(),
      explanation: `The correct answer is ${w}. The angle marked $b^{\\circ}$ and the interior angle of the triangle at the same vertex form a straight angle along line $g$, so that interior angle measures $180 - b = 180 - ${b} = ${interiorTopRight}$ degrees. The three interior angles of the triangle are $a^{\\circ} = ${a}^{\\circ}$, $${interiorTopRight}^{\\circ}$, and $w^{\\circ}$, and they sum to $180^{\\circ}$. Therefore $w = 180 - ${a} - ${interiorTopRight} = ${w}$.`
    };
  }
};

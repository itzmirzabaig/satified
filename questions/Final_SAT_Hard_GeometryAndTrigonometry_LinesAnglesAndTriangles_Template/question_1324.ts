import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1324
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [lengths chosen so YZ = WX * YQ / WQ is a positive integer]
 * - Difficulty factors: [Similar triangles, proportional reasoning, AA similarity]
 * - Distractor patterns: [N/A - fill in the blank]
 * - Constraints: [Lines WZ and XY intersect at Q; triangles WQX and YQZ similar by AA
 *   via vertical angles at Q and congruent angles at W and Y]
 * - Question type: [Figure -> Fill in the blank]
 *
 * REBUILT: original figure IIFE was corrupted (broken _svg_* fragments, unbalanced
 * parens at line 54) causing IMPORT_FAIL. Rebuilt generate() with answer-first
 * integer construction (no rounded-display / exact-compute mismatch, no float
 * artifacts). The figure is now drawn to true proportions for each draw (see below),
 * with no numeric length labels.
 */

export const generator_1324 = {
  metadata: {
    id: "1324",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Choose integer side lengths so YZ = WX * YQ / WQ is a positive integer.
    // Similar triangles WQX ~ YQZ (vertical angles at Q; angle W = angle Y).
    // Corresponding sides: WQ<->YQ, QX<->QZ, WX<->YZ  =>  YZ/WX = YQ/WQ.
    // Construction: pick WQ and YQ, reduce YQ/WQ to lowest terms p/q, then choose
    // WX as a multiple of q so YZ = WX * p / q = (WX / q) * p is always an integer.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let WQ = 0, YQ = 0, WX = 0, YZ = 0;
    let tries = 0;
    do {
      tries++;
      WQ = getRandomInt(40, 90);
      YQ = getRandomInt(30, 90);
      const g = gcd(YQ, WQ);
      const p = YQ / g;         // numerator of reduced ratio
      const q = WQ / g;         // denominator of reduced ratio
      // WX in [40,90] and a multiple of q. Range of valid multiples:
      const loMult = Math.ceil(40 / q);
      const hiMult = Math.floor(90 / q);
      if (hiMult < loMult) { YZ = NaN; continue; } // q too large; retry
      WX = getRandomInt(loMult, hiMult) * q;
      YZ = (WX / q) * p;        // exact integer by construction
    } while (
      tries < 50 &&
      (
        !Number.isInteger(YZ) ||   // guaranteed integer, but assert defensively
        YZ < 10 ||                 // avoid degenerate tiny answers
        YZ > 200 ||
        YQ === WQ ||               // avoid a trivial 1:1 ratio
        WX === WQ                  // avoid the figure reading as congruent, not similar
      )
    );

    // Deterministic integer fallback if the bounded loop never hit a clean draw.
    if (!Number.isInteger(YZ) || YZ < 10 || YZ > 200 || YQ === WQ || WX === WQ) {
      WQ = 70; YQ = 63; WX = 60; YZ = (WX * YQ) / WQ; // = 54
    }

    // XQ is extra given information (corresponds to QZ but is not needed to find YZ).
    // Before: XQ was drawn from [WX + 20, WX + 80], which often broke the triangle
    // inequality (WQ = 45, WX = 90, XQ = 152 is not a triangle). Now XQ is drawn
    // strictly between |WQ - WX| and WQ + WX, and the angle at Q is kept between
    // 35 and 140 degrees so the figure is a real, readable triangle.
    let XQ = 0, theta = 0;
    for (let t = 0; t < 200; t++) {
      XQ = getRandomInt(Math.abs(WQ - WX) + 5, WQ + WX - 5);
      const c = (WQ * WQ + XQ * XQ - WX * WX) / (2 * WQ * XQ);
      theta = Math.acos(Math.max(-1, Math.min(1, c)));
      const deg = theta * 180 / Math.PI;
      if (deg >= 35 && deg <= 140 && XQ !== WX && XQ !== WQ && XQ !== YQ && XQ !== YZ) break;
    }

    // ---- Figure: before, a fixed symmetric bow tie (both triangles congruent), which
    // contradicted the given lengths. Now drawn to true proportions: Q at the origin,
    // W and X on rays making angle theta at Q (law of cosines), Y on the ray opposite X
    // with QY = YQ, and Z on the ray opposite W with QZ = XQ * YQ / WQ, so the angles
    // at W and Y really are congruent.
    const k = YQ / WQ;
    const QZ = XQ * k;
    const dir = (a: number) => [Math.cos(a), Math.sin(a)];
    const dW = dir(Math.PI - theta / 2), dX = dir(Math.PI + theta / 2);
    const pts: Record<string, number[]> = {
      Q: [0, 0],
      W: [dW[0] * WQ, dW[1] * WQ],
      X: [dX[0] * XQ, dX[1] * XQ],
      Y: [-dX[0] * YQ, -dX[1] * YQ],
      Z: [-dW[0] * QZ, -dW[1] * QZ]
    };
    const all = Object.values(pts);
    const xmin = Math.min(...all.map(p => p[0])), xmax = Math.max(...all.map(p => p[0]));
    const ymin = Math.min(...all.map(p => p[1])), ymax = Math.max(...all.map(p => p[1]));
    const W = 400, H = 300, P = 30;
    const s = Math.min((W - 2 * P) / (xmax - xmin), (H - 2 * P) / (ymax - ymin));
    const ox = (W - s * (xmax - xmin)) / 2, oy = (H - s * (ymax - ymin)) / 2;
    const mx = (x: number) => +(ox + (x - xmin) * s).toFixed(1);
    const my = (y: number) => +(H - oy - (y - ymin) * s).toFixed(1);
    const line = (a: number[], b: number[]) =>
      `<line x1="${mx(a[0])}" y1="${my(a[1])}" x2="${mx(b[0])}" y2="${my(b[1])}" stroke="currentColor" stroke-width="2.5"/>`;
    // labels pushed outward from Q along each vertex's ray
    const label = (p: number[], t: string, ux: number, uy: number) =>
      `<text x="${(mx(p[0]) + ux * 16).toFixed(1)}" y="${(my(p[1]) - uy * 16 + 5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="600" fill="currentColor">${t}</text>`;
    const dot = (p: number[]) =>
      `<circle cx="${mx(p[0])}" cy="${my(p[1])}" r="3" fill="currentColor"/>`;

    const figureCode =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;overflow:visible;" xmlns="http://www.w3.org/2000/svg">` +
      line(pts.W, pts.Z) +
      line(pts.X, pts.Y) +
      line(pts.W, pts.X) +
      line(pts.Y, pts.Z) +
      dot(pts.W) + dot(pts.X) + dot(pts.Q) + dot(pts.Z) + dot(pts.Y) +
      label(pts.W, 'W', dW[0], dW[1]) +
      label(pts.X, 'X', dX[0], dX[1]) +
      label(pts.Y, 'Y', -dX[0], -dX[1]) +
      label(pts.Z, 'Z', -dW[0], -dW[1]) +
      label(pts.Q, 'Q', 0, 1) +
      `</svg></div>`;

    return {
      questionText:
        `In the figure shown, $\\overline{WZ}$ and $\\overline{XY}$ intersect at point $Q$, ` +
        `and $\\angle W$ is congruent to $\\angle Y$. ` +
        `$YQ = ${YQ}$, $WQ = ${WQ}$, $WX = ${WX}$, and $XQ = ${XQ}$. ` +
        `What is the length of $\\overline{YZ}$?`,
      figureCode,
      options: [],
      correctAnswer: YZ.toString(),
      // Before: the explanation did not open with the answer.
      explanation:
        `The correct answer is ${YZ}. ` +
        `Since $\\overline{WZ}$ and $\\overline{XY}$ intersect at $Q$, the vertical angles ` +
        `$\\angle WQX$ and $\\angle YQZ$ are congruent. Together with the given congruent ` +
        `angles at $W$ and $Y$, triangles $WQX$ and $YQZ$ are similar by AA similarity, ` +
        `so corresponding sides are proportional: $\\frac{YZ}{WX} = \\frac{YQ}{WQ}$. ` +
        `Substituting the given values gives $\\frac{YZ}{${WX}} = \\frac{${YQ}}{${WQ}}$, ` +
        `so $YZ = ${WX} \\times \\frac{${YQ}}{${WQ}} = ${YZ}$. ` +
        `(The length $XQ = ${XQ}$ is extra information not needed to find $\\overline{YZ}$.)`
    };
  }
};

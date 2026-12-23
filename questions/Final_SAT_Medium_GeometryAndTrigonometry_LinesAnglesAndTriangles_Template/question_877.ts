import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 877
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angles: base angles, linear relationship y = 2x + 8]
 * - Difficulty factors: [Parallel lines, same-side interior angles, supplementary, simple algebra]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [y and base angle supplementary (sum to 180), y = 2x + 8]
 * - Question type: [Figure->Fill in the blank]
 * - Figure generation: [Parallel lines with transversal, angle labels]
 *
 * FIXED:
 * - Every angle measure is now inside $...$ math (the old bare
 *   `${base}^{\circ}$` left unbalanced $ and odd-$ TeX errors).
 * - Collapsed doubled backslashes (\\\\circ -> \\circ).
 * - Chose x in [25,55] so base = 180 - (2x+8) stays a sensible angle
 *   (62 to 122 degrees); no retry needed. Answer is the integer x.
 *
 * FIXED (round 2 — arcs leaked past the parallel lines; stray "A"/"^" marks):
 * - Both angle arcs were computed in the WRONG wedges (a screen-coordinate
 *   mirroring error): the top arc sat ABOVE line q and the bottom arc BELOW
 *   line r — the exterior angles — instead of inside the strip. Corrected:
 *   both arcs now span the same-side interior pair (right of s, between the
 *   lines), and both labels sit on those wedges' bisectors. As a bonus, the
 *   drawn pair is supplementary by construction for any transversal angle,
 *   so the figure's structure is exact even though individual measures are
 *   schematic (SAT "not to scale" convention).
 * - Removed the parallel-line chevrons: they rendered as stray "A"/"^"
 *   glyphs far from the intersections. The stem states q || r in words.
 * - The y-degree label is intentional and required: the stem defines
 *   y = 2x + 8, so the figure must mark WHICH angle is y (x is the unknown
 *   of the equation, not an angle, and correctly does not appear).
 */

export const generator_877 = {
  metadata: {
    id: "877",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1348): the relation was always y = 2x + 8 with y always on the top
    // angle, and the transversal was always drawn at 62 degrees, so the figure
    // often contradicted its labels (a 58 degree y drawn as 118 degrees). Now the
    // coefficient and constant vary, y sits on either angle of the pair, and the
    // transversal is drawn at the true angle so both wedges match their labels.
    // STEP 1: pick x, then y = a*x + b in a sensible range.
    let a = 2, b = 8, x = 25, y = 58;
    do {
      a = getRandomInt(2, 4);
      b = getRandomInt(-12, 20);
      x = getRandomInt(10, 60);
      y = a * x + b;
    } while (b === 0 || y < 50 || y > 130 || y === 90);
    const baseAngle = 180 - y;      // same-side interior partner of y
    const yOnTop = Math.random() < 0.5;
    const expr = `${a}x ${b < 0 ? "-" : "+"} ${Math.abs(b)}`;

    // STEP 2: figure — pixel coordinates, y down (SVG convention).
    // Parallel lines q (top, y=qY) and r (bottom, y=rY); transversal s makes
    // angle tAng with line r on the right (tAng > 90 means it leans left),
    // crossing q at iTop and r at iBot. The bottom wedge measures tAng and the
    // top wedge measures 180 - tAng, so tAng is set to make both labels true.
    const D2R = Math.PI / 180;
    const tAng = yOnTop ? baseAngle : y;
    const W = 460, H = 260;
    const qY = 88, rY = 176;
    const k = (rY - qY) / Math.sin(tAng * D2R);                 // distance along s between the lines
    const iTop = { x: 230 + (k * Math.cos(tAng * D2R)) / 2, y: qY };  // keeps s centered
    const iBot = { x: iTop.x - k * Math.cos(tAng * D2R), y: rY };
    // Extend s 60px past each intersection.
    const sTop = { x: iTop.x + 60 * Math.cos(tAng * D2R), y: iTop.y - 60 * Math.sin(tAng * D2R) };
    const sBot = { x: iBot.x - 60 * Math.cos(tAng * D2R), y: iBot.y + 60 * Math.sin(tAng * D2R) };

    // Arc of radius r around (cx, cy), from param angle a1 to a2 (degrees,
    // screen convention: 0 = right, 90 = down).
    const arc = (cx: number, cy: number, a1: number, a2: number, r: number, color = "currentColor") => {
      const span = (((a2 - a1) % 360) + 360) % 360;
      let d = "";
      for (let i = 0; i <= 16; i++) {
        const t = ((a1 + (span * i) / 16) * Math.PI) / 180;
        d += `${i === 0 ? "M" : "L"}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)} `;
      }
      return `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.6"/>`;
    };

    // SAME-SIDE INTERIOR wedges (right of s, between the lines) — the
    // supplementary pair the explanation uses:
    //   top:  from ray along q rightward (0°) to ray down-left along s (180° − tAng)
    //   bottom: from ray up-right along s (−tAng) to ray along r rightward (0°)
    const topA1 = 0, topA2 = 180 - tAng;        // sweeps through DOWN (below q) ✓
    const botA1 = -tAng, botA2 = 0;             // sweeps through UP-RIGHT (above r) ✓
    const rArc = 26;
    const bisTop = (topA1 + topA2) / 2;          // down-right of iTop, inside the strip
    const bisBot = (botA1 + botA2) / 2;          // up-right of iBot, inside the strip
    const yLbl = { x: iTop.x + 46 * Math.cos(bisTop * D2R), y: iTop.y + 46 * Math.sin(bisTop * D2R) };
    const bLbl = { x: iBot.x + 46 * Math.cos(bisBot * D2R), y: iBot.y + 46 * Math.sin(bisBot * D2R) };

    const angleLabel = (p: { x: number; y: number }, isY: boolean) =>
      `<text x="${p.x.toFixed(1)}" y="${(p.y + 4).toFixed(1)}" text-anchor="middle" font-size="13" ` +
      (isY ? `fill="#3b82f6" font-style="italic">y\u00B0</text>` : `fill="currentColor">${baseAngle}\u00B0</text>`);

    const svg =
      `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      // parallel lines q (top) and r (bottom)
      `<line x1="30" y1="${qY}" x2="${W - 30}" y2="${qY}" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="30" y1="${rY}" x2="${W - 30}" y2="${rY}" stroke="currentColor" stroke-width="2"/>` +
      // transversal s
      `<line x1="${sTop.x.toFixed(1)}" y1="${sTop.y.toFixed(1)}" x2="${sBot.x.toFixed(1)}" y2="${sBot.y.toFixed(1)}" stroke="#3b82f6" stroke-width="2"/>` +
      // arcs on the same-side interior pair (between the lines, right of s)
      // (the y angle, the stem's variable, is blue; its partner shows its measure)
      arc(iTop.x, iTop.y, topA1, topA2, rArc, yOnTop ? "#3b82f6" : "currentColor") +
      arc(iBot.x, iBot.y, botA1, botA2, rArc, yOnTop ? "currentColor" : "#3b82f6") +
      // angle labels on their wedges' bisectors
      angleLabel(yLbl, yOnTop) +
      angleLabel(bLbl, !yOnTop) +
      // line labels
      `<text x="${W - 22}" y="${qY - 8}" font-size="14" font-style="italic" fill="currentColor">q</text>` +
      `<text x="${W - 22}" y="${rY - 8}" font-size="14" font-style="italic" fill="currentColor">r</text>` +
      `<text x="${(sBot.x - 14).toFixed(1)}" y="${(sBot.y + 14).toFixed(1)}" font-size="14" font-style="italic" fill="#3b82f6">s</text>` +
      // intersection dots
      `<circle cx="${iTop.x.toFixed(1)}" cy="${iTop.y}" r="2.5" fill="currentColor"/>` +
      `<circle cx="${iBot.x.toFixed(1)}" cy="${iBot.y}" r="2.5" fill="currentColor"/>` +
      `</svg></div>`;

    // STEP 3: return question data (fill-in; answer is the integer x).
    return {
      questionText: `In the figure, line $q$ is parallel to line $r$, and both lines are intersected by line $s$. If $y = ${expr}$, what is the value of $x$?`,
      figureCode: svg,
      options: [],
      correctAnswer: x.toString(),
      // Fixed (Q1348): the angle measure was plain text (64°) instead of math,
      // and the substitution step wrapped 2x + 8 in needless parentheses.
      explanation: `The correct answer is ${x}. The angles measuring $y^{\\circ}$ and $${baseAngle}^{\\circ}$ are same-side interior angles formed by the parallel lines $q$ and $r$ and the transversal $s$, so they are supplementary: $y + ${baseAngle} = 180$, which gives $y = ${y}$. Substituting $${expr}$ for $y$ gives $${expr} = ${y}$, so $${a}x = ${a * x}$ and $x = ${x}$.`
    };
  }
};
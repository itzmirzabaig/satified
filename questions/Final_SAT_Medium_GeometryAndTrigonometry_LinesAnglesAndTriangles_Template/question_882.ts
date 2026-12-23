import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 882
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angles: 25-45 degrees for acute angles in right triangles]
 * - Difficulty factors: [Similar right triangles, complementary angles, trigonometric ratios]
 * - Distractor patterns: [A: swapped ratio, C: wrong angle pair, D: wrong angle pair]
 * - Constraints: [Triangles are similar via AA, angles sum to 90]
 * - Question type: [Figure->Multiple Choice Text]
 * - Figure generation: [Two right triangles with labeled acute angles]
 *
 * REBUILD NOTES:
 * - Right triangle ABC has the right angle at C, so AB is the hypotenuse.
 *   angle A = a (25..40), angle B = 90 - a.
 *   BC is opposite angle A, so BC/AB = sin(A).
 * - Right triangle DEF has the right angle at F. It is given that angle D = 90 - a,
 *   hence angle E = a. So angle E corresponds to angle A (A <-> E, B <-> D, C <-> F).
 *   sin of the angle equal to A is sin(E) = DF/DE (DF is opposite E, DE the hyp).
 *   Therefore BC/AB = DF/DE  (correct answer).
 * - (Review) The asked ratio is now any ratio of two sides of ABC; the answer
 *   uses the correspondence BC <-> DF, AC <-> EF, AB <-> DE, and duplicate
 *   wrong choices are skipped (see STEP 3).
 * - Legacy nested-IIFE figure (with broken ${angleA^°} leftovers) rebuilt as a
 *   plain SVG template literal; the drawn angle values match angleA / angleD.
 *
 * FIXED (round 2 — measures still read as sitting on the lines):
 * - Round 1 moved the values onto their wedges' bisectors — geometrically
 *   correct, but inside a wedge as narrow as 25 degrees an 18px label clears
 *   the sides by only 3-6px, which still looks like touching. The two
 *   measures now sit just ABOVE their top vertices (A and D), outside the
 *   triangles in open space, directly over the arc'd angles they name —
 *   12px or more from every drawn element in every draw. The arcs (round 1)
 *   are retained: they anchor which wedge each value belongs to. Vertex
 *   letters nudged clear of the values. Question logic, options, stem, and
 *   explanation unchanged.
 */

export const generator_882 = {
  metadata: {
    id: "882",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Angles. A = a in [25,40]; complementary partner B = 90 - a.
    // FIXED (review): the range used to reach 45. At 45 both triangles are
    // isosceles right triangles, so DF = EF and the wrong choice EF/DE was
    // also correct. Stopping at 40 keeps angle A clearly different from D.
    const angleA = getRandomInt(25, 40);
    const angleB = 90 - angleA;   // angle B in triangle ABC
    const angleD = angleB;        // given: angle D corresponds to angle B
    const angleE = 90 - angleD;   // = angleA; corresponds to angle A

    // STEP 2: Figure — two right triangles built FROM the live angles (pixel
    // coords, y down). Right angles at C and F (bottom-left); A and D are the
    // top-left vertices, B and E bottom-right. Vertical legs are LEG; each
    // horizontal leg is LEG*tan(marked angle), so every drawn wedge equals
    // its label and the two triangles are genuinely similar (A <-> E).
    const D2R = Math.PI / 180;
    const LEG = 95;
    const Cx = 55, Cy = 155, Fy = 155;
    const Bx = Math.round(Cx + LEG * Math.tan(angleA * D2R));
    const Ay = Cy - LEG;
    const Fx = Bx + 55;
    const Ex = Math.round(Fx + LEG * Math.tan(angleD * D2R));
    const Dy = Fy - LEG;

    const r1 = (v: number) => Math.round(v * 10) / 10;

    const rightMark = (x: number, y: number, dx: number, dy: number) =>
      `<path d="M ${x + dx} ${y} L ${x + dx} ${y + dy} L ${x} ${y + dy}" fill="none" stroke="currentColor" stroke-width="1.2"/>`;

    // Arc around (vx, vy) from screen angle a1 to a2 (a2 > a1). Each marked
    // wedge spans [90 - markedAngle, 90]: from the hypotenuse ray to the
    // vertical leg, inside the triangle.
    const arc = (vx: number, vy: number, a1: number, a2: number, rPx: number): string => {
      let d = "";
      for (let i = 0; i <= 12; i++) {
        const t = (a1 + ((a2 - a1) * i) / 12) * D2R;
        d += `${i === 0 ? "M" : "L"}${r1(vx + rPx * Math.cos(t))} ${r1(vy + rPx * Math.sin(t))} `;
      }
      return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4"/>`;
    };

    const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 450 210" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      // Triangle ABC (right angle at C)
      `<polygon points="${Cx},${Cy} ${Bx},${Cy} ${Cx},${Ay}" fill="none" stroke="currentColor" stroke-width="1.6"/>` +
      rightMark(Cx, Cy, 14, -14) +
      arc(Cx, Ay, 90 - angleA, 90, 22) +
      `<text x="${Cx - 14}" y="${Ay + 6}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${Cx - 8}" y="${Cy + 15}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">C</text>` +
      `<text x="${Bx + 8}" y="${Cy + 15}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${Cx}" y="${Ay - 12}" text-anchor="middle" font-size="12" fill="currentColor">${angleA}&#176;</text>` +
      // Triangle DEF (right angle at F)
      `<polygon points="${Fx},${Fy} ${Ex},${Fy} ${Fx},${Dy}" fill="none" stroke="currentColor" stroke-width="1.6"/>` +
      rightMark(Fx, Fy, 14, -14) +
      arc(Fx, Dy, 90 - angleD, 90, 26) +
      `<text x="${Fx - 14}" y="${Dy + 6}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">D</text>` +
      `<text x="${Fx - 8}" y="${Fy + 15}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">F</text>` +
      `<text x="${Ex + 8}" y="${Fy + 15}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">E</text>` +
      `<text x="${Fx}" y="${Dy - 12}" text-anchor="middle" font-size="12" fill="currentColor">${angleD}&#176;</text>` +
      `</svg></div>`;

    // STEP 3: Options.
    // FIXED (review): the stem always asked for BC/AB, so the answer was always
    // DF/DE and the four choices never changed; the stem said "shown above";
    // and the reasons named trig functions without showing which ratio of
    // triangle ABC each wrong choice actually equals. Now the asked ratio is
    // any of the six ratios of two sides of ABC, and the wrong choices are the
    // real slips (flipping the ratio, matching the vertices by letter order
    // instead of by equal angles, using the wrong third side), each reason
    // naming the ratio of ABC that the choice equals.
    type Side = "BC" | "AC" | "AB";
    const sides: Side[] = ["BC", "AC", "AB"];
    // Correct correspondence (A <-> E, B <-> D, C <-> F).
    const f: Record<Side, string> = { BC: "DF", AC: "EF", AB: "DE" };
    // Letter order slip (A <-> D, B <-> E, C <-> F).
    const g: Record<Side, string> = { BC: "EF", AC: "DF", AB: "DE" };
    const fInv: Record<string, Side> = { DF: "BC", EF: "AC", DE: "AB" };
    const role: Record<string, string> = { DF: "leg $DF$", EF: "leg $EF$", DE: "hypotenuse $DE$" };
    const fr = (n: string, d: string) => `\\frac{${n}}{${d}}`;

    const picked = shuffle([...sides]);
    const pS = picked[0], qS = picked[1], rS = picked[2];
    const asked = fr(pS, qS);
    const correctText = fr(f[pS], f[qS]);
    const equalsABC = (n: string, d: string) => `$${fr(fInv[n], fInv[d])}$`;

    const candidates: { n: string; d: string; reason: string }[] = [
      {
        n: f[qS], d: f[pS],
        reason: `$${fr(f[qS], f[pS])}$ is the reciprocal of the correct ratio, so it is equal to ${equalsABC(f[qS], f[pS])}, not $${asked}$`
      },
      {
        n: g[pS], d: g[qS],
        reason: `$${fr(g[pS], g[qS])}$ comes from matching the vertices in letter order ($A$ with $D$ and $B$ with $E$), but angle $A$ corresponds to angle $E$ because both measure $${angleA}^{\\circ}$, so this ratio is equal to ${equalsABC(g[pS], g[qS])}, not $${asked}$`
      },
      {
        n: f[pS], d: f[rS],
        reason: `$${fr(f[pS], f[rS])}$ uses ${role[f[rS]]} in place of ${role[f[qS]]}, so it is equal to ${equalsABC(f[pS], f[rS])}, not $${asked}$`
      },
      {
        n: f[rS], d: f[qS],
        reason: `$${fr(f[rS], f[qS])}$ uses ${role[f[rS]]} in place of ${role[f[pS]]}, so it is equal to ${equalsABC(f[rS], f[qS])}, not $${asked}$`
      }
    ];
    // Keep the first three slips that differ from the answer and each other
    // (for a ratio of two legs the letter order slip equals the reciprocal).
    const seen = new Set<string>([correctText]);
    const wrong: { text: string; isCorrect: boolean; reason: string }[] = [];
    for (const c of candidates) {
      const t = fr(c.n, c.d);
      if (seen.has(t) || wrong.length === 3) continue;
      seen.add(t);
      wrong.push({ text: `$${t}$`, isCorrect: false, reason: c.reason });
    }

    const optionsData = [{ text: `$${correctText}$`, isCorrect: true, reason: '' }, ...wrong];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The figure shows right triangles $ABC$ and $DEF$, with right angles at $C$ and $F$. Which of the following is equal to the ratio $${asked}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${correctText}$`,
      explanation: `Choice ${correctOption.letter} is correct. The two acute angles of a right triangle add up to $90^{\\circ}$. In triangle $DEF$, angle $D$ measures $${angleD}^{\\circ}$, so angle $E$ measures $90^{\\circ}-${angleD}^{\\circ}=${angleE}^{\\circ}$, the same as angle $A$. Angles $C$ and $F$ are both right angles, so triangles $ABC$ and $DEF$ are similar, with angle $A$ corresponding to angle $E$, angle $B$ to angle $D$, and angle $C$ to angle $F$. So side $BC$, opposite angle $A$, corresponds to side $DF$, opposite angle $E$; side $AC$, opposite angle $B$, corresponds to side $EF$, opposite angle $D$; and hypotenuse $AB$ corresponds to hypotenuse $DE$. Ratios of corresponding sides of similar triangles are equal, so $${asked}=${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

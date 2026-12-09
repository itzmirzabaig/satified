import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1352
 *
 * Right triangle ABC with the right angle at C and a given angle B (30 or 60
 * degrees). Asks for tan A.
 *
 * MATH: A = 90 - B. The leg opposite A is BC and the leg adjacent to A is AC.
 *   B = 30: AC = H/2, BC = (H/2)sqrt(3), so tan A = sqrt(3).
 *   B = 60: AC = (H/2)sqrt(3), BC = H/2, so tan A = sqrt(3)/3.
 *
 * FIXES (review of site question 879):
 * - The answer was always sqrt(3) (B was always 30 degrees). Angle B is now 30
 *   or 60 degrees, so the answer is sqrt(3) or sqrt(3)/3.
 * - The figure is built from the true angle (legs in the real ratio) and
 *   labels only the given angle B, the hypotenuse and the shorter leg; the old
 *   figure also printed angle A's measure, which handed over the first step.
 * - Explanation used hyphenated "30-60-90"; reasons did not start with the
 *   value. Each reason now names its value and the slip (tangent of B instead
 *   of A, sine of A, cosine of A). The four choices are always the distinct
 *   values sqrt(3), sqrt(3)/3, sqrt(3)/2, 1/2.
 */

export const generator_1352 = {
  metadata: {
    id: "1352",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const half = getRandomInt(2, 9);        // shorter leg = H/2
    const hypotenuse = half * 2;            // 4, 6, ..., 18
    const angB = Math.random() < 0.5 ? 30 : 60;
    const angA = 90 - angB;

    // Exact side values: AC is opposite B, BC is opposite A.
    const longLeg = `${half}\\sqrt{3}`;
    const AC = angB === 30 ? `${half}` : longLeg;
    const BC = angB === 30 ? longLeg : `${half}`;

    // ── Figure: right angle at C (bottom left), A above C, B right of C ──────
    const shortPx = 110;
    const longPx = Math.round(shortPx * Math.sqrt(3));
    const acPx = angB === 30 ? shortPx : longPx;   // vertical leg
    const bcPx = angB === 30 ? longPx : shortPx;   // horizontal leg
    const cx = 60, top = 35;
    const W = cx + bcPx + 60, H = top + acPx + 45;
    const Cpt = { x: cx, y: top + acPx };
    const Apt = { x: cx, y: top };
    const Bpt = { x: cx + bcPx, y: top + acPx };

    // Screen directions (positive sin points down). At B the interior wedge
    // runs from 180 deg (toward C) to 180 + B deg (toward A).
    const D2R = Math.PI / 180;
    const at = (V: { x: number; y: number }, ang: number, d: number) => ({
      x: V.x + d * Math.cos(ang * D2R),
      y: V.y + d * Math.sin(ang * D2R)
    });
    const rArcB = 30;
    const arcB1 = at(Bpt, 180, rArcB);
    const arcB2 = at(Bpt, 180 + angB, rArcB);
    const labB = at(Bpt, 180 + angB / 2, rArcB + 18);

    // Hypotenuse label: midpoint of AB pushed outward (up and right).
    const len = Math.hypot(bcPx, acPx);
    const nx = acPx / len, ny = -bcPx / len;
    const hypLab = { x: (Apt.x + Bpt.x) / 2 + 16 * nx, y: (Apt.y + Bpt.y) / 2 + 16 * ny };

    // Shorter leg label: AC (left side) when B = 30, BC (bottom) when B = 60.
    const shortLegLabel = angB === 30
      ? `<text x="${Apt.x - 10}" y="${(Apt.y + Cpt.y) / 2 + 5}" font-size="13" text-anchor="end" fill="currentColor">${half}</text>`
      : `<text x="${(Cpt.x + Bpt.x) / 2}" y="${Cpt.y + 20}" font-size="13" text-anchor="middle" fill="currentColor">${half}</text>`;

    const figureCode = `
      <div style="width:100%;max-width:460px;margin:0 auto;">
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;max-height:300px;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
          <polygon points="${Apt.x},${Apt.y} ${Bpt.x},${Bpt.y} ${Cpt.x},${Cpt.y}"
            fill="none" stroke="currentColor" stroke-width="2"/>
          <polyline points="${Cpt.x + 14},${Cpt.y} ${Cpt.x + 14},${Cpt.y - 14} ${Cpt.x},${Cpt.y - 14}"
            fill="none" stroke="currentColor" stroke-width="1.5"/>
          <path d="M ${arcB1.x.toFixed(1)},${arcB1.y.toFixed(1)} A ${rArcB} ${rArcB} 0 0 1 ${arcB2.x.toFixed(1)},${arcB2.y.toFixed(1)}"
            fill="none" stroke="currentColor" stroke-width="1.4"/>
          <text x="${Apt.x - 6}" y="${Apt.y - 8}" font-size="15" font-weight="bold" text-anchor="middle" fill="currentColor">A</text>
          <text x="${Bpt.x + 8}" y="${Bpt.y + 6}" font-size="15" font-weight="bold" fill="currentColor">B</text>
          <text x="${Cpt.x - 16}" y="${Cpt.y + 16}" font-size="15" font-weight="bold" fill="currentColor">C</text>
          <text x="${labB.x.toFixed(1)}" y="${(labB.y + 4).toFixed(1)}" font-size="12" text-anchor="middle" fill="currentColor">${angB}&#176;</text>
          <text x="${hypLab.x.toFixed(1)}" y="${(hypLab.y + 5).toFixed(1)}" font-size="13" font-weight="bold" text-anchor="middle" fill="currentColor">${hypotenuse}</text>
          ${shortLegLabel}
        </svg>
      </div>`;

    // Values for angle A and angle B.
    const tanOf = (a: number) => (a === 60 ? `\\sqrt{3}` : `\\frac{\\sqrt{3}}{3}`);
    const sinOf = (a: number) => (a === 60 ? `\\frac{\\sqrt{3}}{2}` : `\\frac{1}{2}`);
    const cosOf = (a: number) => (a === 60 ? `\\frac{1}{2}` : `\\frac{\\sqrt{3}}{2}`);

    const tanA = tanOf(angA), tanB = tanOf(angB), sinA = sinOf(angA), cosA = cosOf(angA);
    const optionsData = [
      { text: tanA, isCorrect: true, reason: '' },
      { text: tanB, isCorrect: false, reason: `$${tanB}$ is $\\tan B = \\tan ${angB}^{\\circ}$, the tangent of angle $B$ instead of angle $A$` },
      { text: sinA, isCorrect: false, reason: `$${sinA}$ is $\\sin A = \\frac{BC}{AB}$, which uses the hypotenuse instead of the adjacent leg` },
      { text: cosA, isCorrect: false, reason: `$${cosA}$ is $\\cos A = \\frac{AC}{AB}$, the adjacent leg over the hypotenuse` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const sideStep = angB === 30
      ? `The leg opposite the $30^{\\circ}$ angle is half the hypotenuse, so $AC = \\frac{${hypotenuse}}{2} = ${half}$, and the leg opposite the $60^{\\circ}$ angle is $\\sqrt{3}$ times that, so $BC = ${longLeg}$.`
      : `The leg opposite the $30^{\\circ}$ angle is half the hypotenuse, so $BC = \\frac{${hypotenuse}}{2} = ${half}$, and the leg opposite the $60^{\\circ}$ angle is $\\sqrt{3}$ times that, so $AC = ${longLeg}$.`;
    const tanStep = angB === 30
      ? `$\\tan A = \\frac{BC}{AC} = \\frac{${BC}}{${AC}} = \\sqrt{3}$`
      : `$\\tan A = \\frac{BC}{AC} = \\frac{${BC}}{${AC}} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}$`;

    const explanation = `Choice ${correctOption.letter} is correct. The angles of a triangle add to $180^{\\circ}$, so angle $A = 180^{\\circ} - 90^{\\circ} - ${angB}^{\\circ} = ${angA}^{\\circ}$. The triangle has angles of $30^{\\circ}$, $60^{\\circ}$ and $90^{\\circ}$, and its hypotenuse is $AB = ${hypotenuse}$. ${sideStep} For angle $A$, side $BC$ is the opposite leg and side $AC$ is the adjacent leg, so ${tanStep}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `Right triangle $ABC$ is shown, with the right angle at $C$ and angle $B = ${angB}^{\\circ}$. What is the value of $\\tan A$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: tanA,
      explanation
    };
  }
};

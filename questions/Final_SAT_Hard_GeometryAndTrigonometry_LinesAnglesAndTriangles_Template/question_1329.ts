import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1329
 *
 * AC = CD, ∠ACD = a°, ∠EBC = e° (a, e randomized) → find x.
 * Figure: A, D, E collinear; C, D, B collinear; sides A–C and E–B.
 *
 * DESIGN RULE: the SVG must never contain numeric angle values — they
 * regenerate on every call. Numbers are interpolated into questionText /
 * explanation / options only. The figure shows: tick marks (AC = CD, true in
 * every generation), unlabeled arcs on the two given angles (C and B), and
 * x° at E (the unknown, in the accent blue).
 *
 * Math: △ACD isosceles ⇒ ∠CDA = (180−a)/2; ∠BDE = ∠CDA (vertical angles);
 * △BDE ⇒ x = 180 − (180−a)/2 − e.
 */

type Pt = { x: number; y: number };

export const generator_1329 = {
  metadata: {
    id: "1329",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"  // before: left as the template placeholder "Medium"; this file is in the Hard bank
  },

  generate: (): QuestionData => {
    // STEP 1 — randomized givens (fresh values on every generation).
    // Review fix: wrong choices had no reasons and were only deduplicated by a Set, which
    // could leave fewer than four choices (x = 90 makes 180 - x equal x). Now the givens are
    // redrawn until the correct answer and three slips are four distinct positive values.
    let beta = 38, acd = 104, ebc = 59, xAns = 83;
    let wrong: { value: number; reason: string }[] = [];
    for (let t = 0; t < 300; t++) {
      beta = getRandomInt(34, 42);   // base angle of isosceles triangle ACD
      acd = 180 - 2 * beta;          // GIVEN angle ACD (even, 96 to 112; classic 104 occurs)
      ebc = getRandomInt(55, 63);    // GIVEN angle EBC (classic 59 occurs)
      xAns = 180 - beta - ebc;       // ANSWER (75 to 91, always an integer)
      const pool = [
        { value: 180 - xAns, reason: `${180 - xAns} is $180 - ${xAns}$, the supplement of $x$, which is the exterior angle at $E$ rather than angle $DEB$` },
        { value: acd - ebc, reason: `${acd - ebc} results from using $180 - ${acd} = ${180 - acd}$ as the measure of angle $BDE$, which is the sum of both base angles of triangle $ACD$ instead of one of them` },
        { value: 180 - acd - ebc, reason: `${180 - acd - ebc} results from using ${acd}, the measure of angle $ACD$, as the measure of angle $BDE$, but angle $BDE$ is vertical to angle $CDA$, not to angle $ACD$` },
        { value: beta, reason: `${beta} is the measure of angle $BDE$, which is equal to each base angle of triangle $ACD$, not the value of $x$` }
      ];
      const pick = shuffle(pool).slice(0, 3);
      const vals = new Set([xAns, ...pick.map(p => p.value)]);
      if (vals.size === 4 && pick.every(p => p.value > 0)) { wrong = pick; break; }
    }
    if (wrong.length !== 3) {
      beta = 38; acd = 104; ebc = 59; xAns = 83;
      wrong = [
        { value: 97, reason: `97 is $180 - 83$, the supplement of $x$, which is the exterior angle at $E$ rather than angle $DEB$` },
        { value: 45, reason: `45 results from using $180 - 104 = 76$ as the measure of angle $BDE$, which is the sum of both base angles of triangle $ACD$ instead of one of them` },
        { value: 38, reason: `38 is the measure of angle $BDE$, which is equal to each base angle of triangle $ACD$, not the value of $x$` }
      ];
    }

    // STEP 2 — geometry computed from the generated angles (y up, D at origin).
    const rad = (d: number) => (d * Math.PI) / 180;
    const L = 1.5;                        // AC = CD
    const DB = 1.7;
    const DE = (DB * Math.sin(rad(ebc))) / Math.sin(rad(xAns));
    const D: Pt = { x: 0, y: 0 };
    const C: Pt = { x: L * Math.cos(rad(180 - beta)), y: L * Math.sin(rad(180 - beta)) };
    const A: Pt = { x: -2 * L * Math.cos(rad(beta)), y: 0 };                      // A, D, E collinear
    const B: Pt = { x: DB * Math.cos(rad(-beta)), y: DB * Math.sin(rad(-beta)) }; // C, D, B collinear
    const E: Pt = { x: DE, y: 0 };

    // STEP 3 — uniform-scale mapper (angles must render true for every variant).
    const round2 = (v: number) => Math.round(v * 100) / 100;
    const W = 440, H = 250, PAD = 30;
    const xmin = A.x - 0.15, xmax = E.x + 0.15;
    const ymin = B.y - 0.15, ymax = C.y + 0.15;
    const sc = Math.min((W - 2 * PAD) / (xmax - xmin), (H - 2 * PAD) / (ymax - ymin));
    const ox = (W - (xmax - xmin) * sc) / 2;
    const oy = (H - (ymax - ymin) * sc) / 2;
    const mx = (x: number) => round2(ox + (x - xmin) * sc);
    const my = (y: number) => round2(oy + (ymax - y) * sc);

    // STEP 4 — figure pieces (house style, NO numeric labels).
    const line = (P: Pt, Q: Pt, color = "currentColor") =>
      `<line x1="${mx(P.x)}" y1="${my(P.y)}" x2="${mx(Q.x)}" y2="${my(Q.y)}" stroke="${color}" stroke-width="2"/>`;

    const tick = (P: Pt, Q: Pt) => {      // equal-length mark (AC = CD holds in every generation)
      const M: Pt = { x: (P.x + Q.x) / 2, y: (P.y + Q.y) / 2 };
      const dx = Q.x - P.x, dy = Q.y - P.y, Ln = Math.hypot(dx, dy) || 1, h = 0.09;
      const a: Pt = { x: M.x - (dy / Ln) * h, y: M.y + (dx / Ln) * h };
      const b: Pt = { x: M.x + (dy / Ln) * h, y: M.y - (dx / Ln) * h };
      return `<line x1="${mx(a.x)}" y1="${my(a.y)}" x2="${mx(b.x)}" y2="${my(b.y)}" stroke="currentColor" stroke-width="2"/>`;
    };

    // Arc on the interior angle at V between rays V→P and V→Q. Text only for x° —
    // never a number, since the values regenerate.
    const angleMark = (V: Pt, P: Pt, Q: Pt, r: number, text?: string, rText = 0, color = "currentColor") => {
      const a1 = Math.atan2(P.y - V.y, P.x - V.x);
      const a2 = Math.atan2(Q.y - V.y, Q.x - V.x);
      let diff = a2 - a1;
      while (diff <= -Math.PI) diff += 2 * Math.PI;
      while (diff > Math.PI) diff -= 2 * Math.PI;
      let d = "";
      for (let i = 0; i <= 14; i++) {
        const t = a1 + (diff * i) / 14;
        d += `${i === 0 ? "M " : "L "}${mx(V.x + r * Math.cos(t))} ${my(V.y + r * Math.sin(t))} `;
      }
      let out = `<path d="${d}" fill="none" stroke="${color}" stroke-width="1.4"/>`;
      if (text) {
        const mid = a1 + diff / 2;
        out += `<text x="${mx(V.x + rText * Math.cos(mid))}" y="${my(V.y + rText * Math.sin(mid))}" text-anchor="middle" font-size="13" fill="${color}">${text}</text>`;
      }
      return out;
    };

    const dot = (P: Pt) => `<circle cx="${mx(P.x)}" cy="${my(P.y)}" r="2.5" fill="currentColor"/>`;
    const vlabel = (P: Pt, text: string, dx: number, dy: number) =>
      `<text x="${mx(P.x) + dx}" y="${my(P.y) + dy}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">${text}</text>`;

    const figureCode = `<div style="width:100%;max-width:440px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      line(A, E) + line(C, B) +            // the two straight lines through D
      line(A, C) + line(E, B) +            // the two sides
      tick(A, C) + tick(C, D) +            // GIVEN: AC = CD
      dot(A) + dot(C) + dot(D) + dot(E) + dot(B) +
      vlabel(A, "A", -16, 18) +
      vlabel(C, "C", 0, -10) +
      vlabel(D, "D", -14, 18) +
      vlabel(E, "E", 14, 5) +
      vlabel(B, "B", 14, 5) +
      angleMark(C, A, D, 0.40) +                             // given ∠ACD — arc only, value lives in the stem
      angleMark(B, E, C, 0.38) +                             // given ∠EBC — arc only, value lives in the stem
      angleMark(E, D, B, 0.38, "x\u00B0", 0.60, "#3b82f6") + // asked: x° at E
      `</svg></div>`;

    // STEP 5 — options, distractors computed from THIS generation's values (each with its slip).
    const optionsData = [
      { text: String(xAns), isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: String(w.value), isCorrect: false, reason: w.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      // Before: "In the figure above"; the figure is now referred to as "the figure shown".
      questionText: `In the figure shown, $AC = CD$, $m\\angle EBC = ${ebc}^\\circ$, and $m\\angle ACD = ${acd}^\\circ$. What is the value of $x$?`,
      figureCode: figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation:
        `Choice ${correctOption.letter} is correct. Since $AC = CD$, triangle $ACD$ is isosceles with vertex angle $ACD$, so its base angles $CDA$ and $CAD$ each measure $\\frac{180 - ${acd}}{2} = ${beta}$ degrees. ` +
        `Points $A$, $D$, and $E$ lie on one line and points $C$, $D$, and $B$ lie on another, so angle $BDE$ is vertical to angle $CDA$ and also measures ${beta} degrees. ` +
        `Since $D$ lies on $\\overline{BC}$, angle $DBE$ is the same angle as angle $EBC$, which measures ${ebc} degrees. ` +
        `The angles of triangle $BDE$ add up to $180^\\circ$, so $x = 180 - ${ebc} - ${beta} = ${xAns}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 874
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scale factor: 2-5, angle: 45-65 degrees]
 * - Difficulty factors: [Similar triangles, corresponding angles equal]
 * - Distractor patterns: [A: multiplied angle by scale, B: added values, D: used scale as angle]
 * - Constraints: [Corresponding angles in similar triangles are congruent]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Nested similar triangles sharing vertex C]
 */

export const generator_874 = {
  metadata: {
    id: "874",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1345): the wrong choices were unevaluated expressions such as $(3 \cdot 58)^{\circ}$
  // and $(3 + 58)^{\circ}$ (adding the scale factor to an angle is not a real slip), their reasons
  // named no values, every draw asked for angle CAE from angle CBD, and the figure was a fixed
  // isosceles shape whose angle at B did not match the labeled measure. Now two angles of triangle
  // CBD are given, it asks for angle CAE, angle CEA, or angle ACE, each wrong choice is a real
  // slip with a computed value and a reason naming it, and the figure is drawn to scale (true
  // angles, and BD exactly 1/k of AE) in currentColor.
  generate: (): QuestionData => {
    // STEP 1: Angles of triangle CBD (and so of triangle CAE) and the side ratio.
    let angleB = 0, angleD = 0, angleC = 0, k = 2, asked = 0, answer = 0;
    let wrongs: { value: number; reason: string }[] = [];
    const deg = (n: number) => `${n}^{\\circ}`;
    const rad = (d: number) => d * Math.PI / 180;
    // Figure size: base length L fits a 360 by 240 box; BD is L / k in figure units.
    const baseLength = (b: number, d: number) =>
      Math.min(360, 240 / (Math.sin(rad(b)) * Math.sin(rad(d)) / Math.sin(rad(b + d))));
    do {
      angleB = getRandomInt(40, 70);   // m angle CBD = m angle CAE
      angleD = getRandomInt(40, 75);   // m angle CDB = m angle CEA
      angleC = 180 - angleB - angleD;  // shared angle at C
      k = getRandomInt(2, 3);
      asked = getRandomInt(0, 2);      // 0: CAE, 1: CEA, 2: ACE
      if (asked === 0) {
        answer = angleB;
        wrongs = [
          { value: k * angleB, reason: `$${deg(k * angleB)}$ is $${k} \\cdot ${deg(angleB)}$, which multiplies the angle by the side ratio $${k}$, but similarity multiplies side lengths, not angle measures` },
          { value: angleD, reason: `$${deg(angleD)}$ is the measure of angle $CDB$, which corresponds to angle $CEA$, not angle $CAE$` },
          { value: 180 - angleB, reason: `$${deg(180 - angleB)}$ is $180^{\\circ} - ${deg(angleB)}$, the measure of angle $ABD$, which is supplementary to angle $CBD$ rather than equal to its corresponding angle` }
        ];
      } else if (asked === 1) {
        answer = angleD;
        wrongs = [
          { value: k * angleD, reason: `$${deg(k * angleD)}$ is $${k} \\cdot ${deg(angleD)}$, which multiplies the angle by the side ratio $${k}$, but similarity multiplies side lengths, not angle measures` },
          { value: angleB, reason: `$${deg(angleB)}$ is the measure of angle $CBD$, which corresponds to angle $CAE$, not angle $CEA$` },
          { value: 180 - angleD, reason: `$${deg(180 - angleD)}$ is $180^{\\circ} - ${deg(angleD)}$, the measure of angle $EDB$, which is supplementary to angle $CDB$ rather than equal to its corresponding angle` }
        ];
      } else {
        answer = angleC;
        wrongs = [
          { value: angleB + angleD, reason: `$${deg(angleB + angleD)}$ is $${deg(angleB)} + ${deg(angleD)}$, the sum of the two given angles, which must be subtracted from $180^{\\circ}$` },
          { value: 180 - angleB, reason: `$${deg(180 - angleB)}$ is $180^{\\circ} - ${deg(angleB)}$, which subtracts only the measure of angle $CBD$ and leaves out angle $CDB$` },
          { value: 180 - angleD, reason: `$${deg(180 - angleD)}$ is $180^{\\circ} - ${deg(angleD)}$, which subtracts only the measure of angle $CDB$ and leaves out angle $CBD$` }
        ];
      }
      // Redraw until the shared angle is reasonable, the triangle is visibly not isosceles,
      // a scaled wrong angle still looks like a triangle angle, and all choices differ.
    } while (
      angleC < 40 || angleC > 95 || Math.abs(angleB - angleD) < 6 ||
      wrongs.some(w => w.value >= 180) ||
      baseLength(angleB, angleD) / k < 110 || // keep BD long enough for both angle labels

      new Set([answer, ...wrongs.map(w => w.value)]).size !== 4
    );

    // STEP 2: Figure drawn to scale. A and E lie on a horizontal base, the angle at A equals
    // angleB and the angle at E equals angleD; B and D divide CA and CE at 1/k of the way from C,
    // so BD is parallel to AE and AE = k(BD).
    const L = baseLength(angleB, angleD);
    const baseY = 280;
    const A = { x: 225 - L / 2, y: baseY };
    const E = { x: 225 + L / 2, y: baseY };
    const AC = L * Math.sin(rad(angleD)) / Math.sin(rad(angleB + angleD));
    const C = { x: A.x + AC * Math.cos(rad(angleB)), y: baseY - AC * Math.sin(rad(angleB)) };
    const t = 1 / k;
    const B = { x: C.x + t * (A.x - C.x), y: C.y + t * (A.y - C.y) };
    const D = { x: C.x + t * (E.x - C.x), y: C.y + t * (E.y - C.y) };
    const f = (n: number) => n.toFixed(1);
    // Arc at vertex V (on BD) between the ray toward the apex side point P and the ray toward
    // the other end Q of BD. The label sits just above BD, far enough along it to clear the
    // slanted side, whose slope depends on the angle.
    const angleMark = (V: { x: number; y: number }, P: { x: number; y: number }, Q: { x: number; y: number }, angle: number) => {
      const r = 16;
      const a1 = Math.atan2(P.y - V.y, P.x - V.x);
      const a2 = Math.atan2(Q.y - V.y, Q.x - V.x);
      const p1 = { x: V.x + r * Math.cos(a1), y: V.y + r * Math.sin(a1) };
      const p2 = { x: V.x + r * Math.cos(a2), y: V.y + r * Math.sin(a2) };
      const sweep = Math.cos(a1) * Math.sin(a2) - Math.sin(a1) * Math.cos(a2) > 0 ? 1 : 0;
      const dir = Q.x > V.x ? 1 : -1;
      const off = Math.max(22, 17 / Math.tan(rad(angle)) + 4);
      return `<path d="M ${f(p1.x)} ${f(p1.y)} A ${r} ${r} 0 0 ${sweep} ${f(p2.x)} ${f(p2.y)}" fill="none" stroke="currentColor" stroke-width="1.5"/>
  <text x="${f(V.x + dir * off)}" y="${f(V.y - 4)}" text-anchor="${dir > 0 ? 'start' : 'end'}" font-size="13" fill="currentColor">${angle}&#176;</text>`;
    };
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 450 310" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
  <polygon points="${f(C.x)},${f(C.y)} ${f(A.x)},${f(A.y)} ${f(E.x)},${f(E.y)}" fill="none" stroke="currentColor" stroke-width="2"/>
  <line x1="${f(B.x)}" y1="${f(B.y)}" x2="${f(D.x)}" y2="${f(D.y)}" stroke="currentColor" stroke-width="2"/>
  <circle cx="${f(B.x)}" cy="${f(B.y)}" r="3" fill="currentColor"/>
  <circle cx="${f(D.x)}" cy="${f(D.y)}" r="3" fill="currentColor"/>
  ${angleMark(B, C, D, angleB)}
  ${angleMark(D, C, B, angleD)}
  <text x="${f(C.x)}" y="${f(C.y - 9)}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">C</text>
  <text x="${f(A.x - 12)}" y="${f(A.y + 6)}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">A</text>
  <text x="${f(E.x + 12)}" y="${f(E.y + 6)}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">E</text>
  <text x="${f(B.x - 14)}" y="${f(B.y + 2)}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">B</text>
  <text x="${f(D.x + 14)}" y="${f(D.y + 2)}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">D</text>
</svg></div>`;

    // STEP 3: Options. Each renders as a self-contained "$...$" string so correctAnswer can
    // equal the correct option's text exactly.
    const correctText = `$${deg(answer)}$`;
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      ...wrongs.map(w => ({ text: `$${deg(w.value)}$`, isCorrect: false, reason: w.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const askedName = ['CAE', 'CEA', 'ACE'][asked];
    const intro = `Since triangle $CAE$ is similar to triangle $CBD$, with $C$, $A$, and $E$ corresponding to $C$, $B$, and $D$, respectively, corresponding angles are congruent.`;
    const work = asked === 0
      ? `Angle $CAE$ corresponds to angle $CBD$, so $m\\angle CAE = m\\angle CBD = ${deg(angleB)}$.`
      : asked === 1
        ? `Angle $CEA$ corresponds to angle $CDB$, so $m\\angle CEA = m\\angle CDB = ${deg(angleD)}$.`
        : `Angle $ACE$ is the same angle as angle $BCD$. The angle measures of triangle $CBD$ sum to $180^{\\circ}$, so $m\\angle BCD = 180^{\\circ} - ${deg(angleB)} - ${deg(angleD)} = ${deg(angleC)}$. Therefore, $m\\angle ACE = ${deg(angleC)}$.`;

    return {
      questionText: `In the figure shown, $B$ lies on $\\overline{CA}$ and $D$ lies on $\\overline{CE}$. Triangle $CAE$ is similar to triangle $CBD$, with $m\\angle CBD = ${deg(angleB)}$, $m\\angle CDB = ${deg(angleD)}$, and $AE = ${k}(BD)$. What is the measure of angle $${askedName}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. ${intro} ${work} The relationship $AE = ${k}(BD)$ changes only the side lengths, not the angle measures. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

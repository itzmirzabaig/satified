import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 891
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [BC=136, cos A=3/5, AB=102 (3-4-5 triangle scaled by 34)]
 * - Difficulty factors: [3-4-5 triangle ratios, solving for side using cosine, multi-step]
 * - Distractor patterns: [34 (scale factor), 136 (given side), 170 (hypotenuse)]
 * - Constraints: [Must be 3-4-5 triangle relationship, BC is leg opposite A]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Right triangle with right angle at B]
 *
 * FIXED:
 * - Rebuilt figure as a plain SVG template literal (was corrupted nested IIFEs
 *   that leaked "${BC" into the output and drew no triangle).
 *
 * FIXED (review, Dec 23):
 * - Every draw was the same question (always 3-4-5, cos A given, AB asked).
 *   Now the Pythagorean triple changes (3-4-5, 5-12-13, 8-15-17, either leg
 *   first), the ratio is given as cos A or as sin C, and the question asks for
 *   leg AB or for the hypotenuse AC.
 * - Wrong choices: the given side BC was not a real slip and the reasons named
 *   no values. Now: the scale factor (stopped a step early), the other side
 *   (hypotenuse instead of leg or the reverse), and the result of swapping the
 *   adjacent and opposite legs, each with a reason naming its value.
 * - Figure was a blue filled triangle drawn with unequal x and y scales and an
 *   unexplained label x. Now a currentColor outline drawn to true proportions
 *   with one uniform scale, and only the given side BC labeled.
 * - Numbers in the stem, reasons and explanation now inside $...$.
 */

export const generator_891 = {
  metadata: {
    id: "891",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Right angle at B. Sides AB = p*s (adjacent to A), BC = q*s (opposite A),
    // AC = r*s (hypotenuse), so cos A = sin C = p/r.
    // s is a multiple of p so the swapped legs slip (q*BC/p or r*BC/p) is whole.
    const triples: { p: number; q: number; r: number; kMin: number; kMax: number }[] = [
      { p: 3, q: 4, r: 5, kMin: 2, kMax: 12 },
      { p: 4, q: 3, r: 5, kMin: 2, kMax: 10 },
      { p: 5, q: 12, r: 13, kMin: 1, kMax: 4 },
      { p: 12, q: 5, r: 13, kMin: 1, kMax: 3 },
      { p: 8, q: 15, r: 17, kMin: 1, kMax: 2 },
      { p: 15, q: 8, r: 17, kMin: 1, kMax: 2 }
    ];

    let p = 3, q = 4, r = 5, s = 6, askAC = false, givenCos = true;
    let AB = 0, BC = 0, AC = 0, answer = 0, swapped = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    for (let tries = 0; tries < 50; tries++) {
      const t = getRandomElement(triples);
      p = t.p; q = t.q; r = t.r;
      s = p * getRandomInt(t.kMin, t.kMax);
      askAC = Math.random() < 0.5;
      givenCos = Math.random() < 0.5;
      AB = p * s; BC = q * s; AC = r * s;
      answer = askAC ? AC : AB;
      // Slip: treating BC as the leg adjacent to angle A (opposite angle C),
      // so the sides scale as BC:AB:AC = p:q:r, giving AB = q*BC/p, AC = r*BC/p.
      swapped = askAC ? (r * BC) / p : (q * BC) / p;
      const ratioName = givenCos ? "\\cos A" : "\\sin C";
      const swapWhy = givenCos
        ? `treating $\\overline{BC}$ as the leg adjacent to angle $A$ when using $${ratioName} = \\frac{${p}}{${r}}$, but $\\overline{BC}$ is opposite angle $A$`
        : `treating $\\overline{BC}$ as the leg opposite angle $C$ when using $${ratioName} = \\frac{${p}}{${r}}$, but $\\overline{BC}$ is adjacent to angle $C$`;
      optionsData = [
        { text: String(answer), isCorrect: true, reason: "" },
        { text: String(s), isCorrect: false, reason: `$${s}$ is the scale factor $${BC} \\div ${q}$, which still needs to be multiplied by $${askAC ? r : p}$` },
        askAC
          ? { text: String(AB), isCorrect: false, reason: `$${AB}$ is the length of leg $\\overline{AB}$, not the hypotenuse $\\overline{AC}$` }
          : { text: String(AC), isCorrect: false, reason: `$${AC}$ is the length of the hypotenuse $\\overline{AC}$, not leg $\\overline{AB}$` },
        { text: String(swapped), isCorrect: false, reason: `$${swapped}$ results from ${swapWhy}` }
      ];
      const vals = optionsData.map(o => Number(o.text));
      if (new Set(vals).size === 4 && Number.isInteger(swapped)) break;
    }

    // Figure: B bottom left (right angle), C bottom right, A above B.
    // One uniform scale for both legs so the triangle has its true shape.
    const W = 420, H = 300, mL = 50, mR = 50, mT = 30, mB = 45;
    const k = Math.min((W - mL - mR) / q, (H - mT - mB) / p);
    const legW = q * k, legH = p * k;
    const ox = mL + ((W - mL - mR) - legW) / 2;
    const oy = mT + ((H - mT - mB) + legH) / 2;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const B = { x: r1(ox), y: r1(oy) };
    const C = { x: r1(ox + legW), y: r1(oy) };
    const A = { x: r1(ox), y: r1(oy - legH) };
    const rm = 14;
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${A.x},${A.y} ${B.x},${B.y} ${C.x},${C.y}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M ${r1(B.x + rm)} ${B.y} L ${r1(B.x + rm)} ${r1(B.y - rm)} L ${B.x} ${r1(B.y - rm)}" fill="none" stroke="currentColor" stroke-width="1.4"/>` +
      `<text x="${r1(A.x - 14)}" y="${r1(A.y + 5)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${r1(B.x - 14)}" y="${r1(B.y + 16)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${r1(C.x + 14)}" y="${r1(C.y + 16)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">C</text>` +
      `<text x="${r1((B.x + C.x) / 2)}" y="${r1(B.y + 24)}" text-anchor="middle" font-size="15" fill="currentColor">${BC}</text>` +
      `</svg></div>`;

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const ratioStep = givenCos
      ? `In right triangle $ABC$ with the right angle at $B$, $\\cos A = \\frac{AB}{AC} = \\frac{${p}}{${r}}$, since $\\overline{AB}$ is the leg adjacent to angle $A$ and $\\overline{AC}$ is the hypotenuse.`
      : `In right triangle $ABC$ with the right angle at $B$, $\\sin C = \\frac{AB}{AC} = \\frac{${p}}{${r}}$, since $\\overline{AB}$ is the leg opposite angle $C$ and $\\overline{AC}$ is the hypotenuse.`;
    const finalStep = askAC
      ? `Therefore, $AC = ${r} \\times ${s} = ${AC}$.`
      : `Therefore, $AB = ${p} \\times ${s} = ${AB}$.`;
    const explanation = `Choice ${correctOption.letter} is correct. ${ratioStep} So $AB = ${p}s$ and $AC = ${r}s$ for some positive number $s$. By the Pythagorean theorem, $BC = \\sqrt{(${r}s)^2 - (${p}s)^2} = ${q}s$, so the sides are in the ratio $AB:BC:AC = ${p}:${q}:${r}$. Since $BC = ${BC}$, $s = ${BC} \\div ${q} = ${s}$. ${finalStep} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    const ratioGiven = givenCos ? `\\cos A = \\frac{${p}}{${r}}` : `\\sin C = \\frac{${p}}{${r}}`;
    return {
      questionText: `In $\\triangle ABC$, $\\angle B$ is a right angle and the length of $\\overline{BC}$ is $${BC}$ millimeters. If $${ratioGiven}$, what is the length, in millimeters, of $\\overline{${askAC ? 'AC' : 'AB'}}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: String(answer),
      explanation
    };
  }
};

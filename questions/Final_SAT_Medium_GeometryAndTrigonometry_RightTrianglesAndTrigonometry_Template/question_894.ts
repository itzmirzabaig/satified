import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 894
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Sides: 20, 21, 29 (Pythagorean triple 20-21-29)]
 * - Difficulty factors: [Tangent ratio, identifying opposite/adjacent sides]
 * - Distractor patterns: [sin A (20/29), cos A (21/29), cot A (21/20)]
 * - Constraints: [Must be valid right triangle]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Right triangle with labeled sides]
 *
 * FIXED (earlier):
 * - Rebuilt figure as a plain SVG template literal and put the right angle at C.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// Reduced fraction p/q as TeX (no $ wrapper).
const fracTex = (p: number, q: number): string => {
  const g = gcd(p, q);
  return `\\frac{${p / g}}{${q / g}}`;
};

export const generator_894 = {
  metadata: {
    id: "894",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  // Fixed (Q1365): the stem said "triangle ABC above", the choices were untypeset and unreduced
  // (60/63), the figure used a blue stroke and stretched x and y by different amounts (not to
  // scale), reasons named no values, and it always asked for tan A of a 20-21-29 triangle. Now
  // the triple, scale and orientation vary, it asks for the sine, cosine or tangent of angle A
  // or angle B, choices are reduced typeset fractions, the figure is drawn to true proportions in
  // currentColor, and every wrong choice is a real slip (another ratio of the same angle, or the
  // asked ratio inverted) with a reason naming its value.
  generate: (): QuestionData => {
    // STEP 1: Triangle. Triples are kept within a leg ratio of about 3.5 so both legs read well.
    const triples: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [20, 21, 29], [7, 24, 25]];
    const [p, q, r] = getRandomElement(triples);
    const k = p * q > 100 ? 1 : getRandomInt(1, 3); // scale small triples so the fraction often needs reducing
    const legs = shuffle([p * k, q * k]);
    const bc = legs[0]; // side BC (opposite A)
    const ac = legs[1]; // side AC (opposite B)
    const ab = r * k;   // hypotenuse AB

    // STEP 2: What is asked. Angle A or B, and sine, cosine or tangent.
    const angle = getRandomElement(['A', 'B'] as const);
    const other = angle === 'A' ? 'B' : 'A';
    const func = getRandomElement(['sin', 'cos', 'tan'] as const);
    const opp = angle === 'A' ? bc : ac;
    const adj = angle === 'A' ? ac : bc;
    const oppName = angle === 'A' ? 'BC' : 'AC';
    const adjName = angle === 'A' ? 'AC' : 'BC';
    const ratio = { sin: [opp, ab], cos: [adj, ab], tan: [opp, adj] } as const;
    const words = {
      sin: `the length of the side opposite angle $${angle}$ divided by the length of the hypotenuse`,
      cos: `the length of the side adjacent to angle $${angle}$ divided by the length of the hypotenuse`,
      tan: `the length of the side opposite angle $${angle}$ divided by the length of the side adjacent to angle $${angle}$`
    } as const;
    const sideNames = {
      sin: [oppName, 'AB'], cos: [adjName, 'AB'], tan: [oppName, adjName]
    } as const;

    const [num, den] = ratio[func];
    const [n1, n2] = sideNames[func];
    const correctTex = fracTex(num, den);

    // Wrong choices: the other two ratios of the same angle, and the asked ratio inverted.
    const otherFuncs = (['sin', 'cos', 'tan'] as const).filter(f => f !== func);
    const slips = otherFuncs.map(f => {
      const [n, d] = ratio[f];
      return { tex: fracTex(n, d), reason: `$${fracTex(n, d)}$ is $\\${f} ${angle}$, ${words[f]}, not $\\${func} ${angle}$` };
    });
    const invTex = fracTex(den, num);
    const invReason = func === 'tan'
      ? `$${invTex}$ is the ratio inverted: it divides $${n2}=${den}$ by $${n1}=${num}$, which gives $\\tan ${other}$, not $\\tan ${angle}$`
      : `$${invTex}$ is the ratio inverted: it divides $${n2}=${den}$ by $${n1}=${num}$ instead of $${n1}$ by $${n2}$`;
    slips.push({ tex: invTex, reason: invReason });

    // Legs are never equal, so all four values differ; check anyway and redraw if not.
    const values = [[num, den], ...otherFuncs.map(f => ratio[f]), [den, num]];
    if (new Set(values.map(([n, d]) => (n / d).toFixed(9))).size !== 4) return generator_894.generate();

    const optionsData = [
      { text: `$${correctTex}$`, isCorrect: true, reason: '' },
      ...slips.map(s => ({ text: `$${s.tex}$`, isCorrect: false, reason: s.reason }))
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Figure to true proportions. C is a bottom corner (left or right), one leg runs
    // along the bottom and the other straight up from C. One unit is the same length on both axes.
    const W = 420, H = 320, pad = 50;
    const cLeft = Math.random() < 0.5;
    const aOnBottom = Math.random() < 0.5; // A at the far end of the bottom leg, else B
    const bottomLen = aOnBottom ? ac : bc;
    const upLen = aOnBottom ? bc : ac;
    const s = Math.min((W - 2 * pad) / bottomLen, (H - 2 * pad) / upLen);
    const wPx = bottomLen * s, hPx = upLen * s;
    const x0 = (W - wPx) / 2, yBase = (H + hPx) / 2;
    const C = { x: cLeft ? x0 : x0 + wPx, y: yBase };
    const Pb = { x: cLeft ? x0 + wPx : x0, y: yBase };   // far end of bottom leg
    const Pu = { x: C.x, y: yBase - hPx };               // top of vertical leg
    const A = aOnBottom ? Pb : Pu;
    const B = aOnBottom ? Pu : Pb;
    const f1 = (v: number) => v.toFixed(1);
    const dir = cLeft ? 1 : -1;
    const m = 13; // right angle mark size in px
    const raMark = `M ${f1(C.x + dir * m)} ${f1(C.y)} L ${f1(C.x + dir * m)} ${f1(C.y - m)} L ${f1(C.x)} ${f1(C.y - m)}`;
    // Vertex labels pushed away from the centroid.
    const G = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
    const vLabel = (P: { x: number; y: number }, name: string) => {
      const dx = P.x - G.x, dy = P.y - G.y, len = Math.hypot(dx, dy);
      return `<text x="${f1(P.x + (dx / len) * 18)}" y="${f1(P.y + (dy / len) * 18 + 5)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">${name}</text>`;
    };
    // Side labels: bottom leg below, vertical leg outside, hypotenuse on the side away from C.
    const bottomLabel = `<text x="${f1((C.x + Pb.x) / 2)}" y="${f1(yBase + 24)}" text-anchor="middle" font-size="15" fill="currentColor">${bottomLen}</text>`;
    const upLabel = `<text x="${f1(C.x - dir * 10)}" y="${f1(yBase - hPx / 2 + 5)}" text-anchor="${cLeft ? 'end' : 'start'}" font-size="15" fill="currentColor">${upLen}</text>`;
    const mid = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };
    const nx = mid.x - C.x, ny = mid.y - C.y, nl = Math.hypot(nx, ny);
    const hypLabel = `<text x="${f1(mid.x + (nx / nl) * 12)}" y="${f1(mid.y + (ny / nl) * 12)}" text-anchor="${cLeft ? 'start' : 'end'}" font-size="15" fill="currentColor">${ab}</text>`;
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${f1(A.x)},${f1(A.y)} ${f1(B.x)},${f1(B.y)} ${f1(C.x)},${f1(C.y)}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="${raMark}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      vLabel(A, 'A') + vLabel(B, 'B') + vLabel(C, 'C') +
      bottomLabel + upLabel + hypLabel +
      `</svg></div>`;

    // STEP 5: Explanation from the same live values.
    const reduceStep = gcd(num, den) > 1 ? `=${correctTex}` : '';
    const explanation = `Choice ${correctOption.letter} is correct. In right triangle $ABC$, the hypotenuse is $AB=${ab}$, the side opposite angle $${angle}$ is $${oppName}=${opp}$, and the side adjacent to angle $${angle}$ is $${adjName}=${adj}$. The value of $\\${func} ${angle}$ is ${words[func]}, so $\\${func} ${angle}=\\frac{${n1}}{${n2}}=\\frac{${num}}{${den}}${reduceStep}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `In the figure, triangle $ABC$ is a right triangle with the right angle at $C$. What is the value of $\\${func} ${angle}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

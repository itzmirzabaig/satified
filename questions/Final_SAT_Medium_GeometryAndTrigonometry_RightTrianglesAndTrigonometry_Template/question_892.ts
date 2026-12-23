import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 892
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Triangle coordinates: [0,0], [3,0], [0,3] roughly - simple single-digit]
 * - Difficulty factors: [Right triangle trigonometry, cofunction identity, visual recognition]
 * - Distractor patterns: [tan X (wrong ratio), tan Y (wrong angle), cos X (wrong cofunction)]
 * - Constraints: [Must show right triangle with right angle at Z, X and Y are acute angles]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Static right triangle with labeled vertices]
 *
 * FIXED (no triangle visible): the figure now draws the actual right
 * triangle: Z (right angle) bottom left, Y bottom right, X top left, with a
 * right-angle mark at Z and vertex labels inside the viewBox.
 * FIXED (literal "\\" in the options): option texts wrapped in $...$.
 *
 * FIXED (review, Dec 23):
 * - The explanation used side lengths the question never gives, with the
 *   hypotenuse rounded to two decimals and shown as exact; now it reasons
 *   with the side names (sin X = YZ/XY and so on), which is all the figure
 *   supports.
 * - The legs could be equal, which made cos X = cos Y in value (two right
 *   answers); now the legs always differ.
 * - The single arcs at X and Y read as a congruent angle marking; removed.
 * - It always asked for sin X; now it asks for sin or cos of X or Y, and the
 *   answer is the cofunction of the other acute angle.
 * - Reasons were vague and named no ratios; each now names the ratio of the
 *   choice and the slip behind it.
 * - Stem reworded ("Triangle XYZ shown is" was awkward).
 */

export const generator_892 = {
  metadata: {
    id: "892",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Shape of the triangle (no lengths are shown). Legs must differ
    // so that no two choices are equal in value.
    const legX = getRandomInt(2, 5); // horizontal leg ZY
    let legY = getRandomInt(2, 5);   // vertical leg ZX
    while (legY === legX) legY = getRandomInt(2, 5);

    // STEP 2: Figure (pixel coords, y down). Z bottom left (right angle),
    // Y bottom right, X top left. One scale for both legs (true shape), and
    // margins keep every vertex label inside the viewBox.
    const W = 450, H = 300;
    const sx = 70, sy = 270;
    const pxPerUnit = Math.min((W - sx - 40) / legX, (sy - 40) / legY);
    const Zp = { x: sx, y: sy };
    const Yp = { x: sx + legX * pxPerUnit, y: sy };
    const Xp = { x: sx, y: sy - legY * pxPerUnit };

    const r1 = (v: number) => Math.round(v * 10) / 10;
    const line = (a: { x: number; y: number }, b: { x: number; y: number }) =>
      `<line x1="${r1(a.x)}" y1="${r1(a.y)}" x2="${r1(b.x)}" y2="${r1(b.y)}" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`;
    const label = (p: { x: number; y: number }, t: string, dx = 0, dy = 0, size = 16) =>
      `<text x="${r1(p.x + dx)}" y="${r1(p.y + dy)}" text-anchor="middle" font-size="${size}" font-style="italic" fill="currentColor">${t}</text>`;
    const rm = 16;
    const rightMark = `<path d="M ${r1(Zp.x + rm)} ${Zp.y} L ${r1(Zp.x + rm)} ${r1(Zp.y - rm)} L ${Zp.x} ${r1(Zp.y - rm)}" fill="none" stroke="currentColor" stroke-width="1.4"/>`;

    // The single arcs that used to mark angles X and Y were removed: matching
    // arcs mean congruent angles, which X and Y are not.
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      line(Zp, Yp) +
      line(Zp, Xp) +
      line(Xp, Yp) +
      rightMark +
      label(Zp, "Z", -14, 18) +
      label(Xp, "X", -12, -8) +
      label(Yp, "Y", 14, 16) +
      `</svg></div>`;

    // STEP 3: Which ratio is asked. Right angle at Z, hypotenuse XY.
    // Opposite X: YZ; adjacent X: XZ. Opposite Y: XZ; adjacent Y: YZ.
    const fn = getRandomElement(["sin", "cos"] as const);
    const V = getRandomElement(["X", "Y"] as const);
    const Wn = V === "X" ? "Y" : "X";
    const cofn = fn === "sin" ? "cos" : "sin";
    const opp = (a: string) => (a === "X" ? "YZ" : "XZ");
    const adj = (a: string) => (a === "X" ? "XZ" : "YZ");
    const frac = (n: string, d: string) => `\\frac{${n}}{${d}}`;
    const ratio = (f: string, a: string) =>
      f === "sin" ? frac(opp(a), "XY") : f === "cos" ? frac(adj(a), "XY") : frac(opp(a), adj(a));
    const fullName = (f: string) => (f === "sin" ? "sine" : f === "cos" ? "cosine" : "tangent");
    const leg = fn === "sin" ? opp(V) : adj(V);
    const legRole = (f: string) => (f === "sin" ? "opposite" : "adjacent to");

    const asked = `\\${fn} ${V}`;
    const correctText = `$\\${cofn} ${Wn}$`;

    // STEP 4: Options, each wrong choice a real slip with its ratio named.
    const optionsData = [
      { text: correctText, isCorrect: true, reason: "" },
      {
        text: `$\\${cofn} ${V}$`, isCorrect: false,
        reason: `$\\${cofn} ${V} = ${ratio(cofn, V)}$ keeps angle $${V}$ and uses the leg ${legRole(cofn)} it, but $${asked} = ${ratio(fn, V)}$ uses the leg ${legRole(fn)} angle $${V}$; these are equal only if the two legs are equal`
      },
      {
        text: `$\\tan ${V}$`, isCorrect: false,
        reason: `$\\tan ${V} = ${ratio("tan", V)}$ divides one leg by the other leg instead of dividing $${leg}$ by the hypotenuse $XY$`
      },
      {
        text: `$\\tan ${Wn}$`, isCorrect: false,
        reason: `$\\tan ${Wn} = ${ratio("tan", Wn)}$ switches to angle $${Wn}$ but uses the tangent, a ratio of the two legs, instead of the ${fullName(cofn)}, which divides by the hypotenuse $XY$`
      }
    ];

    // STEP 5: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 6: Explanation with side names only (the figure gives no lengths).
    const explanation = `Choice ${correctOption.letter} is correct. In right triangle $XYZ$, the right angle is at $Z$, so $\\overline{XY}$ is the hypotenuse. The leg ${legRole(fn)} angle $${V}$ is $\\overline{${leg}}$, so $${asked} = ${frac(leg, "XY")}$. The leg ${legRole(cofn)} angle $${Wn}$ is also $\\overline{${leg}}$, so $\\${cofn} ${Wn} = ${frac(leg, "XY")}$. Therefore, $\\${cofn} ${Wn}$ has the same value as $${asked}$. This matches the rule that the ${fullName(fn)} of an acute angle equals the ${fullName(cofn)} of its complement, since $m\\angle X + m\\angle Y = 90^{\\circ}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    // STEP 7: Return question data
    return {
      questionText: `The figure shows right triangle $XYZ$. Which of the following has the same value as $${asked}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation
    };
  }
};

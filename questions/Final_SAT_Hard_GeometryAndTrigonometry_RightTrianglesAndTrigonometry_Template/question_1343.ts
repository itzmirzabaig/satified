import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1343
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [RS = 440, ST = 384, TR = 584 (55:48:52 -> Pythagorean triple scaled)]
 * - Difficulty factors: [Similar triangles, tangent ratio, corresponding angles]
 * - Constraints: [Scale factor between triangles, tan preserves under similarity]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [Right triangle with labeled vertices]
 *
 * MATH: right triangle RST, right angle at S (legs RS, ST; hypotenuse TR).
 *   tan T = opposite / adjacent = RS / ST = leg1 / leg2.
 *   Triangle RST ~ triangle UVW with T <-> W, so tan W = tan T = RS / ST.
 *
 * FIXED:
 * - `getGCD` was undefined (THROWS) -> inlined a local `gcd`.
 * - Correct option was the INVERTED ratio (b/a); flipped so a/b (= RS/ST) is
 *   the flagged-correct option, matching `correctAnswer` and the explanation.
 * - `\\\\frac` (renders as a MathJax line break) -> `\\frac` throughout.
 * - Rebuilt the broken nested-IIFE figure as a plain proportional SVG right
 *   triangle with a right-angle mark at S and live side-length labels.
 * - Distractor reasons made mathematically honest.
 */

export const generator_1343 = {
  metadata: {
    id: "1343",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => {
      a = Math.abs(a); b = Math.abs(b);
      while (b) { const t = b; b = a % b; a = t; }
      return a || 1;
    };

    // Pythagorean triple [leg, leg, hypotenuse]; all coprime.
    const baseTriple = getRandomElement([
      [11, 60, 61],
      [16, 63, 65],
      [33, 56, 65],
      [48, 55, 73],
      [13, 84, 85]
    ]) as [number, number, number];
    // FIXED (review of site question 870): RS was always the shorter leg, so tan W was
    // always below 1; the legs are now swapped half the time.
    const triple = (Math.random() < 0.5
      ? baseTriple
      : [baseTriple[1], baseTriple[0], baseTriple[2]]) as [number, number, number];

    const scale = getRandomInt(3, 8);
    const leg1 = triple[0] * scale;      // RS (opposite angle T)
    const leg2 = triple[1] * scale;      // ST (adjacent to angle T)
    const hypotenuse = triple[2] * scale; // TR (hypotenuse)

    // tan T = RS / ST = leg1 / leg2 = triple[0] / triple[1]; reduce it.
    const g = gcd(triple[0], triple[1]);
    const reducedNum = triple[0] / g;     // numerator of tan W
    const reducedDen = triple[1] / g;     // denominator of tan W

    // ── Figure: proportional right triangle, right angle at S ────────────────
    // S bottom-left. The LONGER leg is drawn horizontally so a tall, thin triangle
    // never squeezes its labels together (both legs can now be the longer one).
    const tHoriz = leg2 >= leg1;                    // ST horizontal, RS vertical
    const hLen = tHoriz ? leg2 : leg1;              // horizontal leg length
    const vLen = tHoriz ? leg1 : leg2;              // vertical leg length
    const hName = tHoriz ? 'T' : 'R';
    const vName = tHoriz ? 'R' : 'T';
    const W = 420, H = 300, P = 46;
    const spanX = W - 2 * P, spanY = H - 2 * P;
    // Scale so the drawing keeps the true leg ratio.
    const k = Math.min(spanX / hLen, spanY / vLen);
    const legX = hLen * k;
    const legY = vLen * k;
    const sx = P, syB = H - P;            // S (right-angle vertex)
    const hx = P + legX, hy = syB;        // vertex at the end of the horizontal leg
    const vx = P, vy = syB - legY;        // vertex at the top of the vertical leg
    const hypLen = Math.sqrt(legX * legX + legY * legY);
    const nX = legY / hypLen, nY = -legX / hypLen;   // unit normal pointing away from S
    const hypLX = (hx + vx) / 2 + 12 * nX, hypLY = (hy + vy) / 2 + 12 * nY;
    const rm = 14;                        // right-angle square size
    const vbTop = Math.floor(vy - 30);    // crop the empty space above a flat triangle
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 ${vbTop} ${W} ${H - vbTop}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${sx},${syB} ${hx},${hy} ${vx},${vy}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M ${sx + rm} ${syB} L ${sx + rm} ${syB - rm} L ${sx} ${syB - rm}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${sx - 10}" y="${syB + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">S</text>` +
      `<text x="${hx + 12}" y="${hy + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">${hName}</text>` +
      `<text x="${vx - 12}" y="${vy - 6}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">${vName}</text>` +
      `<text x="${vx - 8}" y="${(syB + vy) / 2 + 5}" text-anchor="end" font-size="14" fill="currentColor">${vLen}</text>` +
      `<text x="${(sx + hx) / 2}" y="${syB + 22}" text-anchor="middle" font-size="14" fill="currentColor">${hLen}</text>` +
      `<text x="${hypLX.toFixed(1)}" y="${(hypLY + 5).toFixed(1)}" text-anchor="start" font-size="14" fill="currentColor">${hypotenuse}</text>` +
      `</svg></div>`;

    // ── Options ──────────────────────────────────────────────────────────────
    // correct: a/b (= RS/ST). Distractors are real slips: the reciprocal (tan R),
    // opposite over hypotenuse (sin W) and adjacent over hypotenuse (cos W).
    // FIXED (review of site question 870): two distractors divided by or added the sum
    // of the legs, which is not a real slip, and no reason named its value.
    // The triple is primitive, so a/c and b/c are already in lowest terms.
    const hc = triple[2];
    const optionsData = [
      { text: `\\frac{${reducedNum}}{${reducedDen}}`, isCorrect: true, reason: '' },
      { text: `\\frac{${reducedDen}}{${reducedNum}}`, isCorrect: false, reason: `$\\frac{${reducedDen}}{${reducedNum}} = \\frac{ST}{RS}$ is adjacent over opposite for angle $T$, which is $\\tan R$, not $\\tan W$` },
      { text: `\\frac{${reducedNum}}{${hc}}`, isCorrect: false, reason: `$\\frac{${reducedNum}}{${hc}} = \\frac{RS}{TR} = \\frac{${leg1}}{${hypotenuse}}$ is opposite over hypotenuse, which is $\\sin W$, not $\\tan W$` },
      { text: `\\frac{${reducedDen}}{${hc}}`, isCorrect: false, reason: `$\\frac{${reducedDen}}{${hc}} = \\frac{ST}{TR} = \\frac{${leg2}}{${hypotenuse}}$ is adjacent over hypotenuse, which is $\\cos W$, not $\\tan W$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since $RS^2 + ST^2 = ${leg1}^2 + ${leg2}^2 = ${hypotenuse}^2 = TR^2$, the right angle is at $S$ and $TR$ is the hypotenuse. In right triangle $RST$, $\\tan T = \\frac{\\text{opposite}}{\\text{adjacent}} = \\frac{RS}{ST} = \\frac{${leg1}}{${leg2}} = \\frac{${reducedNum}}{${reducedDen}}$. Because $\\triangle RST \\sim \\triangle UVW$ with $T$ corresponding to $W$, angles $T$ and $W$ have the same measure, so $\\tan W = \\tan T = \\frac{${reducedNum}}{${reducedDen}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `In right triangle $RST$, the side lengths are $RS = ${leg1}$, $ST = ${leg2}$, and $TR = ${hypotenuse}$. Triangle $RST$ is similar to triangle $UVW$, where $S$ corresponds to $V$ and $T$ corresponds to $W$. What is the value of $\\tan W$?`,
      figureCode: figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `\\frac{${reducedNum}}{${reducedDen}}`,
      explanation: explanation
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1278
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume ratio built from radius/height scale factors]
 * - Difficulty factors: [Cylinder volume scaling, R^2 * H relationship]
 * - Distractor patterns: [swap R/H, use R^2, use H^2]
 * - Constraints: [R^2 * H = volumeRatio; all four (R,H) options distinct]
 * - Question type: [Multiple choice text]
 * - Figure generation: [Cylinder cross-section diagram, plain SVG]
 */

export const generator_1278 = {
  metadata: {
    id: "1278",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // The volume of a cylinder is V = pi r^2 h. A second cylinder whose volume
    // is `volumeRatio` times as large satisfies R^2 * H = volumeRatio * r^2 * h.
    // We choose integer scale factors R = A (radius) and H = B (height) so that
    // A^2 * B = volumeRatio exactly, then present distractors that misapply the
    // relationship.
    // Before: the wrong choices were (B, A^2), (A^2, B) and (A, B^2), with
    // reasons like "squares the height scale factor" that do not describe a
    // real slip, never named their values, and a random redraw could replace a
    // choice while keeping a reason that no longer fit; the explanation used a
    // times sign. Now each wrong choice is a real slip, and A != B guarantees
    // all four pairs are distinct and none has R^2 H equal to the ratio:
    //   (A, AB): forgot to square the radius, solved R H = ratio
    //   (B, A):  squared the height instead of the radius, solved R H^2 = ratio
    //   (A^2, B): used the factor A^2 that the radius adds to the volume as the radius factor
    let A = getRandomInt(2, 6);   // radius scale factor (R = A r)
    let B = getRandomInt(2, 9);   // height scale factor (H = B h)
    while (A === B) {
      A = getRandomInt(2, 6);
      B = getRandomInt(2, 9);
    }
    const volumeRatio = A * A * B;  // A^2 * B  (exact integer)

    const pairText = (r: number, h: number) => `$R=${r}r$ and $H=${h}h$`;
    const correctR = A, correctH = B;
    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');
    const vForgotSquare = A * A * A * B;
    const vSwapped = B * B * A;
    const vAreaFactor = A * A * A * A * B; // can reach 11,664

    const optionsData = [
      { text: pairText(correctR, correctH), isCorrect: true, reason: "" },
      { text: pairText(A, A * B), isCorrect: false, reason: `with $R=${A}r$ and $H=${A * B}h$, the product $RH$ is ${volumeRatio} times $rh$, but the radius must be squared: $R^2 H = (${A}r)^2(${A * B}h) = ${mfmt(vForgotSquare)}r^2 h$, so this volume is ${fmt(vForgotSquare)} times as large` },
      { text: pairText(B, A), isCorrect: false, reason: `with $R=${B}r$ and $H=${A}h$, the height is squared instead of the radius: $R^2 H = (${B}r)^2(${A}h) = ${mfmt(vSwapped)}r^2 h$, so this volume is ${fmt(vSwapped)} times as large` },
      { text: pairText(A * A, B), isCorrect: false, reason: `with $R=${A * A}r$ and $H=${B}h$, the factor ${A * A} that the radius contributes to the volume is used as the radius factor itself: $R^2 H = (${A * A}r)^2(${B}h) = ${mfmt(vAreaFactor)}r^2 h$, so this volume is ${fmt(vAreaFactor)} times as large` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctText = correctOption.text;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // ── Figure: cylinder cross-section (rectangle) labelled r (width) and h (height).
    const W = 450, Hpx = 250;
    const cx = W / 2;
    const rectW = 120, rectH = 150;
    const left = cx - rectW / 2, right = cx + rectW / 2;
    const top = 45, bottom = top + rectH;
    const ellH = 22; // ellipse rise for the top/bottom caps
    const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${Hpx}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" stroke="currentColor" stroke-width="2"/>` +
      `<ellipse cx="${cx}" cy="${bottom}" rx="${rectW / 2}" ry="${ellH}" fill="none" stroke="currentColor" stroke-width="2"/>` +
      `<path d="M ${left} ${top} A ${rectW / 2} ${ellH} 0 0 0 ${right} ${top}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 3"/>` +
      `<path d="M ${left} ${top} A ${rectW / 2} ${ellH} 0 0 1 ${right} ${top}" fill="none" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${cx}" y1="${top}" x2="${right}" y2="${top}" stroke="#3b82f6" stroke-width="2"/>` +
      `<circle cx="${cx}" cy="${top}" r="3" fill="#3b82f6"/>` +
      `<text x="${(cx + right) / 2}" y="${top - 8}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">r</text>` +
      `<line x1="${right + 16}" y1="${top}" x2="${right + 16}" y2="${bottom}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${right + 28}" y="${(top + bottom) / 2 + 4}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">h</text>` +
      `</svg></div>`;

    return {
      questionText: `A second right circular cylinder (not shown) has a volume that is ${volumeRatio} times as large as the volume of the cylinder shown, which has radius $r$ and height $h$. Which of the following could represent the radius $R$, in terms of $r$, and the height $H$, in terms of $h$, of the second cylinder?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The volume of a cylinder is $V = \\pi r^2 h$. The second cylinder has volume $\\pi R^2 H = ${volumeRatio}\\,\\pi r^2 h$, so $R^2 H = ${volumeRatio}\\,r^2 h$. With $R = ${correctR}r$ and $H = ${correctH}h$, $R^2 H = (${correctR}r)^2(${correctH}h) = ${correctR * correctR}(${correctH})r^2 h = ${volumeRatio}r^2 h$, which matches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 858
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [AB, QR, QT small integers]
 * - Difficulty factors: [Similar rectangles, proportion calculation]
 * - Distractor patterns: [A: added the two given sides, C: added the side
 *   difference instead of scaling, D: QT itself (forgot to scale)]
 * - Constraints: [Similar rectangles with clean integer ratio]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [Plain SVG: two similar rectangles]
 *
 * FIXED (rebuild):
 * - Original figure IIFE was corrupted (syntax errors, literal ${...} leftovers,
 *   \\\\ runs, wrong import path). Rebuilt as a self-contained plain-SVG template.
 * - Answer-first construction: pick integer ratio k and integer QR, QT, then
 *   AB = k*QR and AD = k*QT, so AB/QR = AD/QT = k exactly and AD is always a
 *   clean integer (no float artifacts).
 */

// Fixed (Q1329): the rectangles were drawn at fixed sizes that contradicted their labels (and
// could look unlike similar figures), in a blue stroke; one wrong choice (AB + QT) was no real slip;
// reasons did not name their values and one used "incorrect;"; the 50 try guard could fall through
// with duplicate choices; it always asked for AD in inches. Now both rectangles are drawn to true
// scale in currentColor, it asks for AD or AB in varied units, and the wrong choices are real slips
// (forgot to scale, added the difference instead of multiplying, inverted the ratio) with reasons
// naming their values, guaranteed distinct.

const UNITS = ['inches', 'centimeters', 'feet', 'meters'];

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
// Reduced fraction p/q as TeX (an integer when q divides p).
const frac = (p: number, q: number) => {
  const g = gcd(p, q);
  return q / g === 1 ? `${p / g}` : `\\frac{${p / g}}{${q / g}}`;
};

export const generator_858 = {
  metadata: {
    id: "858",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Answer-first: QRST is qr by qt, ABCD is k times as large in every length.
    // qr != qt keeps the four choices distinct (and the rectangles non-square); the aspect limit
    // keeps both rectangles readable when drawn to scale.
    let k = 2, qr = 4, qt = 5;
    do {
      k = getRandomInt(2, 3);
      qr = getRandomInt(3, 7);
      qt = getRandomInt(3, 7);
    } while (qr === qt || Math.max(qr, qt) / Math.min(qr, qt) > 2);
    const ab = k * qr;
    const ad = k * qt;
    const unit = getRandomElement(UNITS);

    // Ask for AD (given AB, QR, QT) or AB (given AD, QT, QR).
    const askAD = Math.random() < 0.5;
    const U = askAD ? 'AD' : 'AB';     // unknown side of ABCD
    const P = askAD ? 'QT' : 'QR';     // its corresponding side of QRST
    const O = askAD ? 'AB' : 'AD';     // known side of ABCD
    const Op = askAD ? 'QR' : 'QT';    // its corresponding side of QRST
    const answer = askAD ? ad : ab;
    const p = askAD ? qt : qr;
    const o = askAD ? ab : ad;
    const op = askAD ? qr : qt;

    // Wrong choices (all distinct from each other and from k*p because p != op and k >= 2):
    const noScale = p;                 // the length of the corresponding side, not scaled
    const added = p + (o - op);        // added the difference o - op instead of multiplying by k
    const inverted = frac(p, k);       // used the ratio op/o = 1/k instead of o/op = k

    const optionsData = [
      { text: `$${answer}$`, isCorrect: true, reason: '' },
      { text: `$${noScale}$`, isCorrect: false,
        reason: `$${noScale}$ is the length of $\\overline{${P}}$, the side of rectangle $QRST$ that corresponds to $\\overline{${U}}$, without multiplying by the scale factor $${k}$` },
      { text: `$${added}$`, isCorrect: false,
        reason: `$${added}$ is $${p} + (${o} - ${op})$, which adds the difference of $${O}$ and $${Op}$ to $${P}$ instead of multiplying $${P}$ by the ratio $\\frac{${O}}{${Op}}$` },
      { text: `$${inverted}$`, isCorrect: false,
        reason: `$${inverted}$ is $${p} \\cdot \\frac{${op}}{${o}}$, which uses the inverted ratio $\\frac{${Op}}{${O}}$ and so shrinks $${P}$ instead of enlarging it` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Figure drawn to true scale: both rectangles use the same pixels per unit.
    const maxW = 200, maxH = 170;
    const s = Math.min(maxW / ab, maxH / ad);
    const W1 = ab * s, H1 = ad * s, W2 = qr * s, H2 = qt * s;
    const cy = 120;                         // shared vertical center
    const x1 = 50, y1 = cy - H1 / 2;        // ABCD
    const x2 = 345 - W2 / 2, y2 = cy - H2 / 2; // QRST, centered at x = 345
    const r = (n: number) => n.toFixed(1);
    const vtx = (x: number, y: number, dx: number, dy: number, t: string) =>
      `<text x="${r(x + dx)}" y="${r(y + dy)}" text-anchor="${dx < 0 ? 'end' : 'start'}" font-size="15" font-style="italic" fill="currentColor">${t}</text>`;
    const top = (x: number, y: number, w: number, t: number) =>
      `<text x="${r(x + w / 2)}" y="${r(y - 8)}" text-anchor="middle" font-size="15" fill="currentColor">${t}</text>`;
    const left = (x: number, y: number, h: number, t: number) =>
      `<text x="${r(x - 8)}" y="${r(y + h / 2 + 5)}" text-anchor="end" font-size="15" fill="currentColor">${t}</text>`;
    // Label every given side; the unknown side is left unlabeled.
    const labels = askAD
      ? top(x1, y1, W1, ab) + top(x2, y2, W2, qr) + left(x2, y2, H2, qt)
      : left(x1, y1, H1, ad) + left(x2, y2, H2, qt) + top(x2, y2, W2, qr);

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 460 240" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">
      <rect x="${r(x1)}" y="${r(y1)}" width="${r(W1)}" height="${r(H1)}" fill="none" stroke="currentColor" stroke-width="2"/>
      <rect x="${r(x2)}" y="${r(y2)}" width="${r(W2)}" height="${r(H2)}" fill="none" stroke="currentColor" stroke-width="2"/>
      ${vtx(x1, y1, -6, -4, 'A')}${vtx(x1 + W1, y1, 6, -4, 'B')}${vtx(x1 + W1, y1 + H1, 6, 16, 'C')}${vtx(x1, y1 + H1, -6, 16, 'D')}
      ${vtx(x2, y2, -6, -4, 'Q')}${vtx(x2 + W2, y2, 6, -4, 'R')}${vtx(x2 + W2, y2 + H2, 6, 16, 'S')}${vtx(x2, y2 + H2, -6, 16, 'T')}
      ${labels}
    </svg></div>`;

    const givenText = askAD
      ? `$AB = ${ab}$ ${unit}, $QR = ${qr}$ ${unit}, and $QT = ${qt}$ ${unit}`
      : `$AD = ${ad}$ ${unit}, $QT = ${qt}$ ${unit}, and $QR = ${qr}$ ${unit}`;

    const explanation =
      `Choice ${correctOption.letter} is correct. Since $A$, $B$, $C$, and $D$ correspond to $Q$, $R$, $S$, and $T$, side $\\overline{${U}}$ corresponds to side $\\overline{${P}}$ and side $\\overline{${O}}$ corresponds to side $\\overline{${Op}}$. ` +
      `In similar figures, the ratios of corresponding side lengths are equal, so $\\frac{${U}}{${P}} = \\frac{${O}}{${Op}}$. ` +
      `Substituting the given lengths gives $\\frac{${U}}{${p}} = \\frac{${o}}{${op}} = ${k}$, so $${U} = ${k}(${p}) = ${answer}$ ${unit}. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Rectangles $ABCD$ and $QRST$ are similar, where $A$, $B$, $C$, and $D$ correspond to $Q$, $R$, $S$, and $T$, respectively. The figure shows that ${givenText}. What is the length, in ${unit}, of $\\overline{${U}}$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

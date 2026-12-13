import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1462
 *
 * ANALYSIS:
 * - Context: Right Triangle Trigonometry (Tangent Ratio).
 * - Given: Side lengths of right triangle RST (right angle at S).
 * - Find: tan R or tan T.
 * - Logic: tan = opposite / adjacent.
 *
 * Fix (review): the stem said "shown above"; the explanation had \\tan and
 * \\frac written with doubled backslashes (rendered as broken text) and
 * markdown bullets; the choices were plain text fractions with no reasons; the
 * figure was a fixed shape that ignored the side lengths; the asked angle was
 * always R. Now: "shown", plain sentences, typeset fractions with a reason per
 * wrong choice (reciprocal, sine, cosine), a figure drawn to scale, and the
 * angle, the triple and which leg is RS vary between draws.
 */

export const generator_1462 = {
  metadata: {
    id: "1462",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Easy"
  },

  generate: (): QuestionData => {
    // Primitive triples (legs coprime, so every ratio below is already reduced
    // after dividing out the scale factor).
    const primitives: [number, number, number][] = [
      [8, 15, 17],
      [7, 24, 25],
      [20, 21, 29],
      [12, 35, 37],
      [9, 40, 41],
      [28, 45, 53],
      [33, 56, 65],
      [48, 55, 73]
    ];
    const [p, q, hp] = getRandomElement(primitives);
    const k = getRandomInt(1, 4);
    // Randomly decide which leg is RS (vertical) and which is ST (horizontal).
    const swap = getRandomElement([true, false]);
    const rsP = swap ? q : p;
    const stP = swap ? p : q;
    const RS = rsP * k;
    const ST = stP * k;
    const TR = hp * k;

    const angle = getRandomElement(['R', 'T']);
    const other = angle === 'R' ? 'T' : 'R';
    // Opposite/adjacent sides for the asked angle (primitive values for the ratios).
    const oppName = angle === 'R' ? 'ST' : 'RS';
    const adjName = angle === 'R' ? 'RS' : 'ST';
    const oppLen = angle === 'R' ? ST : RS;
    const adjLen = angle === 'R' ? RS : ST;
    const oppP = angle === 'R' ? stP : rsP;
    const adjP = angle === 'R' ? rsP : stP;

    const fr = (n: number, d: number) => `\\frac{${n}}{${d}}`;
    const fracNote = (n: number, d: number, pn: number, pd: number) =>
      k === 1 ? fr(n, d) : `${fr(n, d)} = ${fr(pn, pd)}`;

    // Figure drawn to scale: S at bottom left, RS vertical, ST horizontal.
    const maxW = 280, maxH = 190;
    const sc = Math.min(maxW / ST, maxH / RS);
    const H = Math.round(ST * sc * 10) / 10;
    const V = Math.round(RS * sc * 10) / 10;
    const Sx = 50, Sy = 30 + V;
    const Rx = Sx, Ry = 30;
    const Tx = Sx + H, Ty = Sy;
    const L = Math.sqrt(H * H + V * V);
    const mx = (Rx + Tx) / 2, my = (Ry + Ty) / 2;
    const hx = Math.round((mx + (V / L) * 16) * 10) / 10;
    const hy = Math.round((my - (H / L) * 16) * 10) / 10;
    const mk = Math.min(14, V / 3, H / 3);
    const vbW = Math.ceil(Tx + 50);
    const vbH = Math.ceil(Sy + 35);
    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${vbW} ${vbH}" style="width:100%;max-width:${vbW + 40}px;height:auto;display:block;margin:0 auto;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
<polygon points="${Sx},${Sy} ${Tx},${Ty} ${Rx},${Ry}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />
<polyline points="${Sx},${Sy - mk} ${Sx + mk},${Sy - mk} ${Sx + mk},${Sy}" fill="none" stroke="currentColor" stroke-width="1.5" />
<text x="${Sx - 8}" y="${Sy + 16}" font-size="16" font-style="italic" fill="currentColor" text-anchor="end">S</text>
<text x="${Rx - 8}" y="${Ry + 4}" font-size="16" font-style="italic" fill="currentColor" text-anchor="end">R</text>
<text x="${Tx + 8}" y="${Ty + 16}" font-size="16" font-style="italic" fill="currentColor">T</text>
<text x="${Sx - 8}" y="${(Sy + Ry) / 2 + 5}" font-size="15" fill="currentColor" text-anchor="end">${RS}</text>
<text x="${(Sx + Tx) / 2}" y="${Sy + 20}" font-size="15" fill="currentColor" text-anchor="middle">${ST}</text>
<text x="${hx}" y="${hy + 5}" font-size="15" fill="currentColor" text-anchor="start">${TR}</text>
</svg></div>`;

    const optionsData = [
      { text: `$${fr(oppP, adjP)}$`, isCorrect: true, reason: '' },
      {
        text: `$${fr(adjP, oppP)}$`,
        isCorrect: false,
        reason: `$${fr(adjP, oppP)}$ is the ratio of the adjacent side to the opposite side, $\\frac{${adjName}}{${oppName}}$, which is $\\tan ${other}$, the reciprocal of $\\tan ${angle}$`
      },
      {
        text: `$${fr(oppP, hp)}$`,
        isCorrect: false,
        reason: `$${fr(oppP, hp)}$ is the ratio of the opposite side to the hypotenuse, $\\frac{${oppName}}{TR}$, which is $\\sin ${angle}$, not $\\tan ${angle}$`
      },
      {
        text: `$${fr(adjP, hp)}$`,
        isCorrect: false,
        reason: `$${fr(adjP, hp)}$ is the ratio of the adjacent side to the hypotenuse, $\\frac{${adjName}}{TR}$, which is $\\cos ${angle}$, not $\\tan ${angle}$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In the right triangle $RST$ shown, $RS = ${RS}$, $ST = ${ST}$, and $TR = ${TR}$. What is the value of $\\tan ${angle}$?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Side $TR$ is the longest side, so it is the hypotenuse and the right angle is at $S$. The tangent of an acute angle in a right triangle is the length of the side opposite the angle divided by the length of the leg adjacent to the angle. For angle $${angle}$, the opposite side is $${oppName} = ${oppLen}$ and the adjacent leg is $${adjName} = ${adjLen}$. So $\\tan ${angle} = ${fracNote(oppLen, adjLen, oppP, adjP)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

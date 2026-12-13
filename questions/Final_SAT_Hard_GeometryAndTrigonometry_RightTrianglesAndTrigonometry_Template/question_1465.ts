import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1465
 *
 * ANALYSIS:
 * - Context: Right Triangle Similarity & Trigonometry.
 * - Given: Triangle RST (right angle at S) with its side lengths; triangle UVW
 *   is similar with U, V, W corresponding to R, S, T.
 * - Find: tan W (= tan T) or tan U (= tan R).
 *
 * Fix (review): the stem said "shown above"; the explanation used markdown bold
 * and bullets; the choices were plain text fractions with no reasons; the answer
 * was always 5/12 (fixed 5, 12, 13 triple and always tan W); the figure was a
 * fixed shape that ignored the side lengths. Now the stem says "shown", the
 * explanation is plain sentences with a reason per wrong choice (reciprocal,
 * sine, cosine), choices are typeset fractions, the triple, scale, which leg is
 * RS and the asked angle vary, and the figure is drawn to scale.
 */

export const generator_1465 = {
  metadata: {
    id: "1465",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Easy"
  },

  generate: (): QuestionData => {
    // Primitive triples: every ratio of two sides is already reduced.
    const triples: [number, number, number][] = [
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
      [20, 21, 29],
      [12, 35, 37]
    ];
    const [p, q, h] = getRandomElement(triples);
    const swap = getRandomElement([true, false]);
    const rsP = swap ? q : p; // vertical leg RS
    const stP = swap ? p : q; // horizontal leg ST
    const k = getRandomInt(2, 5);
    const RS = rsP * k;
    const ST = stP * k;
    const TR = h * k;

    const target = getRandomElement(['W', 'U']);
    const src = target === 'W' ? 'T' : 'R';
    const otherTarget = target === 'W' ? 'U' : 'W';
    const oppName = src === 'T' ? 'RS' : 'ST';
    const adjName = src === 'T' ? 'ST' : 'RS';
    const oppLen = src === 'T' ? RS : ST;
    const adjLen = src === 'T' ? ST : RS;
    const oppP = src === 'T' ? rsP : stP;
    const adjP = src === 'T' ? stP : rsP;

    const fr = (n: number, d: number) => `\\frac{${n}}{${d}}`;

    // Figure drawn to scale: S bottom left (right angle), R above S, T right of S.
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
    const mk = Math.min(14, V / 4, H / 4);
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
        reason: `$${fr(adjP, oppP)}$ is the ratio of the adjacent leg to the opposite leg, $\\frac{${adjName}}{${oppName}}$, which is $\\tan ${otherTarget}$, the reciprocal of $\\tan ${target}$`
      },
      {
        text: `$${fr(oppP, h)}$`,
        isCorrect: false,
        reason: `$${fr(oppP, h)}$ is the ratio of the opposite leg to the hypotenuse, $\\frac{${oppName}}{TR}$, which is $\\sin ${target}$, not $\\tan ${target}$`
      },
      {
        text: `$${fr(adjP, h)}$`,
        isCorrect: false,
        reason: `$${fr(adjP, h)}$ is the ratio of the adjacent leg to the hypotenuse, $\\frac{${adjName}}{TR}$, which is $\\cos ${target}$, not $\\tan ${target}$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In the right triangle $RST$ shown, $RS = ${RS}$, $ST = ${ST}$, and $TR = ${TR}$. Triangle $UVW$ (not shown) is similar to triangle $RST$, where vertex $U$ corresponds to vertex $R$, vertex $V$ corresponds to vertex $S$, and vertex $W$ corresponds to vertex $T$. What is the value of $\\tan ${target}$?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since triangle $UVW$ is similar to triangle $RST$ and vertex $${target}$ corresponds to vertex $${src}$, angle $${target}$ is congruent to angle $${src}$, so $\\tan ${target} = \\tan ${src}$. In right triangle $RST$, the right angle is at $S$. The tangent of an acute angle is the length of the leg opposite the angle divided by the length of the leg adjacent to the angle. For angle $${src}$, the opposite leg is $${oppName} = ${oppLen}$ and the adjacent leg is $${adjName} = ${adjLen}$, so $\\tan ${src} = ${fr(oppLen, adjLen)}$. Dividing the numerator and denominator by ${k} gives $${fr(oppP, adjP)}$. Therefore, $\\tan ${target} = ${fr(oppP, adjP)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

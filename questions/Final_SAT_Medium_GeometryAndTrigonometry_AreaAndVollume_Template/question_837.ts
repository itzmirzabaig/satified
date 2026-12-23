import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 837
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 473, formula with k³]
 * - Difficulty factors: [Volume formula manipulation, cube root calculation]
 * - Distractor patterns: [A: small value, B: cube root miscalc, C: close miscalc]
 * - Constraints: [Should produce clean decimal or specific value]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1308): the stem said "pictured above" but there was no figure, the volume was rounded yet
// the answer was shown as exact ("9.00"), the wrong choices were k/4, 0.77k and 0.78k (no real slips)
// with reasons like "a minor calculation error", numbers sat outside math, and every draw asked for k.
// Now a to scale figure of the glass (height k, top diameter k, bottom diameter k/2, which give
// V = 7πk³/48 as a frustum) is drawn in currentColor, the stem asks which choice is closest, it asks
// for k or for the bottom diameter, and each wrong choice is a real slip whose reason names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
const r1 = (x: number) => Math.round(x * 10) / 10;
const t1 = (x: number) => r1(x).toFixed(1);
const t2 = (x: number) => (Math.round(x * 100) / 100).toFixed(2);

// To scale: 160 px stands for k, so the top is 160 wide, the glass is 160 tall, the bottom is 80 wide.
const glassFigure = (): string => {
  const cx = 150, yT = 50, yB = 210, rT = 80, rB = 40, eT = 14, eB = 7;
  const s = 'stroke="currentColor" fill="none"';
  return `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 300 262" style="width:100%;height:auto;display:block;color:inherit;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">` +
    // rim of the glass (full ellipse) and its sides
    `<ellipse cx="${cx}" cy="${yT}" rx="${rT}" ry="${eT}" ${s} stroke-width="2"/>` +
    `<line x1="${cx - rT}" y1="${yT}" x2="${cx - rB}" y2="${yB}" ${s} stroke-width="2"/>` +
    `<line x1="${cx + rT}" y1="${yT}" x2="${cx + rB}" y2="${yB}" ${s} stroke-width="2"/>` +
    // bottom: front arc solid, back arc dashed
    `<path d="M ${cx - rB} ${yB} A ${rB} ${eB} 0 0 0 ${cx + rB} ${yB}" ${s} stroke-width="2"/>` +
    `<path d="M ${cx - rB} ${yB} A ${rB} ${eB} 0 0 1 ${cx + rB} ${yB}" ${s} stroke-width="1.5" stroke-dasharray="4 3"/>` +
    // diameters
    `<line x1="${cx - rT}" y1="${yT}" x2="${cx + rT}" y2="${yT}" ${s} stroke-width="1.2" stroke-dasharray="5 4"/>` +
    `<line x1="${cx - rB}" y1="${yB}" x2="${cx + rB}" y2="${yB}" ${s} stroke-width="1.2" stroke-dasharray="5 4"/>` +
    `<text x="${cx}" y="27" text-anchor="middle" font-size="18" font-style="italic" fill="currentColor">k</text>` +
    // bottom label: k over 2
    `<text x="${cx}" y="238" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">k</text>` +
    `<line x1="${cx - 7}" y1="243" x2="${cx + 7}" y2="243" stroke="currentColor" stroke-width="1.2"/>` +
    `<text x="${cx}" y="258" text-anchor="middle" font-size="16" fill="currentColor">2</text>` +
    // height dimension line at the right
    `<line x1="258" y1="${yT}" x2="258" y2="${yB}" ${s} stroke-width="1.2"/>` +
    `<line x1="251" y1="${yT}" x2="265" y2="${yT}" ${s} stroke-width="1.2"/>` +
    `<line x1="251" y1="${yB}" x2="265" y2="${yB}" ${s} stroke-width="1.2"/>` +
    `<text x="272" y="${(yT + yB) / 2 + 6}" font-size="18" font-style="italic" fill="currentColor">k</text>` +
    `</svg></div>`;
};

export const generator_837 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const askBottom = getRandomInt(0, 1) === 1;
    let volume = 0, kCubed = 0, k = 0, kShown = 0;
    // Redraw until the rounded k^3 shown in the explanation leads to the same rounded k and k/2,
    do {
      const kStart = getRandomInt(80, 120) / 10; // glass between 8 and 12 cm tall
      volume = Math.round((7 * Math.PI * kStart ** 3) / 48);
      kCubed = (48 * volume) / (7 * Math.PI);
      k = Math.cbrt(kCubed);
      kShown = Math.cbrt(Math.round(kCubed));
    } while (t2(k) !== t2(kShown) || t2(k / 2) !== t2(kShown / 2) ||
      // and the two decimal value shown rounds to the same tenth as the answer (no 10.25 vs 10.2)
      t1(Number(t2(k))) !== t1(k) || t1(Number(t2(k / 2))) !== t1(k / 2));

    const noPi = Math.cbrt((48 * volume) / 7);              // forgot to divide by pi
    const sqrtK = Math.sqrt(kCubed);                         // square root instead of cube root
    const flipped = Math.cbrt((7 * Math.PI * volume) / 48);  // multiplied by 7pi/48 instead of dividing

    const target = askBottom ? k / 2 : k;
    let optionsData;
    if (askBottom) {
      optionsData = [
        { text: `$${t1(k / 2)}$`, isCorrect: true, reason: '' },
        { text: `$${t1(k)}$`, isCorrect: false,
          reason: `$${t1(k)}$ is the value of $k$, which is the diameter of the top of the glass, but the bottom diameter is $\\frac{k}{2}$` },
        { text: `$${t1(k / 4)}$`, isCorrect: false,
          reason: `$${t1(k / 4)}$ is $\\frac{k}{4}$, the radius of the bottom of the glass, not its diameter` },
        { text: `$${t1(noPi / 2)}$`, isCorrect: false,
          reason: `$${t1(noPi / 2)}$ comes from solving $k^3 = \\frac{48(${volume})}{7}$, which leaves out $\\pi$, and then halving` }
      ];
    } else {
      optionsData = [
        { text: `$${t1(k)}$`, isCorrect: true, reason: '' },
        { text: `$${t1(noPi)}$`, isCorrect: false,
          reason: `$${t1(noPi)}$ is $\\sqrt[3]{\\frac{48(${volume})}{7}}$, which leaves out $\\pi$ when solving for $k^3$` },
        { text: `$${t1(sqrtK)}$`, isCorrect: false,
          reason: `$${t1(sqrtK)}$ is the square root of $k^3 \\approx ${fmt(Math.round(kCubed))}$, but $k$ is the cube root` },
        { text: `$${t1(flipped)}$`, isCorrect: false,
          reason: `$${t1(flipped)}$ comes from multiplying $${volume}$ by $\\frac{7\\pi}{48}$ instead of dividing by it, which gives $k^3 \\approx ${fmt(Math.round((7 * Math.PI * volume) / 48))}$` }
      ];
    }
    // For k between 8 and 12 the values are far apart (k, 1.46k, k^1.5, 0.59k and
    // k/2, k, k/4, 0.73k), so they are always distinct to the nearest tenth.

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solveK = `Set the volume formula equal to $${volume}$: $${volume} = \\frac{7\\pi k^3}{48}$. Multiplying both sides by $\\frac{48}{7\\pi}$ gives $k^3 = \\frac{48(${volume})}{7\\pi} \\approx ${fmt(Math.round(kCubed))}$. Taking the cube root of both sides gives $k \\approx ${t2(k)}$.`;
    const finish = askBottom
      ? ` The figure shows that the diameter of the bottom of the glass is $\\frac{k}{2}$, so the bottom diameter is about $\\frac{${t2(k)}}{2} \\approx ${t2(target)}$, or about $${t1(target)}$ centimeters.`
      : ` So the value of $k$ is closest to $${t1(target)}$.`;
    const explanation = `Choice ${correctOption.letter} is correct. ${solveK}${finish} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    const ask = askBottom
      ? 'Which of the following is closest to the diameter, in centimeters, of the bottom of the glass?'
      : 'Which of the following is closest to the value of $k$?';

    return {
      questionText: `The figure shows a glass, with its dimensions in centimeters given in terms of $k$. The glass can hold a maximum volume of ${volume} cubic centimeters. The volume $V$, in cubic centimeters, of the glass is given by the formula $V = \\frac{7\\pi k^3}{48}$. ${ask}`,
      figureCode: glassFigure(),
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

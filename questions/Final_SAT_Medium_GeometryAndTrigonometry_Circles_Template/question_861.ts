import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 861
 *
 * ANALYSIS:
 * - Skill: Circle Geometry (Arc Lengths, Vertical Angles)
 * - Issue Fixed:
 *   1. Invisible circle in SVG (radius was calculated as 0).
 *   2. LaTeX rendering issues ("pi" and "overline" appearing as text).
 * - Logic:
 *   - Arc PS = k * Arc PQ, and arc PQ + arc QR is a semicircle.
 *   - Arc QR = Arc PS and Arc RS = Arc PQ (vertical central angles).
 */

// Fixed (Q1332): the explanation used markdown (bold, numbered list) and display math instead of
// the "Choice X is correct" format, and no wrong choice had a reason; one wrong choice (two thirds
// of the circumference) was explained by nothing; it always used "twice" and always asked for arc
// QR; the figure wrapper was not the standard one. Now the ratio k (2 to 5) and the asked arc (QR
// or RS) vary, the figure is drawn to the true arc measures for that k, the explanation is plain
// typeset steps, and each wrong choice is a real slip (stopping at arc PQ, the semicircle, or
// using the whole circumference instead of half) with a reason naming its value.

const RATIO_WORD: Record<number, string> = { 2: 'twice', 3: 'three times', 4: 'four times', 5: 'five times' };

export const generator_861 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Values. Arc PQ = x and arc PS = kx, with x + kx = C/2, so C must be a multiple of
    // 2(k + 1) for x to be a whole multiple of pi.
    // Asking for arc RS (= x) needs k >= 3, because with k = 2 the "whole circumference" slip (2x)
    // would equal arc PS (kx).
    const askRS = Math.random() < 0.5;
    const k = askRS ? getRandomElement([3, 4, 5]) : getRandomElement([2, 3, 4, 5]);
    const unit = 2 * (k + 1);
    const m = getRandomInt(Math.ceil(36 / unit), Math.floor(240 / unit));
    const C = unit * m;        // circumference is C*pi
    const half = C / 2;        // (k + 1) * m
    const x = m;               // arc PQ = arc RS
    const kx = k * m;          // arc PS = arc QR
    const asked = askRS ? 'RS' : 'QR';
    const ans = askRS ? x : kx;
    const slipWhole = 2 * ans; // x + kx set equal to C instead of C/2 doubles every arc

    // STEP 2: Figure drawn to scale. P at 0 deg, Q at theta, R at 180 deg, S at 180 + theta, where
    // theta = 180/(k + 1) is the measure of arc PQ; then arc PS = 180 - theta = k * theta.
    const theta = 180 / (k + 1);
    const W = 300, H = 300, cx = 150, cy = 150, r = 105;
    const rad = (deg: number) => (deg * Math.PI) / 180;
    const pt = (deg: number, rr = r) => [cx + rr * Math.cos(rad(deg)), cy - rr * Math.sin(rad(deg))];
    const f = (v: number) => v.toFixed(1);
    const [px, py] = pt(0), [qx, qy] = pt(theta), [rx, ry] = pt(180), [sx, sy] = pt(180 + theta);
    const label = (deg: number, txt: string) => {
      const [lx, ly] = pt(deg, r + 18);
      return `<text x="${f(lx)}" y="${f(ly + 6)}" text-anchor="middle" font-size="17" font-style="italic" fill="currentColor">${txt}</text>`;
    };
    // O's label sits inside angle QOR, on its bisector, away from both diameters.
    const [ox, oy] = pt(90 + theta / 2, 18);
    const dot = (a: number, b: number) => `<circle cx="${f(a)}" cy="${f(b)}" r="3.5" fill="currentColor"/>`;
    const svgContent =
      `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:300px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${f(px)}" y1="${f(py)}" x2="${f(rx)}" y2="${f(ry)}" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${f(qx)}" y1="${f(qy)}" x2="${f(sx)}" y2="${f(sy)}" stroke="currentColor" stroke-width="2"/>` +
      dot(px, py) + dot(qx, qy) + dot(rx, ry) + dot(sx, sy) + dot(cx, cy) +
      label(0, 'P') + label(theta, 'Q') + label(180, 'R') + label(180 + theta, 'S') +
      `<text x="${f(ox)}" y="${f(oy + 6)}" text-anchor="middle" font-size="17" font-style="italic" fill="currentColor">O</text>` +
      `</svg></div>`;

    // STEP 3: Options. Values x, kx, (k+1)x and 2*ans are distinct for the k allowed above.
    const optionsData = askRS
      ? [
          { text: `$${x}\\pi$`, isCorrect: true, reason: '' },
          { text: `$${kx}\\pi$`, isCorrect: false,
            reason: `$${kx}\\pi$ is the length of arc $PS$, which equals arc $QR$, not arc $RS$` },
          { text: `$${half}\\pi$`, isCorrect: false,
            reason: `$${half}\\pi$ is half the circumference, the length of the semicircle from $P$ to $R$, not the length of arc $RS$` },
          { text: `$${slipWhole}\\pi$`, isCorrect: false,
            reason: `$${slipWhole}\\pi$ results from setting the sum of the lengths of arcs $PQ$ and $PS$ equal to the whole circumference, $${C}\\pi$, instead of half of it` }
        ]
      : [
          { text: `$${kx}\\pi$`, isCorrect: true, reason: '' },
          { text: `$${x}\\pi$`, isCorrect: false,
            reason: `$${x}\\pi$ is the length of arc $PQ$, not arc $QR$, which is ${RATIO_WORD[k]} as long` },
          { text: `$${half}\\pi$`, isCorrect: false,
            reason: `$${half}\\pi$ is half the circumference, the length of the semicircle from $P$ to $R$, not the length of arc $QR$` },
          { text: `$${slipWhole}\\pi$`, isCorrect: false,
            reason: `$${slipWhole}\\pi$ results from setting the sum of the lengths of arcs $PQ$ and $PS$ equal to the whole circumference, $${C}\\pi$, instead of half of it` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation
    const finish = askRS
      ? `Arc $RS$ has the same length as arc $PQ$, so the length of arc $RS$ is $${x}\\pi$.`
      : `Arc $QR$ has the same length as arc $PS$, so the length of arc $QR$ is $${k}(${x}\\pi) = ${kx}\\pi$.`;
    const explanation =
      `Choice ${correctOption.letter} is correct. Diameters $\\overline{PR}$ and $\\overline{QS}$ meet at the center $O$, so $\\angle POS$ and $\\angle QOR$ are vertical angles with equal measures, and so are $\\angle POQ$ and $\\angle ROS$. ` +
      `Equal central angles cut off arcs of equal length, so arc $QR$ has the same length as arc $PS$, and arc $RS$ has the same length as arc $PQ$. ` +
      `Arcs $PQ$ and $QR$ together form the semicircle from $P$ to $R$, so their lengths add to half the circumference, $\\frac{1}{2}(${C}\\pi) = ${half}\\pi$. ` +
      `Let $x$ be the length of arc $PQ$. Then the length of arc $PS$, and so of arc $QR$, is $${k}x$. ` +
      `So $x + ${k}x = ${half}\\pi$, which gives $${k + 1}x = ${half}\\pi$ and $x = ${x}\\pi$. ` +
      `${finish} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `The circle shown has center $O$, circumference $${C}\\pi$, and diameters $\\overline{PR}$ and $\\overline{QS}$. The length of arc $PS$ is ${RATIO_WORD[k]} the length of arc $PQ$. What is the length of arc $${asked}$?`,
      figureCode: svgContent,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

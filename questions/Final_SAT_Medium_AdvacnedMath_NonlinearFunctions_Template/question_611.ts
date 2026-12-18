import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 611
 *
 * ORIGINAL ANALYSIS:
 * - Type: Graph interpretation - ratio of values
 * - Number ranges: Quadratic growth from (0,6) to (1,9)
 * - Difficulty: Medium - reading graph points and calculating ratio
 * - Figure: Mafs graph with points (0,6) and (1,9)
 * - Distractor patterns: Wrong point selection, ratio inversion
 *
 * FIXED (figure was axes + two dots, no graph — same as Q602): the curve
 * was never drawn, so the "read off the graph" question had nothing to
 * read. Now draws the exponential curve y = c·ratio^x through both marked
 * points (0, c) and (1, yAt1).
 *
 * FIXED again: the stem said 0 <= x <= 5 but the curve shot out of the top of the
 * figure after about x = 1.5 (clipped), the axes had no x and y labels, and the wrong
 * choices were half, double and ratio + 1 ("underestimates the ratio"), which are not
 * student slips. Now the domain is 0 <= x <= 2 and the whole curve fits, with labeled
 * axes and light grid lines at every labeled value, and each wrong choice is a real slip:
 * the inverted ratio, the 2 year ratio (x = 2 against x = 0), or the increase in
 * thousands read as a multiple. A redraw loop keeps all four values distinct.
 */

export const generator_611 = {
  metadata: {
    id: "611",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Clean decimal without trailing zeros (3.0 -> "3", 1.5625 -> "1.5625").
    const fmt = (n: number) => Number(n.toFixed(4)).toString();

    // Choose the ratio first, then an intercept c that makes y at x = 1 a whole number.
    // Ratios 1.25, 2, 2.5 have terminating reciprocals (0.8, 0.5, 0.4).
    let ratioValue = 2, c = 4, yAt1 = 8, yAt2 = 16, inv = 0.5, sq = 4, diff = 4;
    for (let tries = 0; tries < 100; tries++) {
      ratioValue = getRandomElement([1.25, 2, 2.5]);
      c = getRandomElement([4, 6, 8, 12]);
      yAt1 = c * ratioValue;
      if (!Number.isInteger(yAt1)) continue;
      yAt2 = yAt1 * ratioValue;
      inv = 1 / ratioValue;
      sq = ratioValue * ratioValue;
      diff = yAt1 - c;
      const vals = [ratioValue, inv, sq, diff].map(fmt);
      if (diff !== 1 && new Set(vals).size === 4) break;
    }

    // ---- Figure: exponential growth y = c * ratio^x for 0 <= x <= 2 ----
    // Grid step: the smallest step that divides both c and yAt1 (so both marked points sit on
    // labeled lines) and keeps the y-axis to at most 14 labels.
    let yStep = 1;
    for (const s of [1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20]) {
      if (c % s === 0 && yAt1 % s === 0 && Math.ceil((yAt2 * 1.05) / s) <= 14) { yStep = s; break; }
    }
    const yTop = Math.ceil((yAt2 * 1.05) / yStep) * yStep;

    const W = 460, H = 320, PL = 50, PR = 30, PT = 25, PB = 40;
    const xmin = -0.25, xmax = 2.35, ymin = -yStep * 0.4, ymax = yTop + yStep * 0.6;
    const mx = (x: number) => PL + (x - xmin) / (xmax - xmin) * (W - PL - PR);
    const my = (y: number) => H - PB - (y - ymin) / (ymax - ymin) * (H - PT - PB);

    const f = (x: number) => c * Math.pow(ratioValue, x);
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) {
      const x = (2 * i) / 60;
      pts.push(`${mx(x).toFixed(1)},${my(f(x)).toFixed(1)}`);
    }
    const curve = `<polyline points="${pts.join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;

    let grid = '';
    let ticks = '';
    for (let y = yStep; y <= yTop; y += yStep) {
      grid += `<line x1="${mx(0)}" y1="${my(y).toFixed(1)}" x2="${mx(xmax - 0.1).toFixed(1)}" y2="${my(y).toFixed(1)}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1"/>`;
      ticks += `<line x1="${mx(0) - 4}" y1="${my(y).toFixed(1)}" x2="${mx(0)}" y2="${my(y).toFixed(1)}" stroke="currentColor" stroke-width="1"/>`;
      ticks += `<text x="${mx(0) - 8}" y="${(my(y) + 4).toFixed(1)}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`;
    }
    for (let x = 1; x <= 2; x++) {
      grid += `<line x1="${mx(x).toFixed(1)}" y1="${my(0).toFixed(1)}" x2="${mx(x).toFixed(1)}" y2="${my(yTop).toFixed(1)}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1"/>`;
      ticks += `<line x1="${mx(x).toFixed(1)}" y1="${my(0)}" x2="${mx(x).toFixed(1)}" y2="${my(0) + 4}" stroke="currentColor" stroke-width="1"/>`;
      ticks += `<text x="${mx(x).toFixed(1)}" y="${(my(0) + 18).toFixed(1)}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
    }
    ticks += `<text x="${mx(0) - 8}" y="${(my(0) + 16).toFixed(1)}" text-anchor="end" font-size="12" fill="currentColor">0</text>`;

    const axes =
      `<line x1="${mx(0)}" y1="${my(0).toFixed(1)}" x2="${mx(xmax).toFixed(1)}" y2="${my(0).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${mx(0)}" y1="${my(0).toFixed(1)}" x2="${mx(0)}" y2="${my(ymax).toFixed(1)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${(mx(xmax) + 6).toFixed(1)}" y="${(my(0) + 4).toFixed(1)}" font-size="14" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${mx(0)}" y="${(my(ymax) - 6).toFixed(1)}" text-anchor="middle" font-size="14" font-style="italic" fill="currentColor">y</text>`;

    // The two read-off points, marked.
    const dot0 = `<circle cx="${mx(0)}" cy="${my(c).toFixed(1)}" r="4.5" fill="#2563eb"/>`;
    const dot1 = `<circle cx="${mx(1).toFixed(1)}" cy="${my(yAt1).toFixed(1)}" r="4.5" fill="#2563eb"/>`;

    const mafsCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      grid + axes + ticks + curve + dot0 + dot1 + `</svg></div>`;

    const ratio = fmt(ratioValue);
    const invS = fmt(inv);
    const sqS = fmt(sq);
    const diffS = fmt(diff);
    const yAt2S = fmt(yAt2);
    const sentence = (k: string) => `The estimated population at $x=1$ is ${k} times the estimated population at $x=0$.`;

    const questionText = `The graph gives the estimated population $y$, in thousands, of a town $x$ years since 2003, where $0 \\leq x \\leq 2$. Which of the following best describes the increase in the estimated population from $x = 0$ to $x = 1$?`;

    const optionsData = [
      { text: sentence(ratio), isCorrect: true, reason: '' },
      { text: sentence(invS), isCorrect: false, reason: `${invS} is $${c} \\div ${yAt1}$, the population at $x=0$ divided by the population at $x=1$, which inverts the comparison` },
      { text: sentence(sqS), isCorrect: false, reason: `${sqS} is $${yAt2S} \\div ${c}$, the population at $x=2$ divided by the population at $x=0$, which compares 2 years of growth instead of 1` },
      { text: sentence(diffS), isCorrect: false, reason: `${diffS} is $${yAt1} - ${c}$, the increase in thousands of people, not the number of times the population was multiplied` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctAnswer = correctOption.text;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The graph passes through the points $(0, ${c})$ and $(1, ${yAt1})$, so the estimated population is ${c} thousand at $x=0$ and ${yAt1} thousand at $x=1$. Dividing gives $${yAt1} \\div ${c} = ${ratio}$, so the estimated population at $x=1$ is ${ratio} times the estimated population at $x=0$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

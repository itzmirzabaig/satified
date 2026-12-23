import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 997
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 1-5 feet, y: 2-17 feet, slope: ~3.3, intercept: ~0.82]
 * - Difficulty factors: [Identifying line of best fit equation from scatterplot]
 * - Distractor patterns: [A (swapped m and b), B (wrong sign on intercept), C (correct), D (swapped and wrong)]
 * - Constraints: [Positive slope ~3.3, positive intercept ~0.8]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with positive trend]
 *
 * REVIEW FIX: before, the stem said "scatterplot above", the noise was biased
 * upward (most dots sat above the drawn line) and points over 20 feet were
 * dropped, so fewer than twenty dots could show; high jumps of 1 foot are not
 * believable; y ticks were labeled at every foot and crowded; numbers printed
 * with trailing zeros (3.00x + 1.20); one wrong choice (y = 3.30x - 3.30) was
 * not a real slip; and the explanation only restated the answer. Now high jumps
 * are 3 to 5.5 feet, twenty dots at distinct heights scatter evenly around the
 * line, ticks are every 4 feet, numbers print without trailing zeros, the wrong
 * choices are swapped slope and intercept, run over rise, and a negative slope,
 * and the explanation finds the slope from two points on the line.
 */

export const generator_997 = {
  metadata: {
    id: "997",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Line parameters in tenths (exact arithmetic)
    const s10 = getRandomInt(28, 38);        // slope 2.8 to 3.8
    let b10 = getRandomInt(5, 12);           // intercept 0.5 to 1.2
    if (b10 === 10) b10 = 9;                 // never 1.0, so no "1x" in the swapped choice
    const num = (tenths: number) => String(tenths / 10); // 3.3, 3, 0.8 (no trailing zeros)
    const S = num(s10), Bv = num(b10);

    // STEP 2: Twenty students at distinct high jump heights 3.0 to 5.5 feet,
    // with symmetric noise so the line really is a best fit.
    const heights = shuffle(Array.from({ length: 26 }, (_, i) => 30 + i)).slice(0, 20).sort((a, b) => a - b);
    const points = heights.map(h => {
      const yTenths = s10 * h / 10 + b10 + getRandomInt(-15, 15);
      return { x: h / 10, y: Math.round(yTenths) / 10 };
    });

    // STEP 3: Hand made SVG, x from 0 to 6, y from 0 to 24
    const W = 460, H = 330, L = 50, R = 18, T = 14, Bm = 48;
    const xMax = 6, yMax = 24;
    const sx = (x: number) => L + (x / xMax) * (W - L - R);
    const sy = (y: number) => H - Bm - (y / yMax) * (H - T - Bm);
    let s = '';
    for (let y = 2; y <= yMax; y += 2) {
      s += `<line x1="${L}" y1="${sy(y)}" x2="${W - R}" y2="${sy(y)}" stroke="currentColor" stroke-width="0.5" opacity="${y % 4 === 0 ? 0.3 : 0.15}"/>`;
      if (y % 4 === 0) s += `<text x="${L - 6}" y="${sy(y) + 4}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
    }
    for (let x = 1; x <= xMax; x++) {
      s += `<line x1="${sx(x)}" y1="${T}" x2="${sx(x)}" y2="${H - Bm}" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>`;
    }
    for (let x = 0; x <= xMax; x++) {
      s += `<text x="${sx(x)}" y="${H - Bm + 16}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
    }
    s += `<text x="${L - 6}" y="${H - Bm + 4}" text-anchor="end" font-size="11" fill="currentColor">0</text>`;
    s += `<line x1="${L}" y1="${H - Bm}" x2="${W - R}" y2="${H - Bm}" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - Bm}" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">x</text>`;
    s += `<text x="14" y="${(T + H - Bm) / 2}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>`;
    s += `<line x1="${sx(0)}" y1="${sy(b10 / 10)}" x2="${sx(xMax)}" y2="${sy((s10 * xMax + b10) / 10)}" stroke="currentColor" stroke-width="2"/>`;
    s += points.map(p => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="4" fill="currentColor"/>`).join('');
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${s}</svg></div>`;

    // STEP 4: Options. Slopes in the choices: S (2.8 to 3.8), Bv (0.5 to 1.2),
    // about 1/S (0.26 to 0.36) and -S, so all four are distinct.
    const inv = String(parseFloat((10 / s10).toFixed(2)));
    const y3 = num(3 * s10 + b10), y5 = num(5 * s10 + b10);
    const correctEquation = `$y = ${S}x + ${Bv}$`;
    const optionsData = [
      { text: correctEquation, isCorrect: true, reason: '' },
      { text: `$y = ${Bv}x + ${S}$`, isCorrect: false,
        reason: `it swaps the slope and the $y$-intercept; its line rises only ${Bv} feet for each foot of $x$, so at $x = 3$ it gives $y = ${num(3 * b10 + s10)}$, far below the data` },
      { text: `$y = ${inv}x + ${Bv}$`, isCorrect: false,
        reason: `its slope, ${inv}, is about $\\frac{1}{${S}}$, the change in $x$ divided by the change in $y$ (run over rise) instead of the change in $y$ divided by the change in $x$` },
      { text: `$y = -${S}x + ${Bv}$`, isCorrect: false,
        reason: `its slope is negative, so its line falls as $x$ increases, but the data rise from left to right` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: "Each point in the scatterplot represents the height $x$, in feet, that a student cleared in the high jump and the distance $y$, in feet, of that student's long jump, for a group of 20 students. A line of best fit for the data is also shown. The graph of which of the following equations is a line that most closely fits the data?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctEquation,
      explanation: `Choice ${correctOption.letter} is correct. The data rise from left to right, so the line of best fit has a positive slope. The line passes through about $(3, ${y3})$ and $(5, ${y5})$, so its slope is about $\\frac{${y5} - ${y3}}{5 - 3} = ${S}$. The line meets the $y$-axis at about $y = ${Bv}$. The equation ${correctEquation} has this slope and $y$-intercept, and substituting $x = 3$ gives $y = ${S}(3) + ${Bv} = ${y3}$, which matches the line. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

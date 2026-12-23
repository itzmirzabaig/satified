import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 996
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 0-5, y: 16000-40000, slope: ~4680, intercept: ~16090]
 * - Difficulty factors: [Identifying equation from line with scaled y-axis]
 * - Distractor patterns: [A (correct), B (swapped coefficients), C (wrong slope), D (swapped and wrong)]
 * - Constraints: [y-intercept ~16000, slope ~4700]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Line with scaled y-axis labels]
 *
 * REVIEW FIX: before, the figure showed only two dots and no line or data even
 * though the stem asks about "the line of best fit shown", its axis ticks read
 * 14001, 18668, 23335 with no commas and no axis names, n and t were never
 * defined, two wrong choices used a made up "doubled slope", and numbers in math
 * had bare commas. Now the stem defines n and t in one of three contexts, the
 * figure is a hand made scatterplot with a drawn line of best fit, ticks every
 * 10,000 and named axes, and the wrong choices are real slips (swapped values,
 * total rise over 5 years not divided by 5, negative slope).
 */

export const generator_996 = {
  metadata: {
    id: "996",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Context and line parameters
    const contexts = [
      { what: 'the number of visitors, $n$, to a science museum in the year $t$ years after 2015' },
      { what: 'the number of subscribers, $n$, to an online newsletter $t$ years after 2018' },
      { what: 'the number of people, $n$, who hold a library card in a city $t$ years after 2012' }
    ];
    const ctx = contexts[getRandomInt(0, contexts.length - 1)];
    const intercept = getRandomInt(150, 170) * 100; // 15,000 to 17,000
    const slope = getRandomInt(450, 490) * 10;      // 4,500 to 4,900 per year

    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    // STEP 2: Data scattered around the line, t = 0, 0.5, ..., 6
    const points: { t: number; n: number }[] = [];
    for (let k = 0; k <= 12; k++) {
      const t = k / 2;
      const n = intercept + slope * t + getRandomInt(-20, 20) * 100;
      points.push({ t, n });
    }

    // STEP 3: Hand made SVG drawn to true proportions
    const W = 460, H = 320, L = 66, R = 18, T = 16, B = 48;
    const tMax = 6, nMax = 50000;
    const sx = (t: number) => L + (t / tMax) * (W - L - R);
    const sy = (n: number) => H - B - (n / nMax) * (H - T - B);
    let s = '';
    for (let n = 10000; n <= nMax; n += 10000) {
      s += `<line x1="${L}" y1="${sy(n)}" x2="${W - R}" y2="${sy(n)}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
      s += `<text x="${L - 6}" y="${sy(n) + 4}" text-anchor="end" font-size="11" fill="currentColor">${fmt(n)}</text>`;
    }
    for (let t = 1; t <= tMax; t++) {
      s += `<line x1="${sx(t)}" y1="${T}" x2="${sx(t)}" y2="${H - B}" stroke="currentColor" stroke-width="0.5" opacity="0.25"/>`;
    }
    for (let t = 0; t <= tMax; t++) {
      s += `<text x="${sx(t)}" y="${H - B + 16}" text-anchor="middle" font-size="11" fill="currentColor">${t}</text>`;
    }
    s += `<text x="${L - 6}" y="${H - B + 4}" text-anchor="end" font-size="11" fill="currentColor">0</text>`;
    s += `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<text x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">t</text>`;
    s += `<text x="16" y="${(T + H - B) / 2}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">n</text>`;
    s += `<line x1="${sx(0)}" y1="${sy(intercept)}" x2="${sx(tMax)}" y2="${sy(intercept + slope * tMax)}" stroke="currentColor" stroke-width="2"/>`;
    s += points.map(p => `<circle cx="${sx(p.t)}" cy="${sy(p.n)}" r="4" fill="currentColor"/>`).join('');
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${s}</svg></div>`;

    // STEP 4: Options (all distinct: slope < 5,000 < intercept, and 5*slope > slope)
    const rise5 = slope * 5;
    const correctEquation = `$n = ${tex(intercept)} + ${tex(slope)}t$`;
    const optionsData = [
      { text: correctEquation, isCorrect: true, reason: '' },
      { text: `$n = ${tex(slope)} + ${tex(intercept)}t$`, isCorrect: false,
        reason: `it swaps the two values: its line would start near ${fmt(slope)} and rise ${fmt(intercept)} each year, far steeper than the line shown` },
      { text: `$n = ${tex(intercept)} + ${tex(rise5)}t$`, isCorrect: false,
        reason: `${fmt(rise5)} is the rise of the line over all 5 years from $t = 0$ to $t = 5$; it was not divided by 5 to get the rise per year` },
      { text: `$n = ${tex(intercept)} - ${tex(slope)}t$`, isCorrect: false,
        reason: `its slope, $-${tex(slope)}$, is negative, so its line would fall as $t$ increases, but the line shown rises` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // Estimates a student reads from the graph (nearest 1,000)
    const r0 = Math.round(intercept / 1000) * 1000;
    const r5 = Math.round((intercept + rise5) / 1000) * 1000;
    const est = (r5 - r0) / 5;

    return {
      questionText: `The scatterplot shows ${ctx.what}, along with a line of best fit for the data. Which of the following could be an equation of the line of best fit shown?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctEquation,
      explanation: `Choice ${correctOption.letter} is correct. The line of best fit meets the vertical axis at about $n = ${tex(r0)}$, so the constant term of its equation is about ${fmt(r0)}. At $t = 5$, the line is at about $n = ${tex(r5)}$, so it rises about $${tex(r5)} - ${tex(r0)} = ${tex(r5 - r0)}$ over 5 years. Its slope is about $\\frac{${tex(r5 - r0)}}{5} = ${tex(est)}$ per year. The equation ${correctEquation} has a constant term near ${fmt(r0)} and a positive slope near ${fmt(est)}, so it could be an equation of the line. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

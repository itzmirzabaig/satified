import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 914
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [units sold: represented in histograms]
 * - Difficulty factors: [Comparing standard deviation from histogram shape]
 * - Distractor patterns: [Confusing center with spread, thinking wider range = higher std dev]
 * - Constraints: [Tighter cluster = lower std dev regardless of position]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Mafs Histogram]
 */

export const generator_914 = {
  metadata: {
    id: "914",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, company A was always the tight distribution (the answer
    // was always "A less than B"), the histograms had no vertical axis title
    // and no counts other than 0 and the maximum, so it was never said what
    // the bars counted; the bins were labeled with hyphenated ranges such as
    // "0-10"; and the wrong choice reasons named no slip ("the distributions
    // clearly have different spreads"). Now the tight company is random, the
    // bars count weeks out of the same number of weeks for both companies,
    // the axes have tick labels at the bin edges and a "Number of weeks"
    // title, and each wrong choice names the misreading behind it.
    const binEdges = [0, 10, 20, 30, 40, 50];
    const binMids = [5, 15, 25, 35, 45];

    // Standard deviation of a frequency distribution over binMids.
    const freqStdDev = (freqs: number[]): number => {
      const n = freqs.reduce((a, b) => a + b, 0);
      const mean = freqs.reduce((s, f, i) => s + f * binMids[i], 0) / n;
      const variance =
        freqs.reduce((s, f, i) => s + f * (binMids[i] - mean) ** 2, 0) / n;
      return Math.sqrt(variance);
    };
    const sum = (a: number[]) => a.reduce((s, v) => s + v, 0);

    let tight: number[] = [];
    let wide: number[] = [];
    let tries = 0;
    do {
      // Tight: tall in the middle, short at the edges.
      tight = [
        getRandomInt(1, 3),
        getRandomInt(6, 9),
        getRandomInt(12, 16),
        getRandomInt(6, 9),
        getRandomInt(1, 3)
      ];
      // Wide: taller at the edges than in the middle.
      wide = [
        getRandomInt(10, 14),
        getRandomInt(6, 9),
        getRandomInt(2, 4),
        getRandomInt(6, 9),
        getRandomInt(10, 14)
      ];
      tries++;
      // Same number of weeks for both companies, and a clear spread gap.
    } while (
      tries < 3000 &&
      (sum(tight) !== sum(wide) || freqStdDev(wide) - freqStdDev(tight) < 3)
    );
    if (sum(tight) !== sum(wide) || freqStdDev(wide) - freqStdDev(tight) < 3) {
      tight = [2, 8, 16, 8, 2];
      wide = [11, 6, 2, 6, 11];
    }
    const weeks = sum(tight);

    // Which company has the tight distribution changes from draw to draw.
    const aIsTight = Math.random() < 0.5;
    const freqsA = aIsTight ? tight : wide;
    const freqsB = aIsTight ? wide : tight;
    const tightName = aIsTight ? 'company A' : 'company B';
    const wideName = aIsTight ? 'company B' : 'company A';

    // STEP 2: Build two side-by-side histograms as plain SVG bars.
    const maxFreq = Math.max(...freqsA, ...freqsB);
    const yMax = Math.ceil(maxFreq / 2) * 2;

    const histogram = (freqs: number[], title: string): string => {
      const W = 220, H = 260;
      const left = 40, right = 10, top = 30, bottom = 40;
      const plotW = W - left - right;
      const plotH = H - top - bottom;
      const barW = plotW / freqs.length;
      const axisY = top + plotH;
      const bx = (i: number) => left + i * barW;
      const by = (f: number) => axisY - (f / yMax) * plotH;
      let s = `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">`;
      s += `<text x="${left + plotW / 2}" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="currentColor">${title}</text>`;
      // Horizontal grid lines and count labels every 2 weeks.
      for (let v = 0; v <= yMax; v += 2) {
        const y = by(v).toFixed(1);
        if (v > 0) s += `<line x1="${left}" y1="${y}" x2="${W - right}" y2="${y}" stroke="currentColor" stroke-opacity="0.2" stroke-width="0.6"/>`;
        s += `<text x="${left - 4}" y="${(by(v) + 3).toFixed(1)}" text-anchor="end" font-size="9" fill="currentColor">${v}</text>`;
      }
      // Bars (touching, as in a histogram).
      for (let i = 0; i < freqs.length; i++) {
        const h = axisY - by(freqs[i]);
        s += `<rect x="${bx(i).toFixed(1)}" y="${by(freqs[i]).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" fill="#3b82f6" stroke="currentColor" stroke-width="0.8"/>`;
      }
      // Axes
      s += `<line x1="${left}" y1="${axisY}" x2="${W - right}" y2="${axisY}" stroke="currentColor" stroke-width="1.2"/>`;
      s += `<line x1="${left}" y1="${top}" x2="${left}" y2="${axisY}" stroke="currentColor" stroke-width="1.2"/>`;
      // X tick labels at the bin edges.
      for (let i = 0; i < binEdges.length; i++) {
        const x = (left + i * barW).toFixed(1);
        s += `<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + 4}" stroke="currentColor" stroke-width="1"/>`;
        s += `<text x="${x}" y="${axisY + 14}" text-anchor="middle" font-size="9" fill="currentColor">${binEdges[i]}</text>`;
      }
      // Axis titles
      s += `<text x="${left + plotW / 2}" y="${H - 8}" text-anchor="middle" font-size="9" fill="currentColor">Units sold (thousands)</text>`;
      s += `<text x="11" y="${top + plotH / 2}" text-anchor="middle" font-size="9" fill="currentColor" transform="rotate(-90 11 ${top + plotH / 2})">Number of weeks</text>`;
      s += `</svg>`;
      return s;
    };

    const figureCode = `<div style="width:100%;max-width:480px;margin:0 auto;display:flex;gap:8px;">` +
      `<div style="flex:1;">${histogram(freqsA, 'Company A')}</div>` +
      `<div style="flex:1;">${histogram(freqsB, 'Company B')}</div>` +
      `</div>`;

    // Counts quoted in the explanation.
    const tightMiddle = tight[1] + tight[2] + tight[3];
    const wideOuter = wide[0] + wide[4];

    // STEP 3: Create options
    const sd = 'the standard deviation of the number of units sold';
    const optionsData = [
      {
        text: `The standard deviation of the number of units sold for company A is ${aIsTight ? 'less' : 'greater'} than the standard deviation of the number of units sold for company B.`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `The standard deviation of the number of units sold for company A is ${aIsTight ? 'greater' : 'less'} than the standard deviation of the number of units sold for company B.`,
        isCorrect: false,
        reason: `it reverses the comparison; the values for ${tightName} are bunched in the middle intervals, close to the mean, so ${tightName} has the smaller spread, not the larger one`
      },
      {
        text: `The standard deviation of the number of units sold for company A is equal to the standard deviation of the number of units sold for company B.`,
        isCorrect: false,
        reason: `both histograms cover the same range of values, from $0$ to $50$ thousand units, but the same range does not mean the same standard deviation; ${wideName} has far more weeks in the outer intervals, far from its mean`
      },
      {
        text: `There is not enough information to compare the standard deviations.`,
        isCorrect: false,
        reason: `the exact weekly values are not needed; the histograms show how many weeks fall in each interval, which shows how far the values tend to be from the mean`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The histograms summarize the number of units sold, in thousands, by company A and by company B in each week of the same period of ${weeks} weeks. Which statement best compares the standard deviations of the number of units sold for these companies?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Standard deviation measures how far the values tend to be from the mean. Both histograms are roughly symmetric about $25$ thousand units, so both means are near $25$ thousand. For ${tightName}, $${tightMiddle}$ of the $${weeks}$ weeks fall in the three middle intervals, from $10$ to $40$ thousand units, so most values are close to the mean. For ${wideName}, $${wideOuter}$ of the $${weeks}$ weeks fall in the two outer intervals, from $0$ to $10$ and from $40$ to $50$ thousand units, so many values are far from the mean. Therefore ${sd} for ${tightName} is less than ${sd} for ${wideName}, which is the statement in choice ${correctOption.letter}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

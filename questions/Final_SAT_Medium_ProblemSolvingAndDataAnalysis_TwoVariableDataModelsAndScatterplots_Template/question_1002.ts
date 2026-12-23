import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1002
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Estimating slope of a line of best fit from a scatterplot]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [Scatterplot with a line of best fit]
 *
 * REVIEW FIX (Q1465): the answer was always 2 with the same four choices (0, 1/2, 1, 2,
 * the 1/2 shown as plain text), reasons were written "Choice A is incorrect; ...", the
 * noise was biased upward so nearly every point sat above the "best fit" line, points
 * went past the top of the graph (y up to 18 on an axis ending at 16), and the y labels
 * every 1 crowded together. Now the slope is drawn from 2, 3, 1/2 or 1/3, rising or
 * falling; the wrong choices are real slips (run over rise, wrong sign, the
 * y-intercept); noise is balanced around the line; the axes fit the data with labels
 * every 1 or 2; the explanation reads two exact points on the line.
 */

type Frac = { n: number; d: number };

export const generator_1002 = {
  metadata: {
    id: "1002",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const tex = (f: Frac) => {
      const sign = f.n * f.d < 0 ? '-' : '';
      const n = Math.abs(f.n), d = Math.abs(f.d);
      return d === 1 ? `${sign}${n}` : `${sign}\\frac{${n}}{${d}}`;
    };
    const val = (f: Frac) => f.n / f.d;

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: slope magnitude and direction.
      const mag: Frac = getRandomElement([{ n: 2, d: 1 }, { n: 3, d: 1 }, { n: 1, d: 2 }, { n: 1, d: 3 }]);
      const sign = getRandomElement([1, -1]);
      const m: Frac = { n: sign * mag.n, d: mag.d };
      const mv = val(m);
      const xMax = 7;
      // y-intercept: low for a rising line, high enough for a falling line to stay above 0.
      const b = sign > 0 ? getRandomInt(1, 4) : Math.ceil(Math.abs(mv) * xMax) + getRandomInt(1, 3);

      // STEP 2: wrong choices are real slips.
      const recip: Frac = { n: m.d, d: m.n };           // run over rise
      const opp: Frac = { n: -m.n, d: m.d };            // sign error
      const optionsData = [
        { f: m, isCorrect: true, reason: '' },
        { f: recip, isCorrect: false, reason: `$${tex(recip)}$ is the change in $x$ divided by the change in $y$, which is the reciprocal of the slope` },
        { f: opp, isCorrect: false, reason: `$${tex(opp)}$ has the wrong sign; the line ${sign > 0 ? 'rises' : 'falls'} from left to right, so its slope is ${sign > 0 ? 'positive' : 'negative'}` },
        { f: { n: b, d: 1 }, isCorrect: false, reason: `$${b}$ is the $y$-intercept of the line, where it crosses the $y$-axis, not its slope` }
      ];
      const vals = optionsData.map(o => val(o.f));
      if (new Set(vals.map(v => v.toFixed(6))).size !== 4) continue;

      // STEP 3: ten points with noise balanced around the line.
      const xs = [0.5, 1.2, 1.8, 2.5, 3.1, 3.8, 4.4, 5.1, 5.7, 6.4];
      const scale = Math.max(0.5, Math.abs(mv) * 0.6);
      const noise = shuffle([-1.2, -0.9, -0.6, -0.4, -0.2, 0.2, 0.4, 0.6, 0.9, 1.2]);
      const points = xs.map((x, i) => ({ x, y: mv * x + b + noise[i] * scale }));
      if (points.some(p => p.y < 0.4)) continue;

      const yTop = Math.max(...points.map(p => p.y), mv * 0 + b, mv * xMax + b);
      const yStep = yTop > 12 ? 2 : 1;
      const yMax = Math.ceil((yTop + 0.5) / yStep) * yStep;

      // STEP 4: figure.
      const W = 400, H = 300, L = 44, R = 20, T = 18, B = 34;
      const mx = (x: number) => L + (x / xMax) * (W - L - R);
      const my = (y: number) => H - B - (y / yMax) * (H - T - B);
      let s = '';
      for (let x = 1; x <= xMax; x++) {
        s += `<line x1="${mx(x).toFixed(1)}" y1="${T}" x2="${mx(x).toFixed(1)}" y2="${H - B}" stroke="currentColor" stroke-width="0.5" stroke-dasharray="2,3" opacity="0.4"/>`;
        s += `<text x="${mx(x).toFixed(1)}" y="${H - B + 14}" text-anchor="middle" font-size="10" fill="currentColor">${x}</text>`;
      }
      for (let y = yStep; y <= yMax; y += yStep) {
        s += `<line x1="${L}" y1="${my(y).toFixed(1)}" x2="${W - R}" y2="${my(y).toFixed(1)}" stroke="currentColor" stroke-width="0.5" stroke-dasharray="2,3" opacity="0.4"/>`;
        s += `<text x="${L - 6}" y="${(my(y) + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="currentColor">${y}</text>`;
      }
      s += `<text x="${L - 6}" y="${H - B + 14}" text-anchor="end" font-size="10" fill="currentColor">0</text>`;
      s += `<line x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}" stroke="currentColor" stroke-width="1.5"/>`;
      s += `<line x1="${L}" y1="${T}" x2="${L}" y2="${H - B}" stroke="currentColor" stroke-width="1.5"/>`;
      s += `<text x="${W - R + 5}" y="${H - B - 5}" font-size="12" font-style="italic" fill="currentColor">x</text>`;
      s += `<text x="${L - 4}" y="${T - 6}" font-size="12" font-style="italic" fill="currentColor">y</text>`;
      // Line of best fit clipped to the plotting window.
      let x1 = 0, x2 = xMax;
      const yAt = (x: number) => mv * x + b;
      if (yAt(x1) > yMax) x1 = (yMax - b) / mv;
      if (yAt(x2) > yMax) x2 = (yMax - b) / mv;
      if (yAt(x1) < 0) x1 = -b / mv;
      if (yAt(x2) < 0) x2 = -b / mv;
      s += `<line x1="${mx(x1).toFixed(1)}" y1="${my(yAt(x1)).toFixed(1)}" x2="${mx(x2).toFixed(1)}" y2="${my(yAt(x2)).toFixed(1)}" stroke="currentColor" stroke-width="2"/>`;
      s += points.map(p => `<circle cx="${mx(p.x).toFixed(1)}" cy="${my(p.y).toFixed(1)}" r="3.5" fill="#3b82f6"/>`).join('');
      const figureCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">${s}</svg></div>`;

      // STEP 5: options and explanation.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: `$${tex(opt.f)}$`,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

      // Two exact points on the line: (0, b) and (run, b + rise).
      const run = mag.d === 1 ? 2 : mag.d * 2;
      const rise = mv * run;
      const yEnd = b + rise;

      return {
        questionText: "In the given scatterplot, a line of best fit for the data is shown. Which of the following is closest to the slope of the line of best fit shown?",
        figureCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The line of best fit passes through about $(0, ${b})$ and $(${run}, ${yEnd})$. From the first point to the second, $x$ increases by $${run}$ and $y$ changes by $${yEnd} - ${b} = ${rise}$, so the slope is $\\frac{${rise}}{${run}} = ${tex(m)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1002: no valid draw');
  }
};

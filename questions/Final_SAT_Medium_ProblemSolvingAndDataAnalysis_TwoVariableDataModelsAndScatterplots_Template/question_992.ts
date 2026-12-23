import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 992
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: 1-13, y-values: 2-14, slope: approximately -0.8]
 * - Difficulty factors: [Estimating slope from scattered data]
 * - Distractor patterns: [-2.4 (steeper), 0.8 (wrong sign), 2.4 (wrong sign and magnitude)]
 * - Constraints: [Negative slope, intercept around 13]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with negative trend line]
 *
 * Review fix: before, points could land above the top of the grid or below the x-axis (off the
 * figure), the y-axis labels crowded together at the top, the points were a fixed blue, the line
 * always fell, the explanation read the slope from points only "approximately" on the line, and
 * the wrong choices were 3 times the slope ("too steep", not a slip anyone makes) with reasons
 * that named no value. Now the line rises or falls with slope 0.4, 0.5 or 0.8 in size, it passes
 * through two grid points used in the explanation, everything stays on the grid in currentColor,
 * and the wrong choices are the sign slip, the reciprocal (change in x over change in y), and both.
 */

export const generator_992 = {
  metadata: {
    id: "992",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const XMAX = 15, YMAX = 15;
    // Slope size as a fraction rise/run in lowest terms; its reciprocal is a terminating decimal.
    const pick = getRandomElement([
      { rise: 2, run: 5, m: '0.4', r: '2.5' },
      { rise: 1, run: 2, m: '0.5', r: '2' },
      { rise: 4, run: 5, m: '0.8', r: '1.25' }
    ]);
    const falling = Math.random() < 0.6;
    const sgn = falling ? -1 : 1;
    const slope = sgn * pick.rise / pick.run;

    // Intercept chosen so the line stays on the grid for most of the x-axis.
    let intercept = 0;
    for (let tries = 0; tries < 200; tries++) {
      intercept = falling ? getRandomInt(10, 14) : getRandomInt(1, 5);
      const yAt12 = intercept + slope * 12;
      if (yAt12 >= 0.5 && yAt12 <= YMAX - 0.5) break;
    }
    const yAt = (x: number) => intercept + slope * x;

    // Second grid point on the line for the explanation: the farthest multiple of run with y on the grid.
    let x2 = pick.run;
    for (let x = pick.run; x <= XMAX; x += pick.run) {
      const y = yAt(x);
      if (y >= 0 && y <= YMAX) x2 = x;
    }
    const y2 = yAt(x2);

    // STEP 2: scatter points near the line, all on the grid
    const points: { x: number; y: number }[] = [];
    for (let k = 1; k <= 29; k++) {
      const x = k / 2;
      if (Math.random() < 0.6) continue;
      const y = Math.round((yAt(x) + (Math.random() * 3 - 1.5)) * 10) / 10;
      if (y < 0.4 || y > YMAX - 0.4) continue;
      points.push({ x, y });
    }

    // STEP 3: SVG drawn to true proportions, in currentColor
    const W = 440, H = 420, L = 40, R = 16, T = 16, B = 40;
    const sx = (x: number) => L + (x / XMAX) * (W - L - R);
    const sy = (y: number) => H - B - (y / YMAX) * (H - T - B);
    let grid = '';
    for (let v = 0; v <= XMAX; v++) {
      grid += `<line x1="${sx(v)}" y1="${sy(0)}" x2="${sx(v)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>`;
      grid += `<text x="${sx(v)}" y="${sy(0) + 16}" text-anchor="middle" font-size="11" fill="currentColor">${v}</text>`;
    }
    for (let v = 0; v <= YMAX; v++) {
      grid += `<line x1="${sx(0)}" y1="${sy(v)}" x2="${sx(XMAX)}" y2="${sy(v)}" stroke="currentColor" stroke-width="0.6" opacity="0.25"/>`;
      if (v > 0) grid += `<text x="${sx(0) - 7}" y="${sy(v) + 4}" text-anchor="end" font-size="11" fill="currentColor">${v}</text>`;
    }
    // Clip the line to 0 <= y <= 15.
    let xb = XMAX;
    if (yAt(xb) < 0) xb = (0 - intercept) / slope;
    if (yAt(xb) > YMAX) xb = (YMAX - intercept) / slope;
    const lineSVG = `<line x1="${sx(0)}" y1="${sy(yAt(0))}" x2="${sx(xb)}" y2="${sy(yAt(xb))}" stroke="currentColor" stroke-width="2"/>`;
    const dots = points.map(p => `<circle cx="${sx(p.x)}" cy="${sy(p.y)}" r="3.6" fill="currentColor"/>`).join('');

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;font-family:sans-serif;" role="img" aria-label="Scatterplot of y against x with a line of best fit">
${grid}
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(XMAX)}" y2="${sy(0)}" stroke="currentColor" stroke-width="1.5"/>
<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(0)}" y2="${sy(YMAX)}" stroke="currentColor" stroke-width="1.5"/>
<text x="${sx(XMAX)}" y="${sy(0) + 32}" text-anchor="end" font-size="13" font-style="italic" fill="currentColor">x</text>
<text x="${sx(0) - 28}" y="${sy(YMAX) + 4}" font-size="13" font-style="italic" fill="currentColor">y</text>
${dots}
${lineSVG}
</svg>
</div>`;

    // STEP 4: choices
    const neg = (s: string) => `-${s}`;
    const correct = falling ? neg(pick.m) : pick.m;
    const signSlip = falling ? pick.m : neg(pick.m);
    const recip = falling ? neg(pick.r) : pick.r;
    const recipSign = falling ? pick.r : neg(pick.r);
    const dirWord = falling ? 'falls' : 'rises';
    const optionsData = [
      { text: correct, isCorrect: true, reason: '' },
      { text: signSlip, isCorrect: false, reason: `${signSlip} has the correct size but the wrong sign, since the line ${dirWord} as $x$ increases, so its slope is ${falling ? 'negative' : 'positive'}` },
      { text: recip, isCorrect: false, reason: `${recip} is the change in $x$ divided by the change in $y$, the reciprocal of the slope` },
      { text: recipSign, isCorrect: false, reason: `${recipSign} is the reciprocal of the slope with the wrong sign, the change in $x$ divided by the change in $y$ with the sign also flipped` }
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const dy = y2 - intercept;
    const dyTex = dy < 0 ? `-${Math.abs(dy)}` : `${dy}`;
    const explanation = `Choice ${correctOption.letter} is correct. The slope of a line is the change in $y$ divided by the change in $x$. The line of best fit passes through the grid points $(0, ${intercept})$ and $(${x2}, ${y2})$, so from $x = 0$ to $x = ${x2}$ the value of $y$ changes by $${y2} - ${intercept} = ${dyTex}$, and the slope is $\\frac{${dyTex}}{${x2}} = ${correct}$. This matches the graph: the line ${dirWord} as $x$ increases, so the slope is ${falling ? 'negative' : 'positive'}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: "The scatterplot shows the relationship between two variables, $x$ and $y$. A line of best fit is also shown. Which of the following is closest to the slope of the line of best fit shown?",
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correct,
      explanation
    };
  }
};

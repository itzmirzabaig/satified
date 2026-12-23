import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 995
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-values: 0-10, y-values: 1-8, slope: approximately -0.7]
 * - Difficulty factors: [Estimating slope from scatterplot with line of best fit]
 * - Distractor patterns: [7 (ignoring sign/decimal), 0.7 (wrong sign), -7 (wrong magnitude)]
 * - Constraints: [Line must show negative slope around -0.7]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with downward trend line]
 */

export const generator_995 = {
  metadata: {
    id: "995",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate line parameters
    // Slope -0.5 to -0.9. Before: intercept 7 with slope -0.9 put the line at y = -2 at x = 10 and
    // pushed points below the x-axis; now the line stays at y >= 1 at x = 10 on every draw.
    let slope = -0.7;
    let intercept = 8;
    for (let attempt = 0; attempt < 100; attempt++) {
      const k = getRandomInt(5, 9);
      const b = getRandomInt(7, 10);
      if (b - k < 1) continue;
      slope = -k / 10;
      intercept = b;
      break;
    }
    const tenths = Math.round(slope * 10); // e.g. -7, exact

    // STEP 2: Generate scatter points around the line
    // Before: each y was the line value plus an independent, mostly upward random offset, then
    // rounded, so the points sat above the line and their own trend could differ from the line
    // labelled "line of best fit". Now the offsets have their own least squares fit removed (zero
    // mean, no trend in x), so the drawn line IS the least squares line of the plotted points.
    const xs = [0, 1.5, 2.5, 3, 4.5, 5.5, 6.5, 7.5, 9, 10];
    let points: { x: number; y: number }[] = [];
    for (let attempt = 0; attempt < 200; attempt++) {
      const raw = xs.map(() => getRandomInt(-18, 18) / 10);
      const n = xs.length;
      const mx0 = xs.reduce((a, b) => a + b, 0) / n;
      const mr = raw.reduce((a, b) => a + b, 0) / n;
      const sxx = xs.reduce((a, x) => a + (x - mx0) * (x - mx0), 0);
      const sxr = xs.reduce((a, x, i) => a + (x - mx0) * (raw[i] - mr), 0);
      const b1 = sxr / sxx;
      const res = raw.map((r, i) => r - mr - b1 * (xs[i] - mx0));
      const maxAbs = Math.max(...res.map(Math.abs));
      const cand = xs.map((x, i) => ({ x, y: intercept + slope * x + res[i] }));
      // keep a visible scatter, with every point above the x-axis
      if (maxAbs < 0.6 || maxAbs > 1.8) continue;
      if (cand.some(p => p.y < 0.3)) continue;
      points = cand;
      break;
    }
    if (points.length === 0) {
      // zero mean, no trend in x for the xs above (checked: sum 0, sum of x times offset 0)
      const fallback = [0.6, 0, 0, 0, -0.6, -0.6, 0, 0, 0, 0.6];
      points = xs.map((x, i) => ({ x, y: intercept + slope * x + fallback[i] }));
    }

    // Calculate viewBox bounds so every data point AND the full best-fit
    // line (endpoints at x=0 and x=10) are always on-chart for any draw.
    const lineY0 = intercept;                 // best-fit y at x = 0
    const lineY10 = intercept + tenths;        // best-fit y at x = 10
    const allY = [...points.map(p => p.y), lineY0, lineY10];
    const dataYMin = Math.min(...allY);
    const dataYMax = Math.max(...allY);
    const xMin = 0;
    const xMax = 10;
    const yMin = Math.min(0, Math.floor(dataYMin) - 1);
    const yMax = Math.max(10, Math.ceil(dataYMax) + 1);

    // STEP 3: Build SVG scatterplot with data points and line of best fit
    const _svg_0 = yMax; const _svg_1 = yMin; const _svg_2 = xMax; const _svg_3 = xMin;
    const _pts = points; const _slope = slope; const _intercept = intercept;
    const mafsCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 400 300" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="transparent"/>${(() => {
      const xmin=_svg_3, xmax=_svg_2;
      const ymin=_svg_1, ymax=_svg_0;
      const W=400, H=300, P=40;
      const mx=(x)=>P+(x-xmin)/(xmax-xmin)*(W-2*P);
      const my=(y)=>H-P-(y-ymin)/(ymax-ymin)*(H-2*P);
      let s='';
      // Axes
      s+='<line x1="'+P+'" y1="'+my(0)+'" x2="'+(W-P)+'" y2="'+my(0)+'" stroke="currentColor" stroke-width="1.5"/>';
      s+='<line x1="'+mx(0)+'" y1="'+P+'" x2="'+mx(0)+'" y2="'+(H-P)+'" stroke="currentColor" stroke-width="1.5"/>';
      // Grid lines + x labels
      for(let x=Math.ceil(xmin); x<=Math.floor(xmax); x++) {
        if(x===0) continue;
        s+='<line x1="'+mx(x)+'" y1="'+P+'" x2="'+mx(x)+'" y2="'+(H-P)+'" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,3" opacity="0.4"/>';
        s+='<text x="'+mx(x)+'" y="'+(my(0)+14)+'" text-anchor="middle" font-size="9" fill="currentColor">'+x+'</text>';
      }
      // Grid lines + y labels (step 2 from an even base to avoid clutter)
      const yStart = Math.ceil(ymin) % 2 === 0 ? Math.ceil(ymin) : Math.ceil(ymin) + 1;
      for(let y=yStart; y<=Math.floor(ymax); y+=2) {
        if(y===0) continue;
        s+='<line x1="'+P+'" y1="'+my(y)+'" x2="'+(W-P)+'" y2="'+my(y)+'" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,3" opacity="0.4"/>';
        s+='<text x="'+(mx(0)-8)+'" y="'+(my(y)+3)+'" text-anchor="end" font-size="9" fill="currentColor">'+y+'</text>';
      }
      return s;
    })()}${
    (() => {
      const xmin = xMin, xmax = xMax, ymin = yMin, ymax = yMax;
      const W = 400, H = 300, P = 40;
      const mx = (x) => P + (x-xmin)/(xmax-xmin)*(W-2*P);
      const my = (y) => H-P - (y-ymin)/(ymax-ymin)*(H-2*P);
      // Line of best fit: y = slope*x + intercept, clipped to plot box
      const x1 = xmin, x2 = xmax;
      const y1 = _slope*x1 + _intercept;
      const y2 = _slope*x2 + _intercept;
      let s = '<line x1="'+mx(x1)+'" y1="'+my(y1)+'" x2="'+mx(x2)+'" y2="'+my(y2)+'" stroke="currentColor" stroke-width="2"/>';
      // Data points
      for(const p of _pts) {
        s += '<circle cx="'+mx(p.x)+'" cy="'+my(p.y)+'" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>';
      }
      return s;
    })()}</svg></div>`;

    // STEP 4: Create options
    // Before: the reasons were "wrong sign and wrong magnitude" and "ignoring the decimal place",
    // which do not name a slip. Now each reason names the value and the step that produces it.
    const slopeDisplay = (tenths / 10).toFixed(1);
    const wrongSign = (-tenths / 10).toFixed(1);
    const notDivided = `${tenths}`;       // change in y over x = 0 to 10, e.g. -7
    const dropNotDivided = `${-tenths}`;  // the drop as a positive number, e.g. 7

    // Reasons attached per distractor so they survive the shuffle
    // (keying explanation text to post-shuffle position mislabels the options).
    const optionsData = [
      { text: dropNotDivided, isCorrect: false, reason: `${dropNotDivided} is how far $y$ drops from $x = 0$ to $x = 10$, written as a positive number and not divided by the change in $x$, which is 10` },
      { text: wrongSign, isCorrect: false, reason: `${wrongSign} has the correct size but the wrong sign, and a line that falls from left to right has a negative slope` },
      { text: slopeDisplay, isCorrect: true, reason: "" },
      { text: notDivided, isCorrect: false, reason: `${notDivided} is the change in $y$ from $x = 0$ to $x = 10$, before dividing by the change in $x$, which is 10` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: "In the given scatterplot, a line of best fit for the data is shown. Which of the following is closest to the slope of this line of best fit?",
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: slopeDisplay,
      explanation: `Choice ${correctLetter} is correct. The line of best fit passes through the points $(0, ${lineY0})$ and $(10, ${lineY10})$. From $x = 0$ to $x = 10$, the value of $y$ changes by $${lineY10} - ${lineY0} = ${tenths}$, so the slope is the change in $y$ divided by the change in $x$: $\\frac{${tenths}}{10} = ${slopeDisplay}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

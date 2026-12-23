import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 994
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 3-8, y: 4.4-10.4, slope: ~-1.07, intercept: ~14]
 * - Difficulty factors: [Estimating negative slope from limited x-range data]
 * - Distractor patterns: [-3.3 (too steep), -1.1 (correct), 1.1 (wrong sign), 3.3 (wrong sign and magnitude)]
 * - Constraints: [Slope around -1.1]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with negative trend]
 */

export const generator_994 = {
  metadata: {
    id: "994",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate parameters
    const slope = -1 * getRandomInt(9, 12) / 10; // -0.9 to -1.2
    const intercept = getRandomInt(13, 15);

    // STEP 2: Generate points
    // Before: each y was the line value plus an independent random offset, then rounded, so the
    // points' own trend could be visibly flatter or steeper than the line labelled "line of best
    // fit". Now the offsets have their own least squares fit removed (zero mean, no trend in x), so
    // the drawn line IS the least squares line of the plotted points on every draw.
    const xs = [3, 5, 6, 7, 8];
    let points: { x: number; y: number }[] = [];
    for (let attempt = 0; attempt < 200; attempt++) {
      const raw = xs.map(() => getRandomInt(-25, 25) / 10);
      const n = xs.length;
      const mx0 = xs.reduce((a, b) => a + b, 0) / n;
      const mr = raw.reduce((a, b) => a + b, 0) / n;
      const sxx = xs.reduce((a, x) => a + (x - mx0) * (x - mx0), 0);
      const sxr = xs.reduce((a, x, i) => a + (x - mx0) * (raw[i] - mr), 0);
      const b1 = sxr / sxx;
      const res = raw.map((r, i) => r - mr - b1 * (xs[i] - mx0));
      const maxAbs = Math.max(...res.map(Math.abs));
      const cand = xs.map((x, i) => ({ x, y: intercept + slope * x + res[i] }));
      // keep a visible scatter, but every point inside the plot (y from 0 to 16)
      if (maxAbs < 0.8 || maxAbs > 2.5) continue;
      if (cand.some(p => p.y < 0.5 || p.y > 15.5)) continue;
      points = cand;
      break;
    }
    if (points.length === 0) {
      const fallback = [1, -1, -1, 0, 1]; // zero mean, no trend in x for xs above (sum 0, sum of x times offset 0)
      points = xs.map((x, i) => ({ x, y: intercept + slope * x + fallback[i] }));
    }

    // Calculate viewBox bounds
    const xMin = 0;
    const xMax = 10;
    const yMin = 0;
    const yMax = 16;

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
      // Grid lines + y labels (every 2 to avoid clutter)
      for(let y=Math.ceil(ymin); y<=Math.floor(ymax); y+=2) {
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
    // Before: the wrong choices were 3 times the slope and its opposite, explained only as "too
    // steep" or "wrong sign and wrong magnitude", which are not slips a student makes. Now each
    // wrong choice comes from a real slip: flipping the sign, forgetting to divide the change in y
    // by the change in x (10), and reading the y-intercept as the slope. All four values differ.
    const tenths = Math.round(slope * 10); // e.g. -11, exact
    const y0 = intercept;
    const yEnd = intercept + tenths; // y on the line at x = 10, exact integer
    const slopeText = (tenths / 10).toFixed(1);
    const flipped = (-tenths / 10).toFixed(1);

    // Reasons are attached to each distractor here so they survive the shuffle
    // (keying explanation text to post-shuffle position mislabels the options).
    const optionsData = [
      { text: slopeText, isCorrect: true, reason: "" },
      { text: flipped, isCorrect: false, reason: `${flipped} has the correct size but the wrong sign, and a line that falls from left to right has a negative slope` },
      { text: `${tenths}`, isCorrect: false, reason: `${tenths} is the change in $y$ from $x = 0$ to $x = 10$, before dividing by the change in $x$, which is 10` },
      { text: `${intercept}`, isCorrect: false, reason: `${intercept} is the $y$-intercept of the line, the value of $y$ when $x = 0$, not its slope` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: "The scatterplot shows the relationship between two variables, $x$ and $y$. A line of best fit is also shown. Which of the following is closest to the slope of this line of best fit?",
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: slopeText,
      explanation: `Choice ${correctLetter} is correct. The line of best fit passes through the points $(0, ${y0})$ and $(10, ${yEnd})$. From $x = 0$ to $x = 10$, the value of $y$ changes by $${yEnd} - ${y0} = ${tenths}$, so the slope is the change in $y$ divided by the change in $x$: $\\frac{${tenths}}{10} = ${slopeText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

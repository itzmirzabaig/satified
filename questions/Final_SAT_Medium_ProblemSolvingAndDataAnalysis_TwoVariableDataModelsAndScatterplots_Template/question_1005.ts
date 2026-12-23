import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1005
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 1-8, y: 2-26, slope: ~3.14, intercept: ~0.8]
 * - Difficulty factors: [Identifying line equation from nearly perfect linear data]
 * - Distractor patterns: [A (correct: 3x+0.8), B (swapped), C (wrong sign slope), D (wrong sign slope)]
 * - Constraints: [Strong positive linear trend, y-intercept near 0.8]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Scatterplot with strong positive linear trend]
 */

export const generator_1005 = {
  metadata: {
    id: "1005",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate parameters
    // The displayed best-fit equation uses an integer slope and a decimal intercept.
    const dispSlope = getRandomInt(2, 4);        // integer slope 2, 3, or 4
    const intercept = [5, 6, 7, 8, 9, 11, 12][getRandomInt(0, 6)] / 10;  // 0.5 to 1.2, never 1.0 ("1.0x")

    // STEP 2: Generate nearly linear points scattered around y = dispSlope*x + intercept
    const points = [];
    for (let x = 1; x <= 8; x++) {
      const noise = getRandomInt(-1, 1); // small scatter, keeps a clear positive trend
      const y = Math.round((dispSlope * x + intercept + noise) * 10) / 10;
      points.push({ x, y });
    }

    // Calculate viewBox bounds so every point and the line stay on-screen
    const xMin = 0;
    const xMax = 9;
    const yMin = 0;
    const yMax = Math.max(30, Math.ceil((dispSlope * 8 + intercept + 2) / 5) * 5);

    // STEP 3: Build SVG scatterplot with data points AND the best-fit line
    const _svg_0 = yMax; const _svg_1 = yMin; const _svg_2 = xMax; const _svg_3 = xMin;
    const mafsCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 400 300" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="300" fill="transparent"/>${(() => {
      const xmin=_svg_3, xmax=_svg_2;
      const ymin=_svg_1, ymax=_svg_0;
      const W=400, H=300, P=40;
      const mx=(x)=>Math.round((P+(x-xmin)/(xmax-xmin)*(W-2*P))*100)/100;
      const my=(y)=>Math.round((H-P-(y-ymin)/(ymax-ymin)*(H-2*P))*100)/100;
      let s='';
      // Axes
      if(ymin<=0&&ymax>=0) s+='<line x1="'+P+'" y1="'+my(0)+'" x2="'+(W-P)+'" y2="'+my(0)+'" stroke="currentColor" stroke-width="1.5"/>';
      if(xmin<=0&&xmax>=0) s+='<line x1="'+mx(0)+'" y1="'+P+'" x2="'+mx(0)+'" y2="'+(H-P)+'" stroke="currentColor" stroke-width="1.5"/>';
      // Grid lines
      for(let x=Math.ceil(xmin); x<=Math.floor(xmax); x++) {
        if(x===0) continue;
        s+='<line x1="'+mx(x)+'" y1="'+P+'" x2="'+mx(x)+'" y2="'+(H-P)+'" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,3" opacity="0.4"/>';
        s+='<text x="'+mx(x)+'" y="'+(my(0)+14)+'" text-anchor="middle" font-size="9" fill="currentColor">'+x+'</text>';
      }
      for(let y=Math.ceil(ymin); y<=Math.floor(ymax); y+=5) {
        if(y===0) continue;
        s+='<line x1="'+P+'" y1="'+my(y)+'" x2="'+(W-P)+'" y2="'+my(y)+'" stroke="currentColor" stroke-width="0.3" stroke-dasharray="2,3" opacity="0.4"/>';
        s+='<text x="'+(mx(0)-8)+'" y="'+(my(y)+3)+'" text-anchor="end" font-size="9" fill="currentColor">'+y+'</text>';
      }
      return s;
    })()}${
    (() => {
      // Best-fit line: y = dispSlope*x + intercept, drawn across the x-range
      const xmin = (xMin);
      const xmax = (xMax);
      const ymin = (yMin);
      const ymax = (yMax);
      const W = 400, H = 300, P = 40;
      const mx = (x) => Math.round((P + (x-xmin)/(xmax-xmin)*(W-2*P))*100)/100;
      const my = (y) => Math.round((H-P - (y-ymin)/(ymax-ymin)*(H-2*P))*100)/100;
      const x1 = xmin, x2 = xmax;
      const y1 = dispSlope * x1 + intercept;
      const y2 = dispSlope * x2 + intercept;
      return '<line x1="'+mx(x1)+'" y1="'+my(y1)+'" x2="'+mx(x2)+'" y2="'+my(y2)+'" stroke="currentColor" stroke-width="2"/>';
    })()}${
    (() => {
      // Data points as blue markers
      const xmin = (xMin);
      const xmax = (xMax);
      const ymin = (yMin);
      const ymax = (yMax);
      const W = 400, H = 300, P = 40;
      const mx = (x) => Math.round((P + (x-xmin)/(xmax-xmin)*(W-2*P))*100)/100;
      const my = (y) => Math.round((H-P - (y-ymin)/(ymax-ymin)*(H-2*P))*100)/100;
      return points.map(p => '<circle cx="'+mx(p.x)+'" cy="'+my(p.y)+'" r="4" fill="#3b82f6" stroke="white" stroke-width="1.5"/>').join('');
    })()}</svg></div>`;

    // STEP 4: Create options.
    // REVIEW FIX (Q1468): the wrong choice reasons were attached by position, so a
    // negative slope choice could be told "it swaps the slope and intercept"; the stem
    // said "scatterplot above"; choices were not typeset; an intercept of 1.0 printed
    // as "y = 1.0x + 3". Now each option carries its own reason with its values, the
    // stem says "shown in the scatterplot", choices are in math, and 1.0 is skipped.
    const b = intercept.toFixed(1);
    const m = dispSlope;
    const fitRise = Math.round((points[7].y - points[0].y) * 10) / 10;
    // Exact when the hundredths value is exact (e.g. 14/7 = 2), otherwise rounded with \approx.
    const fitExact = Math.abs((fitRise * 100) / 7 - Math.round((fitRise * 100) / 7)) < 1e-9;
    const fitSlope = fitExact ? String(Math.round((fitRise * 100) / 7) / 100) : (fitRise / 7).toFixed(2);
    const fitRel = fitExact ? '=' : '\\approx';
    const optionsData = [
      { text: `$y = ${m}x + ${b}$`, isCorrect: true, reason: '' },
      { text: `$y = ${b}x + ${m}$`, isCorrect: false, reason: `$y = ${b}x + ${m}$ has a slope of $${b}$, so $y$ would increase by only about $${b}$ for each increase of $1$ in $x$, not by about $${fitSlope}$; it swaps the slope and the $y$-intercept` },
      { text: `$y = -${b}x + ${m}$`, isCorrect: false, reason: `$y = -${b}x + ${m}$ has a negative slope, but the data increase from left to right, and it also swaps the slope and the $y$-intercept` },
      { text: `$y = -${m}x + ${b}$`, isCorrect: false, reason: `$y = -${m}x + ${b}$ has a negative slope, $-${m}$, but the data increase from left to right` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: "Which of the following could be the equation for a line of best fit for the data shown in the scatterplot?",
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The data increase from left to right, so the slope of a line of best fit is positive. From the first point, $(${points[0].x}, ${points[0].y})$, to the last point, $(${points[7].x}, ${points[7].y})$, $y$ increases by $${points[7].y} - ${points[0].y} = ${fitRise}$ while $x$ increases by $7$, so the slope is about $\\frac{${fitRise}}{7} ${fitRel} ${fitSlope}$, which is close to $${m}$. The line crosses the $y$-axis close to $${b}$. So $y = ${m}x + ${b}$ could be the equation. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

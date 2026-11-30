import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1173
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: -p/q proper fraction, y-intercept of shifted graph: integer, vertical shift: 10..20]
 * - Difficulty factors: [Understanding vertical shift, reverse engineering f(x)]
 * - Distractor patterns: [correct: line - shift; B: line + shift (added); C: line (no shift); D: only -shift]
 * - Constraints: [y = f(x) + shift means f(x) = (graphed line) - shift]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [Line through (0, bShifted) and (xIntercept, 0)]
 *
 * Answer-first construction: the x-intercept is chosen as a multiple of the
 * slope denominator so BOTH the x-intercept and the y-intercept are integers
 * (no float artifacts). bShifted = slopeNum * t >= 1, so the correct constant
 * (bShifted - shift) is always negative and can never collide with any
 * distractor across the whole range (see guard analysis in code comments).
 */

export const generator_1173 = {
  metadata: {
    id: "1173",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Pick a reduced proper negative slope -slopeNum/slopeDen.
    const slopeDen = getRandomInt(2, 5);
    let slopeNum = getRandomInt(1, slopeDen - 1);
    // Reduce to coprime so the displayed fraction is in lowest terms.
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    let tries = 0;
    while (gcd(slopeNum, slopeDen) !== 1 && tries++ < 50) {
      slopeNum = getRandomInt(1, slopeDen - 1);
    }
    if (gcd(slopeNum, slopeDen) !== 1) slopeNum = 1; // slopeDen prime-safe fallback

    // STEP 2: x-intercept = slopeDen * t so y-intercept is an integer.
    const t = getRandomInt(1, 3);
    const xIntercept = slopeDen * t;          // integer, >= 2
    const bShifted = slopeNum * t;            // integer y-intercept of shifted line, 1..12

    // Before: bShifted can reach 12, so a shift of 12 gave f(x) = ... + 0.
    // The redraw keeps shift > bShifted, so the constant of f is always negative.
    let shift = getRandomInt(10, 20);         // vertical shift, integer
    while (shift <= bShifted) shift = getRandomInt(10, 20);
    const bOriginal = bShifted - shift;       // constant of f(x); always negative here

    const slopeStr = `-\\frac{${slopeNum}}{${slopeDen}}`;

    // Format "<slope>x <signed constant>" cleanly (avoids "+ -" glitches).
    const term = (c: number) => (c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`);
    const eqn = (c: number) => `f(x) = ${slopeStr}x ${term(c)}`;

    // Distractor constants (all compared on the constant term; slope identical).
    const cCorrect = bOriginal;            // negative:  [-19 .. -1], since shift > bShifted
    const cAdd = bShifted + shift;         // positive:  [11 .. 32]  (added instead of subtracted)
    const cNoShift = bShifted;             // positive:  [1 .. 12]   (ignored the shift)
    const cOnlyShift = -shift;             // negative:  [-20 .. -10] (subtracted shift only)
    // Guard analysis (no collisions possible):
    //   cCorrect vs cOnlyShift: differ by bShifted >= 1  -> never equal
    //   cCorrect vs cAdd/cNoShift: negative vs positive  -> never equal
    //   cAdd vs cNoShift: differ by shift >= 10          -> never equal
    //   cOnlyShift vs positives: negative vs positive    -> never equal

    // Before: the reasons did not name the constants, and each option text
    // carried its own "A. " prefix on top of the letter the page already shows.
    const optionsData = [
      { text: `$${eqn(cCorrect)}$`, isCorrect: true, reason: '' },
      { text: `$${eqn(cAdd)}$`, isCorrect: false, reason: `the constant ${cAdd} comes from adding ${shift} to the graph's $y$-intercept, ${bShifted}, instead of subtracting ${shift}` },
      { text: `$${eqn(cNoShift)}$`, isCorrect: false, reason: `the constant ${cNoShift} is the $y$-intercept of the graph shown, which is the graph of $y = f(x) + ${shift}$, not the graph of $y = f(x)$` },
      { text: `$${eqn(cOnlyShift)}$`, isCorrect: false, reason: `the constant $${cOnlyShift}$ subtracts ${shift} but leaves out the graph's $y$-intercept, ${bShifted}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Hand-made SVG of the graphed line, drawn with the same scale on
    // both axes so its steepness is true. Before: the axes had different
    // scales, which distorted the slope, and only the segment between the two
    // intercepts was drawn.
    const xMin = -2, xMax = xIntercept + 2;
    const yMin = -2, yMax = bShifted + 2;
    const pad = 30;
    const unit = Math.min(400 / (xMax - xMin), 280 / (yMax - yMin));
    const W = Math.round((xMax - xMin) * unit + 2 * pad);
    const H = Math.round((yMax - yMin) * unit + 2 * pad);
    const sx = (x: number) => (pad + (x - xMin) * unit).toFixed(1);
    const sy = (y: number) => (H - pad - (y - yMin) * unit).toFixed(1);
    const lineY = (x: number) => bShifted - (slopeNum / slopeDen) * x;
    const xa = -1.5, xb = xIntercept + 1.5;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto;color:currentColor;">
  <line x1="${pad}" y1="${sy(0)}" x2="${W - pad}" y2="${sy(0)}" stroke="currentColor" stroke-width="1"/>
  <line x1="${sx(0)}" y1="${pad}" x2="${sx(0)}" y2="${H - pad}" stroke="currentColor" stroke-width="1"/>
  <text x="${W - pad + 6}" y="${(Number(sy(0)) + 4).toFixed(1)}" font-size="14" font-style="italic" fill="currentColor">x</text>
  <text x="${(Number(sx(0)) - 4).toFixed(1)}" y="${pad - 8}" font-size="14" font-style="italic" fill="currentColor">y</text>
  <text x="${(Number(sx(0)) - 14).toFixed(1)}" y="${(Number(sy(0)) + 16).toFixed(1)}" font-size="13" fill="currentColor">O</text>
  <line x1="${sx(xa)}" y1="${sy(lineY(xa))}" x2="${sx(xb)}" y2="${sy(lineY(xb))}" stroke="currentColor" stroke-width="2.5"/>
  <circle cx="${sx(0)}" cy="${sy(bShifted)}" r="4" fill="currentColor"/>
  <circle cx="${sx(xIntercept)}" cy="${sy(0)}" r="4" fill="currentColor"/>
  <text x="${(Number(sx(0)) + 8).toFixed(1)}" y="${(Number(sy(bShifted)) - 8).toFixed(1)}" font-size="13" fill="currentColor">(0, ${bShifted})</text>
  <text x="${(Number(sx(xIntercept)) + 2).toFixed(1)}" y="${(Number(sy(0)) - 9).toFixed(1)}" font-size="13" fill="currentColor">(${xIntercept}, 0)</text>
</svg>
</div>`;

    const slopeSteps = t > 1 ? `-\\frac{${bShifted}}{${xIntercept}} = ${slopeStr}` : slopeStr;

    return {
      questionText: `The graph of $y = f(x) + ${shift}$ is shown. Which equation defines function $f$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The line shown passes through $(0, ${bShifted})$ and $(${xIntercept}, 0)$. From the first point to the second, $y$ decreases by ${bShifted} while $x$ increases by ${xIntercept}, so the slope is $${slopeSteps}$ and the $y$-intercept is ${bShifted}. So the graph shown is $y = ${slopeStr}x + ${bShifted}$. Since this is the graph of $y = f(x) + ${shift}$, it follows that $f(x) + ${shift} = ${slopeStr}x + ${bShifted}$. Subtracting ${shift} from both sides gives $f(x) = ${slopeStr}x + ${bShifted} - ${shift}$, or $${eqn(cCorrect)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1202
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Concept: Function transformation.
 * - Problem: Given the graph of y = f(x) + V, choose the form of f(x), where the
 *   signs of the slope and of f(0) are read from the graph.
 *
 * REVIEW FIX: the answer was f(x) = -d - cx in every draw; the signs of the
 * slope and of the constant are now random. The graph was only a segment in the
 * first quadrant with different scales on the two axes; it is now a full line on
 * a square grid with equal units. The explanation used bold headings and left
 * math such as "12 - d < 12" outside of $...$, and choices had no reasons of
 * their own.
 */

export const generator_1202 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // 1. Values: the graph of y = f(x) + V has slope sc*c and y-intercept V + sd*d
    const V = getRandomInt(6, 12);
    const c = getRandomInt(1, 3);
    const d = getRandomInt(2, 5);
    const sc = getRandomInt(0, 1) ? 1 : -1;
    const sd = getRandomInt(0, 1) ? 1 : -1;
    const slope = sc * c;
    const yInt = V + sd * d;

    // 2. Options: every combination of the two signs
    const form = (s1: number, s2: number) => `f(x) = ${s1 > 0 ? 'd' : '-d'} ${s2 > 0 ? '+' : '-'} cx`;
    const word = (s: number) => s > 0 ? 'positive' : 'negative';
    const cTex = (s: number) => s > 0 ? 'c' : '-c';
    const dTex = (s: number) => s > 0 ? 'd' : '-d';

    const optionsData = [[sd, sc], [-sd, sc], [sd, -sc], [-sd, -sc]].map(([s1, s2]) => {
      const parts: string[] = [];
      if (s2 !== sc) parts.push(`the slope of the graph of $y = f(x) + ${V}$ would be $${cTex(s2)}$, which is ${word(s2)}, but the slope of the line shown is ${word(sc)}`);
      if (s1 !== sd) parts.push(`the $y$-intercept of the graph of $y = f(x) + ${V}$ would be $(0, ${V} ${s1 > 0 ? '+' : '-'} d)$, which is ${s1 > 0 ? 'above' : 'below'} $(0, ${V})$, but the line shown crosses the $y$-axis ${sd > 0 ? 'above' : 'below'} $(0, ${V})$`);
      return {
        text: `$${form(s1, s2)}$`,
        isCorrect: s1 === sd && s2 === sc,
        reason: parts.length ? `if $${form(s1, s2)}$, then ${parts.join(', and ')}` : ''
      };
    });

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // 3. Figure: x from -12 to 12 and y from -4 to 20, the same unit on both axes
    const u = 15;
    const pad = 20;
    const xMin = -12, xMax = 12, yMin = -4, yMax = 20;
    const size = 24 * u + 2 * pad;
    const X = (x: number) => pad + (x - xMin) * u;
    const Y = (y: number) => pad + (yMax - y) * u;

    let svg = '';
    for (let i = xMin; i <= xMax; i++) {
      svg += `<line x1="${X(i)}" y1="${Y(yMax)}" x2="${X(i)}" y2="${Y(yMin)}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1" />`;
      if (i % 2 === 0 && i !== 0) svg += `<text x="${X(i)}" y="${Y(0) + 13}" text-anchor="middle" font-size="10" fill="currentColor">${i < 0 ? '−' + -i : i}</text>`;
    }
    for (let i = yMin; i <= yMax; i++) {
      svg += `<line x1="${X(xMin)}" y1="${Y(i)}" x2="${X(xMax)}" y2="${Y(i)}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1" />`;
      if (i % 2 === 0 && i !== 0) svg += `<text x="${X(0) - 4}" y="${Y(i) + 4}" text-anchor="end" font-size="10" fill="currentColor">${i < 0 ? '−' + -i : i}</text>`;
    }
    // Clip the line to the grid
    const xs = [(yMin - yInt) / slope, (yMax - yInt) / slope].sort((p, q) => p - q);
    const xL = Math.max(xMin, xs[0]);
    const xR = Math.min(xMax, xs[1]);
    svg += `
        <line x1="${X(xMin)}" y1="${Y(0)}" x2="${X(xMax)}" y2="${Y(0)}" stroke="currentColor" stroke-width="2" />
        <line x1="${X(0)}" y1="${Y(yMin)}" x2="${X(0)}" y2="${Y(yMax)}" stroke="currentColor" stroke-width="2" />
        <text x="${X(xMax) + 8}" y="${Y(0) + 4}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">x</text>
        <text x="${X(0)}" y="${Y(yMax) - 7}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">y</text>
        <text x="${X(0) - 4}" y="${Y(0) + 13}" text-anchor="end" font-size="10" fill="currentColor">0</text>
        <line x1="${X(xL).toFixed(2)}" y1="${Y(slope * xL + yInt).toFixed(2)}" x2="${X(xR).toFixed(2)}" y2="${Y(slope * xR + yInt).toFixed(2)}" stroke="currentColor" stroke-width="3" />`;

    const figure = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${size} ${size}" style="width:100%;height:auto;display:block;color:inherit;">${svg}</svg></div>`;

    // 4. Explanation
    const explanation = `Choice ${correctOption.letter} is correct. The line shown is the graph of $y = f(x) + ${V}$. Adding $${V}$ to $f(x)$ moves the graph of $y = f(x)$ up but does not change its slope. The line goes ${sc > 0 ? 'up' : 'down'} from left to right, so its slope is ${word(sc)}. Since $c$ is positive, the coefficient of $x$ in $f(x)$ must be $${cTex(sc)}$. The line crosses the $y$-axis at $(0, ${yInt})$, so $f(0) + ${V} = ${yInt}$. Subtracting $${V}$ from both sides gives $f(0) = ${sd * d}$, which is ${word(sd)}. Since $d$ is positive, the constant term of $f(x)$ must be $${dTex(sd)}$. Therefore, $${form(sd, sc)}$ could define $f$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The graph of $y = f(x) + ${V}$ is shown, where $f$ is a linear function. If $c$ and $d$ are positive constants, which equation could define $f$?`,
      figureCode: figure,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

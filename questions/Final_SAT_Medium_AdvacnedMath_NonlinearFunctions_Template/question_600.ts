import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 600
 *
 * Before: the stem asked "Which of the following is the graph", but the figure above the choices
 * already showed the correct graph (dots only, with odd tick labels such as 78 and 152), and the
 * choices were sentences ("Graph of a decreasing exponential function."), two of them saying the
 * same thing. Now there is no figure in the stem; the four choices are graphs drawn as SVG, each
 * a real slip: the correct y = c(b^x), the coefficient and base switched y = b(c^x), the
 * product taken first y = (cb)^x, and the reciprocal base y = c(1/b)^x. Each graph labels two of
 * its points so it can be checked against the equation.
 */

export const generator_600 = {
  metadata: {
    id: "600",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // coefficient c and base b, different so that switching them gives a different graph
    let c: number, b: number;
    do {
      c = getRandomInt(2, 6);
      b = getRandomInt(2, 4);
    } while (c === b);
    const cb = c * b;

    // One shared window for all four graphs
    const xmin = -2, xmax = 2;
    const rawTop = cb * 1.3;
    const steps = [1, 2, 4, 5, 10];
    const ystep = steps.find((s) => rawTop / s <= 8) ?? 10;
    const ymax = Math.ceil(rawTop / ystep) * ystep;
    const ymin = -ystep;

    const graph = (f: (x: number) => number, pts: [number, number][]): string => {
      const W = 220, H = 200, L = 30, R = 10, T = 10, B = 22;
      // coordinates rounded to one decimal place to keep the SVG source short
      const r1 = (v: number) => Math.round(v * 10) / 10;
      const mx = (x: number) => r1(L + (x - xmin) / (xmax - xmin) * (W - L - R));
      const my = (y: number) => r1(T + (ymax - y) / (ymax - ymin) * (H - T - B));
      let s = '';
      // grid
      for (let x = xmin; x <= xmax; x++) {
        s += `<line x1="${mx(x)}" y1="${my(ymin)}" x2="${mx(x)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="0.5" opacity="0.2"/>`;
      }
      for (let y = ymin; y <= ymax; y += ystep) {
        s += `<line x1="${mx(xmin)}" y1="${my(y)}" x2="${mx(xmax)}" y2="${my(y)}" stroke="currentColor" stroke-width="0.5" opacity="0.2"/>`;
      }
      // axes
      s += `<line x1="${mx(xmin)}" y1="${my(0)}" x2="${mx(xmax)}" y2="${my(0)}" stroke="currentColor" stroke-width="1.2"/>`;
      s += `<line x1="${mx(0)}" y1="${my(ymin)}" x2="${mx(0)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="1.2"/>`;
      s += `<text x="${mx(xmax) - 2}" y="${my(0) - 4}" text-anchor="end" font-size="11" font-style="italic" fill="currentColor">x</text>`;
      s += `<text x="${mx(0) + 5}" y="${my(ymax) + 10}" font-size="11" font-style="italic" fill="currentColor">y</text>`;
      // tick labels
      for (let x = xmin; x <= xmax; x++) {
        if (x === 0) continue;
        s += `<text x="${mx(x)}" y="${my(0) + 12}" text-anchor="middle" font-size="9" fill="currentColor">${x}</text>`;
      }
      for (let y = ystep; y <= ymax; y += ystep) {
        s += `<text x="${mx(0) - 4}" y="${my(y) + 3}" text-anchor="end" font-size="9" fill="currentColor">${y}</text>`;
      }
      s += `<text x="${mx(0) - 4}" y="${my(0) + 12}" text-anchor="end" font-size="9" fill="currentColor">O</text>`;
      // curve, clipped to the window
      const segs: string[][] = [];
      let cur: string[] = [];
      for (let x = xmin; x <= xmax + 1e-9; x += 0.02) {
        const y = f(x);
        if (y > ymax) { if (cur.length) segs.push(cur); cur = []; continue; }
        cur.push(`${mx(x)},${my(y)}`);
      }
      if (cur.length) segs.push(cur);
      segs.forEach((p) => { s += `<path d="M${p.join('L')}" fill="none" stroke="#2563eb" stroke-width="2"/>`; });
      // labeled points
      pts.forEach(([px, py]) => {
        s += `<circle cx="${mx(px)}" cy="${my(py)}" r="3" fill="#2563eb"/>`;
        // the label at x = 0 goes right of the y-axis; others go left of their point, clear of the tick labels
        const right = px === 0;
        s += `<text x="${mx(px) + (right ? 6 : -6)}" y="${my(py) - 5}" text-anchor="${right ? 'start' : 'end'}" font-size="10" fill="currentColor">(${px}, ${py})</text>`;
      });
      // offsets such as my(y) + 3 can bring back float noise (126.30000000000001): round every decimal
      s = s.replace(/\d+\.\d+/g, (m) => String(Math.round(parseFloat(m) * 10) / 10));
      return `<div style="width:100%;max-width:220px;"><svg viewBox="0,0,${W},${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${s}</svg></div>`;
    };

    const optionsData = [
      {
        text: graph((x) => c * Math.pow(b, x), [[0, c], [1, cb]]),
        isCorrect: true,
        reason: ''
      },
      {
        text: graph((x) => b * Math.pow(c, x), [[0, b], [1, cb]]),
        isCorrect: false,
        reason: `its graph passes through $(0, ${b})$, so it is the graph of $y = ${b}(${c}^x)$, which switches the coefficient and the base`
      },
      {
        text: graph((x) => Math.pow(cb, x), [[0, 1], [1, cb]]),
        isCorrect: false,
        reason: `its graph passes through $(0, 1)$, so it is the graph of $y = ${cb}^x$, which multiplies ${c} by ${b} before applying the exponent`
      },
      {
        text: graph((x) => c * Math.pow(1 / b, x), [[-1, cb], [0, c]]),
        isCorrect: false,
        reason: `its graph decreases as $x$ increases and passes through $(-1, ${cb})$, so it is the graph of $y = ${c}\\left(\\frac{1}{${b}}\\right)^x$, which uses the reciprocal of the base`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const questionText = `Which of the following is the graph in the $xy$-plane of the given equation? $$y = ${c}(${b}^x)$$`;

    const explanation = `Choice ${correctOption.letter} is correct. Substituting $x = 0$ gives $y = ${c}(${b}^0) = ${c}(1) = ${c}$, so the graph passes through $(0, ${c})$. Substituting $x = 1$ gives $y = ${c}(${b}) = ${cb}$, so the graph passes through $(1, ${cb})$. Because the base ${b} is greater than 1, $y$ increases as $x$ increases. Only the graph in choice ${correctOption.letter} is increasing and passes through both of these points. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

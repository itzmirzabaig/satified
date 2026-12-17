import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1470
 * 
 * ANALYSIS:
 * - Context: Quadratic Model fitting data.
 * - Graph: Parabola opening downward (inverted U).
 * - Identifying features: 
 *   - Leading coefficient 'a' must be negative (opens down).
 *   - y-intercept (constant term 'c') must be positive (based on typical data context like height or profit).
 *   - Axis of symmetry location (-b/2a).
 *
 * FIXED (options displayed as plain text, no LaTeX): the four equation
 * strings had no $...$ delimiters, so the option renderer showed raw
 * "y = -1.5x^2 + 20x + 700" with a caret. Now wrapped in $...$ with a
 * proper superscript (x^{2}), which the option pipeline renders as math
 * (established in Q1457). No backslash commands needed in these strings.
 * Nothing else in the file changed — values, generator, and figure are
 * untouched.
 */

export const generator_1470 = {
  metadata: {
    id: "1470",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: a projectile's height in meters was modeled with an x^2
    // coefficient of -1 to -2.5 (Earth's gravity gives about -4.9) and a launch
    // height of 500 to 800 m, and by x = 25 the model went far below 0, so the
    // curve and dots ran under the x-axis; the stem said "scatterplot above";
    // the explanation was a markdown list with no reasons for the wrong
    // choices, and two wrong choices tested the same feature. Now the data are
    // daily visitors to an exhibit (no physics), the curve stays positive on
    // the whole window, and the three wrong choices each break a different
    // feature (opens upward, vertex at negative x, negative constant).

    // 1. Math Setup: y = ax^2 + bx + c with a < 0, b > 0, c > 0
    const xMax = 24;
    let a = 0, b = 0, c = 0;
    const f = (x: number) => a * x * x + b * x + c;
    for (;;) {
      a = -getRandomInt(11, 25) / 10; // e.g. -1.5 (never -1, which would print "-1x^2")
      b = getRandomInt(20, 50); // e.g. 32
      c = getRandomInt(100, 300); // e.g. 180
      const vx = -b / (2 * a);
      if (vx >= 7 && vx <= 15 && f(xMax) >= 40) break;
    }

    const points: { x: number; y: number }[] = [];
    for (let x = 0; x <= xMax; x += 2) {
      points.push({ x, y: f(x) + getRandomInt(-12, 12) });
    }

    // 2. SVG Configuration
    const width = 400;
    const height = 300;
    const padding = { left: 60, right: 30, top: 20, bottom: 50 };

    const vertexX = -b / (2 * a);
    const vertexY = f(vertexX);
    const yStep = vertexY > 500 ? 100 : 50;
    const yMaxGraph = Math.ceil((vertexY + 30) / yStep) * yStep;

    const mapX = (x: number) => padding.left + (x / xMax) * (width - padding.left - padding.right);
    const mapY = (y: number) => height - padding.bottom - (y / yMaxGraph) * (height - padding.top - padding.bottom);

    const pointsSvg = points.map(p =>
      `<circle cx="${mapX(p.x)}" cy="${mapY(p.y)}" r="3" fill="#3b82f6" stroke="white" stroke-width="1" />`
    ).join('');

    let pathD = `M ${mapX(0)} ${mapY(c)}`;
    for (let i = 1; i <= 96; i++) {
      const x = (xMax * i) / 96;
      pathD += ` L ${mapX(x).toFixed(2)} ${mapY(f(x)).toFixed(2)}`;
    }
    const lineSvg = `<path d="${pathD}" fill="none" stroke="#3b82f6" stroke-width="2" />`;

    let ticks = '';
    for (let x = 0; x <= xMax; x += 4) {
      ticks += `<text x="${mapX(x)}" y="${height - padding.bottom + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
      ticks += `<line x1="${mapX(x)}" y1="${height - padding.bottom}" x2="${mapX(x)}" y2="${height - padding.bottom + 5}" stroke="currentColor" />`;
    }
    for (let y = 0; y <= yMaxGraph; y += yStep) {
      ticks += `<text x="${padding.left - 10}" y="${mapY(y) + 4}" text-anchor="end" font-size="12" fill="currentColor">${y}</text>`;
      ticks += `<line x1="${padding.left}" y1="${mapY(y)}" x2="${padding.left - 5}" y2="${mapY(y)}" stroke="currentColor" />`;
    }

    const svgCode = `
      <div style="width: 100%; max-width: 460px; margin: 0 auto; font-family: sans-serif;">
        <svg viewBox="0 0 ${width} ${height}" style="width: 100%; height: auto; overflow: visible;">
          <line x1="${padding.left}" y1="${height - padding.bottom}" x2="${width - padding.right}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          <line x1="${padding.left}" y1="${padding.top}" x2="${padding.left}" y2="${height - padding.bottom}" stroke="currentColor" stroke-width="2" />
          ${ticks}
          ${lineSvg}
          ${pointsSvg}
          <text x="${(padding.left + width - padding.right) / 2}" y="${height - 10}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Days since opening</text>
          <text x="15" y="${height / 2}" text-anchor="middle" transform="rotate(-90, 15, ${height / 2})" font-size="14" font-weight="bold" fill="currentColor">Visitors</text>
        </svg>
      </div>
    `;

    // 3. Options
    const absA = Math.abs(a);
    const correctEq = `$y = ${a}x^{2} + ${b}x + ${c}$`;
    const optionsData = [
      { text: correctEq, isCorrect: true, reason: '' },
      {
        text: `$y = ${absA}x^{2} + ${b}x + ${c}$`,
        isCorrect: false,
        reason: `its $x^{2}$ coefficient ${absA} is positive, so its graph would open upward, but the data rise and then fall`
      },
      {
        text: `$y = ${a}x^{2} - ${b}x + ${c}$`,
        isCorrect: false,
        reason: `with $x^{2}$ coefficient $${a}$ and $x$ coefficient $-${b}$, its vertex is at $x = -\\frac{-${b}}{2(${a})} = \\frac{${b}}{${Math.round(2 * a * 10) / 10}}$, which is negative, so the model would only decrease for $x > 0$, but the data increase at first`
      },
      {
        text: `$y = ${a}x^{2} + ${b}x - ${c}$`,
        isCorrect: false,
        reason: `its constant term $-${c}$ would give $y = -${c}$ at $x = 0$, but the data start near ${c} visitors`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The scatterplot shows the number of visitors $y$ to a temporary exhibit $x$ days after it opened, for selected days. A quadratic model of best fit is also shown. Which of the following equations best represents the model shown?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The data rise and then fall, so the model is a parabola that opens downward, which means the coefficient of $x^{2}$ is negative. The model's highest point is at a positive value of $x$ (about $x = ${Math.round(vertexX)}$), and for a parabola $y = ax^{2} + bx + c$ the vertex is at $x = -\\frac{b}{2a}$; with $a$ negative, this is positive only when $b$ is positive. At $x = 0$ the model is at about ${c} visitors, so the constant term is positive. Only $y = ${a}x^{2} + ${b}x + ${c}$ has a negative $x^{2}$ coefficient, a positive $x$ coefficient, and a positive constant term. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

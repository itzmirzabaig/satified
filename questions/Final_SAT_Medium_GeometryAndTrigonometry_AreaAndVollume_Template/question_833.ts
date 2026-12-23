import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 833
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coordinates specific, radius: 3]
 * - Difficulty factors: [Geometric figure analysis, finding center/radius from points, circumference formula]
 * - Distractor patterns: [A: r, C: diameter+1, D: r²]
 * - Constraints: [Points must define a valid circle]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Mafs: Circle with 3 points, center marked]
 */

export const generator_833 = {
  metadata: {
    id: "833",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1304): the figure used different x and y scales, so the drawn circle missed the plotted
  // top and bottom points; it was drawn in hardcoded blue, and the axes sat at the window edge with
  // no origin. One wrong choice ("adds 1 to the diameter") was no real slip, the reasons were not
  // all in "incorrect because" form, numbers sat outside math, and every draw asked for the
  // circumference using the same three points. Now the figure is drawn to scale in currentColor
  // with true axes through the origin, any three of the four ends of the horizontal and vertical
  // diameters are shown, it asks for the circumference or the area, and each wrong choice is a
  // real slip with a reason naming its value.
  generate: (): QuestionData => {
    // STEP 1: Radius, center, and what is asked. Redraw when two choices share a value
    // (for the circumference, r^2 = 4r when r = 4).
    let radius = 0, centerX = 0, centerY = 0, askArea = false;
    let optionsData: { value: number; isCorrect: boolean; reason: string }[] = [];
    do {
      radius = getRandomInt(3, 6);
      centerX = getRandomInt(radius + 1, radius + 4);
      centerY = getRandomInt(radius + 1, radius + 4);
      askArea = getRandomInt(0, 1) === 1;
      const r = radius;
      optionsData = askArea
        ? [
            { value: r * r, isCorrect: true, reason: '' },
            { value: 2 * r, isCorrect: false, reason: `$${2 * r}$ is $2r$, which gives the circumference $2\\pi r$ of the circle, not its area` },
            { value: 4 * r * r, isCorrect: false, reason: `$${4 * r * r}$ is $${2 * r}^{2}$, which uses the diameter $${2 * r}$ in place of the radius in $\\pi r^{2}$` },
            { value: r, isCorrect: false, reason: `$${r}$ is the radius itself, which forgets to square the radius in $\\pi r^{2}$` }
          ]
        : [
            { value: 2 * r, isCorrect: true, reason: '' },
            { value: r, isCorrect: false, reason: `$${r}$ is the radius itself, which uses $\\pi r$ instead of $2\\pi r$ for the circumference` },
            { value: 4 * r, isCorrect: false, reason: `$${4 * r}$ is $2(${2 * r})$, which uses the diameter $${2 * r}$ in place of the radius in $2\\pi r$` },
            { value: r * r, isCorrect: false, reason: `$${r * r}$ is $r^{2}$, which gives the area $\\pi r^{2}$ of the circle, not its circumference` }
          ];
    } while (new Set(optionsData.map(o => o.value)).size !== 4);

    // STEP 2: Three of the four ends of the horizontal and vertical diameters.
    const allPoints = [
      { x: centerX, y: centerY + radius, side: 'top' },
      { x: centerX, y: centerY - radius, side: 'bottom' },
      { x: centerX - radius, y: centerY, side: 'left' },
      { x: centerX + radius, y: centerY, side: 'right' }
    ];
    const omit = getRandomInt(0, 3);
    const points = allPoints.filter((_, i) => i !== omit);

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${opt.value}$`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Figure drawn to scale: one pixel scale for both axes, true axes through the origin.
    const xmin = -1, xmax = centerX + radius + 1;
    const ymin = -1, ymax = centerY + radius + 1;
    const P = 30;
    const u = Math.min(400 / (xmax - xmin), 400 / (ymax - ymin)); // pixels per unit, same on both axes
    const W = 2 * P + u * (xmax - xmin), H = 2 * P + u * (ymax - ymin);
    const mx = (x: number) => P + (x - xmin) * u;
    const my = (y: number) => H - P - (y - ymin) * u;
    const f = (v: number) => v.toFixed(1);
    const step = Math.max(xmax, ymax) > 12 ? 2 : 1;

    let grid = '';
    for (let x = xmin; x <= xmax; x++) {
      grid += `<line x1="${f(mx(x))}" y1="${f(my(ymin))}" x2="${f(mx(x))}" y2="${f(my(ymax))}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1"/>`;
    }
    for (let y = ymin; y <= ymax; y++) {
      grid += `<line x1="${f(mx(xmin))}" y1="${f(my(y))}" x2="${f(mx(xmax))}" y2="${f(my(y))}" stroke="currentColor" stroke-opacity="0.15" stroke-width="1"/>`;
    }
    const axes =
      `<line x1="${f(mx(xmin))}" y1="${f(my(0))}" x2="${f(mx(xmax) + 10)}" y2="${f(my(0))}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${f(mx(0))}" y1="${f(my(ymin))}" x2="${f(mx(0))}" y2="${f(my(ymax) - 10)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${f(mx(xmax) + 14)}" y="${f(my(0) + 4)}" font-size="13" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${f(mx(0) + 6)}" y="${f(my(ymax) - 4)}" font-size="13" font-style="italic" fill="currentColor">y</text>` +
      `<text x="${f(mx(0) - 5)}" y="${f(my(0) + 14)}" text-anchor="end" font-size="11" fill="currentColor">0</text>`;
    let ticks = '';
    for (let x = step; x <= xmax; x += step) {
      ticks += `<text x="${f(mx(x))}" y="${f(my(0) + 14)}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
    }
    for (let y = step; y <= ymax; y += step) {
      ticks += `<text x="${f(mx(0) - 5)}" y="${f(my(y) + 4)}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
    }

    const circle = `<circle cx="${f(mx(centerX))}" cy="${f(my(centerY))}" r="${f(radius * u)}" fill="none" stroke="currentColor" stroke-width="2"/>`;
    // Point labels sit inside the circle so they never collide with the axes or tick labels.
    const pts = points.map(pt => {
      const px = mx(pt.x), py = my(pt.y);
      const lab =
        pt.side === 'top' ? { x: px, y: py + 22, a: 'middle' } :
        pt.side === 'bottom' ? { x: px, y: py - 11, a: 'middle' } :
        pt.side === 'left' ? { x: px + 7, y: py - 8, a: 'start' } :
        { x: px - 7, y: py - 8, a: 'end' };
      return `<circle cx="${f(px)}" cy="${f(py)}" r="4" fill="currentColor"/>` +
        `<text x="${f(lab.x)}" y="${f(lab.y)}" text-anchor="${lab.a}" font-size="12" fill="currentColor">(${pt.x}, ${pt.y})</text>`;
    }).join('');
    const center =
      `<circle cx="${f(mx(centerX))}" cy="${f(my(centerY))}" r="3" fill="currentColor"/>` +
      `<text x="${f(mx(centerX) + 6)}" y="${f(my(centerY) + 16)}" font-size="13" font-style="italic" fill="currentColor">O</text>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${f(W)} ${f(H)}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${grid}${axes}${ticks}${circle}${pts}${center}</svg></div>`;

    // STEP 5: Explanation.
    const r = radius;
    const ptList = `$(${points[0].x}, ${points[0].y})$, $(${points[1].x}, ${points[1].y})$, and $(${points[2].x}, ${points[2].y})$`;
    const finish = askArea
      ? `The area of a circle is $A = \\pi r^{2}$, so the area of this circle is $\\pi(${r})^{2} = ${r * r}\\pi$. Therefore, $k = ${r * r}$.`
      : `The circumference of a circle is $C = 2\\pi r$, so the circumference of this circle is $2\\pi(${r}) = ${2 * r}\\pi$. Therefore, $k = ${2 * r}$.`;
    const explanation =
      `Choice ${correctOption.letter} is correct. Each of the points ${ptList} differs from the point $(${centerX}, ${centerY})$ in only one coordinate, and by $${r}$, so each of them is $${r}$ units from $(${centerX}, ${centerY})$. ` +
      `Since $(${centerX}, ${centerY})$ is the same distance from all three points on the circle, it is the center $O$, and the radius of the circle is $r = ${r}$. ${finish} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `The circle shown in the $xy$-plane has center $O$ and passes through the three labeled points. The ${askArea ? 'area' : 'circumference'} of the circle is $k\\pi$, where $k$ is a constant. What is the value of $k$?`,
      figureCode: figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

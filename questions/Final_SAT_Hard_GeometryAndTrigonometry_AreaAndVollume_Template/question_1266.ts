import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1266
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [points: (-6,4) to (3,10), area: 36√13]
 * - Difficulty factors: [Distance formula, right triangle area with one leg given]
 * - Distractor patterns: [A: leg2/2, B: leg2 (correct), C: given-leg length, D: wrong multiple]
 * - Constraints: [Must work out to clean answer; given leg is an irrational radical]
 * - Question type: [Multiple choice text]
 * - Figure generation: [Line segment SVG]
 */

export const generator_1266 = {
  metadata: {
    id: "1266",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Simplify a square root: sqrt(n) = coeff * sqrt(remain).
    const simplifyRadical = (n: number): [number, number] => {
      let coeff = 1;
      let remaining = n;
      for (let i = 2; i * i <= remaining; i++) {
        while (remaining % (i * i) === 0) {
          coeff *= i;
          remaining /= i * i;
        }
      }
      return [coeff, remaining];
    };

    // Canonical radical string: drops \sqrt{1}, drops coefficient 1.
    const radStr = (coeff: number, remain: number): string => {
      if (remain === 1) return coeff.toString();      // perfect square -> integer
      if (coeff === 1) return `\\sqrt{${remain}}`;     // no coefficient
      return `${coeff}\\sqrt{${remain}}`;
    };

    // Before: the wrong-choice reasons were assigned by position after the
    // shuffle, so a reason often described a different choice (the given leg was
    // called "omits the factor of 2"), one choice had the vague reason "an error
    // in applying the area formula", the other leg was called x (clashing with
    // the x-axis), and the figure used different scales on the two axes with no
    // grid. Now every option carries its own reason, every wrong choice is a real
    // slip, and the figure is drawn on a square grid with equal unit lengths.
    let x1 = 0, y1 = 0, x2 = 0, y2 = 0;
    let dx = 0, dy = 0, distanceSquared = 0, distCoeff = 1, distRemain = 1;
    let leg2 = 0;
    let tries = 0;
    while (tries++ < 200) {
      x1 = getRandomInt(-8, -4);
      y1 = getRandomInt(2, 6);
      x2 = getRandomInt(2, 6);
      y2 = getRandomInt(7, 12);
      dx = x2 - x1;
      dy = y2 - y1;
      distanceSquared = dx * dx + dy * dy;
      [distCoeff, distRemain] = simplifyRadical(distanceSquared);
      // The given leg must be irrational so it never collides with the integer choices.
      if (distRemain === 1) continue;
      break;
    }
    leg2 = getRandomInt(6, 18) * 4;   // multiple of 4 so leg2/2 and leg2/4 are integers

    const legString = radStr(distCoeff, distRemain);
    const areaString = radStr((leg2 / 2) * distCoeff, distRemain);
    const legDerivation = distCoeff > 1
      ? `\\sqrt{${distanceSquared}} = ${legString}`
      : `${legString}`;

    const optionsData = [
      { text: `${leg2}`, isCorrect: true, reason: '' },
      { text: `${leg2 / 2}`, isCorrect: false, reason: `${leg2 / 2} is the result of taking the area to be the full product of the legs, leaving out the factor of $\\frac{1}{2}$` },
      { text: `${leg2 / 4}`, isCorrect: false, reason: `${leg2 / 4} is the result of dividing the area by $2$ instead of multiplying it by $2$ when undoing the factor of $\\frac{1}{2}$` },
      { text: legString, isCorrect: false, reason: `$${legString}$ is the length of the given leg, not the other leg` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // ---- Figure: equal unit lengths on both axes, light unit grid, x-axis always visible.
    const xmin = x1 - 1;
    const xmax = x2 + 1;
    const ymin = -1;
    const ymax = y2 + 1;
    const U = 22, P = 30;
    const W = 2 * P + U * (xmax - xmin);
    const H = 2 * P + U * (ymax - ymin);
    const mx = (x: number) => P + (x - xmin) * U;
    const my = (y: number) => H - P - (y - ymin) * U;

    let inner = '';
    for (let x = xmin; x <= xmax; x++) {
      inner += `<line x1="${mx(x)}" y1="${my(ymin)}" x2="${mx(x)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="0.5" opacity="0.18"/>`;
    }
    for (let y = ymin; y <= ymax; y++) {
      inner += `<line x1="${mx(xmin)}" y1="${my(y)}" x2="${mx(xmax)}" y2="${my(y)}" stroke="currentColor" stroke-width="0.5" opacity="0.18"/>`;
    }
    // Axes.
    inner += `<line x1="${mx(xmin)}" y1="${my(0)}" x2="${mx(xmax)}" y2="${my(0)}" stroke="currentColor" stroke-width="1.5"/>`;
    inner += `<line x1="${mx(0)}" y1="${my(ymin)}" x2="${mx(0)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="1.5"/>`;
    inner += `<text x="${mx(xmax) + 6}" y="${my(0) + 4}" font-size="12" font-style="italic" fill="currentColor">x</text>`;
    inner += `<text x="${mx(0)}" y="${my(ymax) - 6}" text-anchor="middle" font-size="12" font-style="italic" fill="currentColor">y</text>`;
    // Tick labels every 2 units.
    for (let x = xmin; x <= xmax; x++) {
      if (x === 0 || x % 2 !== 0) continue;
      inner += `<text x="${mx(x)}" y="${my(0) + 14}" text-anchor="middle" font-size="10" fill="currentColor">${x}</text>`;
    }
    for (let y = 1; y <= ymax; y++) {
      if (y % 2 !== 0) continue;
      inner += `<text x="${mx(0) - 5}" y="${my(y) + 3.5}" text-anchor="end" font-size="10" fill="currentColor">${y}</text>`;
    }
    // Segment.
    inner += `<line x1="${mx(x1)}" y1="${my(y1)}" x2="${mx(x2)}" y2="${my(y2)}" stroke="#3b82f6" stroke-width="2.5"/>`;
    inner += `<circle cx="${mx(x1)}" cy="${my(y1)}" r="3.5" fill="#3b82f6"/>`;
    inner += `<circle cx="${mx(x2)}" cy="${my(y2)}" r="3.5" fill="#3b82f6"/>`;
    inner += `<text x="${mx(x1)}" y="${my(y1) + 18}" text-anchor="middle" font-size="12" fill="currentColor">(${x1}, ${y1})</text>`;
    inner += `<text x="${mx(x2)}" y="${my(y2) - 9}" text-anchor="middle" font-size="12" fill="currentColor">(${x2}, ${y2})</text>`;

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>`;

    const x1Str = x1 < 0 ? `(${x1})` : `${x1}`;
    return {
      questionText: `The line segment shown in the $xy$-plane represents one of the legs of a right triangle. The area of this triangle is $${areaString}$ square units. What is the length, in units, of the other leg of this triangle?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The given leg is the segment from $(${x1}, ${y1})$ to $(${x2}, ${y2})$, so by the distance formula its length is $\\sqrt{(${x2} - ${x1Str})^2 + (${y2} - ${y1})^2} = \\sqrt{${dx * dx} + ${dy * dy}} = ${legDerivation}$. The area of a right triangle is half the product of its legs. If $b$ is the length of the other leg, then $${areaString} = \\frac{1}{2}(${legString})b$. Multiplying both sides by $2$ gives $${radStr(leg2 * distCoeff, distRemain)} = (${legString})b$, so $b = ${leg2}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

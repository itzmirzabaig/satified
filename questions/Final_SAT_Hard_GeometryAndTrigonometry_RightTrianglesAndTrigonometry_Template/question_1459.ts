import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1459
 *
 * ANALYSIS:
 * - Figure: Trapezoid made of 3 congruent equilateral triangles
 *   (two pointing up along the bottom, one inverted between them).
 * - Given: Perimeter of the entire figure (5 sides of a triangle).
 * - Find: Area of the shaded region (1 or 2 of the triangles).
 *
 * Fix (review): the explanation used markdown bold and numbered lines, the wrong
 * choices had no reasons, the figure was filled blue, and the shaded region was
 * always the same two triangles. Now the explanation is plain sentences with a
 * reason per wrong choice, the figure uses currentColor at true proportions, and
 * the number and position of shaded triangles vary between draws.
 */

export const generator_1459 = {
  metadata: {
    id: "1459",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Even side keeps s^2/4 an integer.
    const side = getRandomInt(4, 12) * 2;
    const perimeter = side * 5;
    const sSquared = side * side;
    const quarter = sSquared / 4; // coefficient of sqrt(3) for one triangle

    // Number of shaded triangles (1 or 2) and which ones.
    const k = getRandomElement([1, 2]);
    const shadedIdx = shuffle([0, 1, 2]).slice(0, k);

    // Figure: side drawn as 120 px, height 120*sqrt(3)/2.
    const d = 120;
    const hh = Math.round((Math.sqrt(3) / 2) * d * 100) / 100;
    const yb = 10 + hh;
    const yt = 10;
    const P1 = `10,${yb}`;
    const P2 = `${10 + d},${yb}`;
    const P3 = `${10 + 2 * d},${yb}`;
    const P4 = `${10 + 1.5 * d},${yt}`;
    const P5 = `${10 + 0.5 * d},${yt}`;
    const tris = [`${P1} ${P2} ${P5}`, `${P5} ${P2} ${P4}`, `${P2} ${P3} ${P4}`];
    const polys = tris
      .map((pts, i) => `<polygon points="${pts}" fill="${shadedIdx.includes(i) ? 'currentColor' : 'none'}" fill-opacity="0.3" stroke="currentColor" stroke-width="2" stroke-linejoin="round" />`)
      .join('');
    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${20 + 2 * d} ${Math.ceil(yb + 10)}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${polys}</svg></div>`;

    const correctCoeff = k * quarter;
    const unshadedCoeff = (3 - k) * quarter;
    const wholeCoeff = 3 * quarter;
    const noQuarterCoeff = k * sSquared;
    const makeOption = (val: number) => `$${val}\\sqrt{3}$`;

    const optionsData = [
      { text: makeOption(correctCoeff), isCorrect: true, reason: '' },
      {
        text: makeOption(unshadedCoeff),
        isCorrect: false,
        reason: `$${unshadedCoeff}\\sqrt{3}$ is the area of the unshaded region, made of ${3 - k === 1 ? 'one triangle' : 'two triangles'}, not the shaded region`
      },
      {
        text: makeOption(wholeCoeff),
        isCorrect: false,
        reason: `$${wholeCoeff}\\sqrt{3}$ is the area of the whole figure, all three triangles, not only the shaded region`
      },
      {
        text: makeOption(noQuarterCoeff),
        isCorrect: false,
        reason: `$${noQuarterCoeff}\\sqrt{3}$ results from using $s^2\\sqrt{3}$ for the area of each triangle, forgetting to divide by $4$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const shadedStep = k === 1
      ? `The shaded region is one of the triangles, so its area is $${correctCoeff}\\sqrt{3}$.`
      : `The shaded region is made of two of the triangles, so its area is $2(${quarter}\\sqrt{3}) = ${correctCoeff}\\sqrt{3}$.`;

    return {
      questionText: `The figure shown is composed of three congruent equilateral triangles. If the perimeter of the figure is ${perimeter}, what is the area of the shaded region?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Let $s$ be the side length of each triangle. The boundary of the figure is made of 5 sides of the triangles: two along the bottom, one along the top, and the two slanted outer sides. So $5s = ${perimeter}$, which gives $s = ${side}$. The area of an equilateral triangle with side length $s$ is $\\frac{\\sqrt{3}}{4}s^2$, so each triangle has area $\\frac{\\sqrt{3}}{4}(${side})^2 = \\frac{${sSquared}\\sqrt{3}}{4} = ${quarter}\\sqrt{3}$. ${shadedStep} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

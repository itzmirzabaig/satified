import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1460
 *
 * ANALYSIS:
 * - Context: Square inscribed in a circle.
 * - Given: Radius r = k*sqrt(2).
 * - Find: Perimeter of the square.
 * - Logic: diagonal of the square = diameter = 2k*sqrt(2), so s = 2k and P = 8k.
 *
 * Fix (review): the explanation used markdown bold and numbered lines with
 * \times, the wrong choices had no reasons, and the square was filled blue.
 * Now the explanation is plain sentences with a reason per wrong choice (each a
 * real slip: radius used as the diagonal, radius used as the side, diameter used
 * as the side), and the figure uses currentColor only.
 */

export const generator_1460 = {
  metadata: {
    id: "1460",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const k = getRandomInt(5, 12);
    const radiusDisplay = `${k}\\sqrt{2}`;
    const sideLength = 2 * k;
    const perimeter = 4 * sideLength;

    // Figure: circle with inscribed square and a dashed radius to a vertex.
    const size = 240;
    const cx = size / 2;
    const cy = size / 2;
    const rDraw = 100;
    const corners = [45, 135, 225, 315].map(deg => {
      const rad = deg * Math.PI / 180;
      return {
        x: Math.round((cx + rDraw * Math.cos(rad)) * 100) / 100,
        y: Math.round((cy - rDraw * Math.sin(rad)) * 100) / 100
      };
    });
    const svgCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${size} ${size}" style="width:100%;max-width:280px;height:auto;display:block;margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
<circle cx="${cx}" cy="${cy}" r="${rDraw}" fill="none" stroke="currentColor" stroke-width="2" />
<polygon points="${corners.map(p => `${p.x},${p.y}`).join(' ')}" fill="none" stroke="currentColor" stroke-width="2" />
<line x1="${cx}" y1="${cy}" x2="${corners[0].x}" y2="${corners[0].y}" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4" />
<text x="${cx + 8}" y="${cy - 30}" fill="currentColor" font-size="16" font-style="italic">r</text>
<circle cx="${cx}" cy="${cy}" r="3" fill="currentColor" />
</svg></div>`;

    const optionsData = [
      { text: `$${perimeter}$`, isCorrect: true, reason: '' },
      {
        text: `$${4 * k}$`,
        isCorrect: false,
        reason: `$${4 * k}$ results from using the radius $${radiusDisplay}$ as the diagonal of the square instead of the diameter, which gives a side length of $${k}$`
      },
      {
        text: `$${4 * k}\\sqrt{2}$`,
        isCorrect: false,
        reason: `$${4 * k}\\sqrt{2}$ results from using the radius $${radiusDisplay}$ as the side length of the square, giving $4(${radiusDisplay})$`
      },
      {
        text: `$${8 * k}\\sqrt{2}$`,
        isCorrect: false,
        reason: `$${8 * k}\\sqrt{2}$ results from using the diameter $${2 * k}\\sqrt{2}$ as the side length of the square instead of as its diagonal`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A square is inscribed in a circle with radius $${radiusDisplay}$ inches. What is the perimeter of the square, in inches?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. When a square is inscribed in a circle, a diagonal of the square is a diameter of the circle. The diameter is $2(${radiusDisplay}) = ${2 * k}\\sqrt{2}$ inches. A square with side length $s$ has a diagonal of length $s\\sqrt{2}$, so $s\\sqrt{2} = ${2 * k}\\sqrt{2}$, which gives $s = ${sideLength}$. The perimeter of the square is $4s = 4(${sideLength}) = ${perimeter}$ inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

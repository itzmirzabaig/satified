import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1309
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [centers vary, radius: 4, checking y-intercept tangency]
 * - Difficulty factors: [Tangency condition: distance from center to y-axis equals radius]
 * - Distractor patterns: [Wrong axis, wrong distance calculation]
 * - Constraints: [For y-axis tangency: |h| = r]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Review fix: two wrong choices were the same idea (center a few units too far from the y-axis),
 * all four choices shared one right side so only the x-terms mattered, the explanation used h
 * and r without defining them, and reasons did not name their choices. Now the wrong choices are
 * real slips: a circle tangent to the x-axis instead of the y-axis, comparing the center's
 * x-coordinate with r^2 (the number on the right side) instead of r, and a circle whose center
 * is on the y-axis. Each choice has its own radius, and k can be negative.
 */

export const generator_1309 = {
  metadata: {
    id: "1309",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const sgn = () => (Math.random() < 0.5 ? 1 : -1);
    const xTerm = (c: number) => (c === 0 ? `x^{2}` : c > 0 ? `(x-${c})^{2}` : `(x+${Math.abs(c)})^{2}`);
    const yTerm = (c: number) => (c === 0 ? `y^{2}` : c > 0 ? `(y-${c})^{2}` : `(y+${Math.abs(c)})^{2}`);
    const eq = (h: number, k: number, r: number) => `${xTerm(h)}+${yTerm(k)}=${r * r}`;
    const pt = (h: number, k: number) => `$(${h}, ${k})$`;

    for (let attempt = 0; attempt < 200; attempt++) {
      // Correct: |h| = r, tangent to the y-axis.
      const r1 = getRandomInt(3, 9);
      const h1 = sgn() * r1;
      const k1 = sgn() * getRandomInt(2, 12);
      if (Math.abs(k1) === r1) continue; // would also be tangent to the x-axis

      // Slip 1: tangent to the x-axis (|k| = r) instead of the y-axis; |h| > r so it misses the y-axis.
      const r2 = getRandomInt(3, 9);
      const k2 = sgn() * r2;
      const h2 = sgn() * (r2 + getRandomInt(2, 5));

      // Slip 2: compares |h| with the number on the right side (r^2) instead of with r.
      const r3 = getRandomInt(2, 4);
      const h3 = sgn() * r3 * r3;
      const k3 = sgn() * getRandomInt(2, 12);
      if (Math.abs(k3) === r3) continue;

      // Slip 3: center on the y-axis, so the y-axis passes through the center and meets the circle twice.
      const r4 = getRandomInt(3, 9);
      const k4 = sgn() * getRandomInt(2, 12);

      const texts = [eq(h1, k1, r1), eq(h2, k2, r2), eq(h3, k3, r3), eq(0, k4, r4)];
      if (new Set(texts).size !== 4) continue;
      if (new Set([r1, r2, r3, r4]).size < 3) continue; // keep the right sides from all matching

      const optionsData = [
        { text: texts[0], isCorrect: true, reason: '' },
        {
          text: texts[1],
          isCorrect: false,
          reason: `$${texts[1]}$ has center ${pt(h2, k2)} and radius ${r2}; it is tangent to the $x$-axis because $|${k2}|=${r2}$, but its center is ${Math.abs(h2)} units from the $y$-axis, more than the radius, so it does not meet the $y$-axis at all`
        },
        {
          text: texts[2],
          isCorrect: false,
          reason: `$${texts[2]}$ has center ${pt(h3, k3)} and radius $\\sqrt{${r3 * r3}}=${r3}$, not ${r3 * r3}; its center is ${Math.abs(h3)} units from the $y$-axis, more than the radius, so it does not meet the $y$-axis at all`
        },
        {
          text: texts[3],
          isCorrect: false,
          reason: `$${texts[3]}$ has center ${pt(0, k4)}, which is on the $y$-axis, so the $y$-axis passes through the inside of the circle and meets it at two points, $(0, ${k4 + r4})$ and $(0, ${k4 - r4})$`
        }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));

      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `Which of the following equations represents a circle in the $xy$-plane that intersects the $y$-axis at exactly one point?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The graph of $(x-h)^{2}+(y-k)^{2}=r^{2}$ is a circle with center $(h, k)$ and radius $r$. The distance from the center to the $y$-axis is $|h|$. The circle meets the $y$-axis at exactly one point (it is tangent to the $y$-axis) when this distance equals the radius. The circle $${texts[0]}$ has center ${pt(h1, k1)} and radius $\\sqrt{${r1 * r1}}=${r1}$, and its center is $|${h1}|=${r1}$ units from the $y$-axis, so it touches the $y$-axis only at $(0, ${k1})$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1309: could not build distinct choices');
  }
};

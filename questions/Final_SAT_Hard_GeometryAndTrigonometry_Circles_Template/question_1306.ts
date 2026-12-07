import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1306
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (6, -5), point P: (10, -5), radius: 4]
 * - Difficulty factors: [Diameter endpoints, center as midpoint]
 * - Distractor patterns: [Wrong diameter, perpendicular diameter]
 * - Constraints: [Center is midpoint of diameter]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Review fix: \\\\overline and \\\\frac were double escaped, so the page showed "overlinePQ" and
 * "frac15+xQ2"; the explanation printed "2(-8) - -8"; choices were plain text with hyphen
 * negatives; P was always straight to the right of the center; and the wrong choices (ends of the
 * perpendicular diameter, the center) were not slips a student makes when solving. Now P is any
 * point on the circle and the wrong choices are real slips: reading the center with the wrong
 * signs, treating P as the midpoint of the center and Q, and subtracting the center from P.
 */

export const generator_1306 = {
  metadata: {
    id: "1306",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const nz = (lo: number, hi: number) => (Math.random() < 0.5 ? -1 : 1) * getRandomInt(lo, hi);
    const pt = (x: number, y: number) => `$(${x}, ${y})$`;
    const shift = (v: string, c: number) => `(${v}${c > 0 ? '-' : '+'}${Math.abs(c)})^{2}`;
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    for (let attempt = 0; attempt < 200; attempt++) {
      const h = nz(2, 9);
      const k = nz(2, 9);
      const dx = getRandomInt(-6, 6);
      const dy = getRandomInt(-6, 6);
      if (dx === 0 && dy === 0) continue;
      if (Math.abs(dx) + Math.abs(dy) < 3) continue;
      const r2 = dx * dx + dy * dy;

      const px = h + dx, py = k + dy;
      if (px === 0 || py === 0) continue; // avoids "0+x_Q" and "2(3)-0" in the explanation
      const qx = 2 * h - px, qy = 2 * k - py;

      // Slip 1: reads the center from the equation with the wrong signs, (-h, -k).
      const s1 = [-2 * h - px, -2 * k - py];
      // Slip 2: treats P as the midpoint of the center and Q, so Q = 2P - center.
      const s2 = [2 * px - h, 2 * py - k];
      // Slip 3: subtracts the center from P, which only gives the horizontal and vertical distances.
      const s3 = [px - h, py - k];

      const all = [[qx, qy], s1, s2, s3].map(c => c.join(','));
      if (new Set(all).size !== 4) continue;

      const optionsData = [
        { text: pt(qx, qy), isCorrect: true, reason: '' },
        { text: pt(s1[0], s1[1]), isCorrect: false, reason: `${pt(s1[0], s1[1])} results from reading the center as $(${-h}, ${-k})$ instead of $(${h}, ${k})$; in the form $(x-h)^{2}+(y-k)^{2}$, each coordinate of the center has the opposite sign of the number written next to $x$ or $y$` },
        { text: pt(s2[0], s2[1]), isCorrect: false, reason: `${pt(s2[0], s2[1])} is the point that makes $P$ the midpoint of the center and $Q$, which lies outside the circle; the center, not $P$, is the midpoint of the diameter` },
        { text: pt(s3[0], s3[1]), isCorrect: false, reason: `${pt(s3[0], s3[1])} is $P$ minus the center, which gives the horizontal and vertical distances from the center to $P$, not the coordinates of $Q$` }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));

      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `In the $xy$-plane, the graph of the equation $${shift('x', h)}+${shift('y', k)}=${r2}$ is a circle. Point $P$ is on the circle and has coordinates $(${px}, ${py})$. If $\\overline{PQ}$ is a diameter of the circle, what are the coordinates of point $Q$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The equation has the form $(x-h)^{2}+(y-k)^{2}=r^{2}$, so the center of the circle is $(${h}, ${k})$. The center is the midpoint of the diameter $\\overline{PQ}$. If $Q=(x_Q, y_Q)$, then $\\frac{${px}+x_Q}{2}=${h}$ and $\\frac{${py}+y_Q}{2}=${k}$. Solving gives $x_Q=2(${h})-${p(px)}=${qx}$ and $y_Q=2(${k})-${p(py)}=${qy}$, so $Q=(${qx}, ${qy})$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1306: could not build distinct choices');
  }
};

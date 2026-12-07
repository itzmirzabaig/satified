import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1312
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (h in [-6,-2], k in [-2,4]), radius r in [4,8]]
 * - Difficulty factors: [Testing interior vs exterior, distance formula]
 * - Distractor patterns: [Choosing an interior point / the center instead of the exterior point]
 * - Constraints: [A point is NOT in the interior when its distance from the center is >= radius]
 * - Question type: [Figure -> Multiple Choice Text]
 * - Figure generation: [None — SVG circle figure removed per review]
 *
 * FIXED:
 * - Removed the SVG figure entirely: the stem states the full circle
 *   equation, so the question remains fully answerable. This also removed an
 *   answer leak — the old figure drew the exterior point (the correct answer)
 *   in blue with its coordinates labeled.
 * - Correct sign handling for BOTH h and k in the circle equation (k could be
 *   negative, which previously produced "(y--2)").
 *
 * Review fix (second pass): the correct point was always far to the right of the center while
 * the wrong choices were the center and points within 2 units of it, so the answer was obvious
 * by eye; reasons were generic and named no values; choices were plain text with hyphen
 * negatives; the explanation used a rounded distance. Now the correct point is just outside the
 * circle in a random direction, and each wrong choice is an interior point that looks exterior
 * under a real slip: adding the horizontal and vertical distances instead of using the distance
 * formula, comparing the squared distance with r instead of r^2, or reading the center with the
 * wrong signs. All comparisons use exact squared distances.
 */

export const generator_1312 = {
  metadata: {
    id: "1312",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const sgn = () => (Math.random() < 0.5 ? -1 : 1);
    const pt = (x: number, y: number) => `$(${x}, ${y})$`;
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const d2Text = (x: number, y: number, cx: number, cy: number) =>
      `(${x}-${p(cx)})^{2}+(${y}-${p(cy)})^{2}=${(x - cx) ** 2}+${(y - cy) ** 2}=${(x - cx) ** 2 + (y - cy) ** 2}`;

    for (let attempt = 0; attempt < 500; attempt++) {
      const h = sgn() * getRandomInt(2, 6);
      const k = sgn() * getRandomInt(2, 6);
      const r = getRandomInt(5, 9);
      const r2 = r * r;

      // Correct: just outside, offsets (r, 1 or 2) in a random direction and orientation.
      const a = getRandomInt(1, 2);
      const swap = Math.random() < 0.5;
      const cdx = sgn() * (swap ? a : r), cdy = sgn() * (swap ? r : a);
      const cx = h + cdx, cy = k + cdy;

      // Slip 1: |dx| + |dy| > r but dx^2 + dy^2 < r^2 (adds the distances instead of using the distance formula).
      const t1 = getRandomInt(2, r - 1), t2 = getRandomInt(2, r - 1);
      if (!(t1 + t2 > r && t1 * t1 + t2 * t2 < r2)) continue;
      const tx = h + sgn() * t1, ty = k + sgn() * t2;

      // Slip 2: r < dx^2 + dy^2 < r^2 and |dx| + |dy| <= r (compares the squared distance with r).
      const s1 = getRandomInt(1, r - 1), s2 = getRandomInt(1, r - 1);
      const sd2 = s1 * s1 + s2 * s2;
      if (!(sd2 > r && sd2 < r2 && s1 + s2 <= r)) continue;
      const sx = h + sgn() * s1, sy = k + sgn() * s2;

      // Slip 3: inside the true circle, outside the circle centered at (-h, -k) (center read with wrong signs).
      const w1 = getRandomInt(1, r - 1), w2 = getRandomInt(1, r - 1); // at least 1 so no "0+" terms
      const wx = h + Math.sign(h) * w1, wy = k + Math.sign(k) * w2;
      const wTrue = (wx - h) ** 2 + (wy - k) ** 2;
      const wWrong = (wx + h) ** 2 + (wy + k) ** 2;
      if (!(wTrue < r2 && wWrong > r2)) continue;
      // Keep slip 3 from also fitting slips 1 or 2, so each reason is the only story for its point.
      if (Math.abs(wx - h) + Math.abs(wy - k) > r || wTrue > r) continue;

      const pts = [[cx, cy], [tx, ty], [sx, sy], [wx, wy]].map(q => q.join(','));
      if (new Set(pts).size !== 4) continue;
      if (pts.includes(`${h},${k}`)) continue;

      const optionsData = [
        { text: pt(cx, cy), isCorrect: true, reason: '' },
        {
          text: pt(tx, ty),
          isCorrect: false,
          reason: `${pt(tx, ty)} is ${t1} units horizontally and ${t2} units vertically from the center, and $${t1}+${t2}=${t1 + t2}$ is greater than ${r}, but the distance is not the sum of these; its squared distance from the center is $${d2Text(tx, ty, h, k)}$, which is less than ${r2}, so it is in the interior`
        },
        {
          text: pt(sx, sy),
          isCorrect: false,
          reason: `${pt(sx, sy)} has squared distance $${d2Text(sx, sy, h, k)}$ from the center; ${sd2} is greater than the radius ${r}, but it must be compared with $r^{2}=${r2}$, and $${sd2}<${r2}$, so it is in the interior`
        },
        {
          text: pt(wx, wy),
          isCorrect: false,
          reason: `${pt(wx, wy)} is outside the circle only if the center is read as $(${-h}, ${-k})$; using the correct center $(${h}, ${k})$, its squared distance is $${d2Text(wx, wy, h, k)}$, which is less than ${r2}, so it is in the interior`
        }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const xTerm = h >= 0 ? `(x-${h})^{2}` : `(x+${Math.abs(h)})^{2}`;
      const yTerm = k >= 0 ? `(y-${k})^{2}` : `(y+${Math.abs(k)})^{2}`;
      const cd2 = cdx * cdx + cdy * cdy;

      return {
        questionText: `A circle in the $xy$-plane has equation $${xTerm}+${yTerm}=${r2}$. Which of the following points does NOT lie in the interior of the circle?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The graph of $(x-h)^{2}+(y-k)^{2}=r^{2}$ is a circle with center $(h, k)$ and radius $r$, so this circle has center $(${h}, ${k})$ and $r^{2}=${r2}$. A point $(x, y)$ is in the interior exactly when its squared distance from the center, $(x-h)^{2}+(y-k)^{2}$, is less than ${r2}. For ${pt(cx, cy)}, the squared distance is $${d2Text(cx, cy, h, k)}$. Since $${cd2}>${r2}$, this point is outside the circle, so it does not lie in the interior. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1312: could not build the choices');
  }
};

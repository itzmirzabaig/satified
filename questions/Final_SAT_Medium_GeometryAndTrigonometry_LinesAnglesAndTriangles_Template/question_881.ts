import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 881
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [vertex angle: 40-60 degrees]
 * - Difficulty factors: [Isosceles triangle cases, angle sum constraint]
 * - Distractor patterns: [A: valid case (base=vertex), B: valid case (A is vertex), C: valid case (A is base)]
 * - Constraints: [All valid cases must sum to 180, two angles must be equal]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [null]
 *
 * REBUILD NOTES:
 * - Given angle G = a (even, 30..80, not 58, 60 or 62) in an isosceles
 *   triangle, the three POSSIBLE measures of another angle K are exactly:
 *     P1 = a            (K equals G)
 *     P2 = 180 - 2a     (G and the third angle T are equal)
 *     P3 = (180 - a)/2  (K and T are equal)
 *   These collide only at a = 60.
 * - The NOT-possible answer is an even value near P1..P3, at least 4 away from
 *   each, with the third angle still positive (see STEP 2).
 */

export const generator_881 = {
  metadata: {
    id: "881",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // FIXED (review): before, the not-possible value was always 85 to 95 and
    // was the largest choice in most draws (a giveaway), the stem always gave
    // angle A and asked for angle B, and the reasons never named the value of
    // their own choice or showed the arithmetic. Now the triangle's name, the
    // given angle and the asked angle vary, the given measure covers 30 to 80
    // degrees, the impossible value is drawn from around the three possible
    // ones, and every reason names its value and the case that produces it.

    // STEP 1: Triangle name, given vertex G, asked vertex K, third vertex T.
    const names = [["A", "B", "C"], ["P", "Q", "R"], ["J", "K", "L"], ["X", "Y", "Z"]];
    const verts = names[getRandomInt(0, names.length - 1)];
    const tri = verts.join("");
    const order = shuffle([0, 1, 2]);
    const G = verts[order[0]];
    const K = verts[order[1]];
    const T = verts[order[2]];

    // Given angle: even (so the base angles (180 - a)/2 are whole numbers),
    // 30 to 80, skipping 58, 60 and 62 (at 60 the three cases coincide, and
    // near 60 they crowd within 3 degrees of each other).
    const evens: number[] = [];
    for (let v = 30; v <= 80; v += 2) if (v < 58 || v > 62) evens.push(v);
    const a = evens[getRandomInt(0, evens.length - 1)];

    // The three possible measures of angle K (distinct whenever a is not 60).
    const p1 = a;               // K equals G
    const p2 = 180 - 2 * a;     // G and T are the equal angles, K is the third
    const p3 = (180 - a) / 2;   // K and T are the equal angles
    const possible = [p1, p2, p3];

    // STEP 2: The impossible measure. Even, near the possible ones (so it is
    // not always the largest or smallest choice), at least 4 degrees from each
    // of them, and small enough that the third angle stays positive. A value
    // of K differs from p1, p2 and p3 exactly when no two angles are equal.
    const lo = Math.max(10, Math.min(...possible) - 14);
    const hi = Math.min(178 - a, Math.max(...possible) + 14);
    const candidates: number[] = [];
    for (let v = lo + (lo % 2); v <= hi; v += 2) {
      if (possible.every(p => Math.abs(v - p) >= 4)) candidates.push(v);
    }
    const bad = candidates[getRandomInt(0, candidates.length - 1)];
    const badT = 180 - a - bad;

    const deg = (v: number) => `${v}^{\\circ}`;
    // Name a pair of angles in alphabetical order ("angles $P$ and $R$").
    const pair = (x: string, y: string) => {
      const [u, w] = [x, y].sort();
      return `angles $${u}$ and $${w}$`;
    };

    // STEP 3: Options. Each reason names its value and the case that gives it.
    const optionsData = [
      {
        text: `$${deg(p1)}$`,
        isCorrect: false,
        reason: `$${deg(p1)}$ is possible: if angle $${K}$ is equal to angle $${G}$, then angle $${T}$ measures $180^{\\circ}-2(${deg(a)})=${deg(p2)}$`
      },
      {
        text: `$${deg(p2)}$`,
        isCorrect: false,
        reason: `$${deg(p2)}$ is possible: if ${pair(G, T)} are equal, each measures $${deg(a)}$, so angle $${K}$ measures $180^{\\circ}-2(${deg(a)})=${deg(p2)}$`
      },
      {
        text: `$${deg(p3)}$`,
        isCorrect: false,
        reason: `$${deg(p3)}$ is possible: if ${pair(K, T)} are equal, each measures $\\frac{180^{\\circ}-${deg(a)}}{2}=${deg(p3)}$`
      },
      { text: `$${deg(bad)}$`, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In triangle $${tri}$, the measure of angle $${G}$ is $${deg(a)}$. If triangle $${tri}$ is isosceles, which of the following is NOT a possible measure of angle $${K}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `$${deg(bad)}$`,
      explanation: `Choice ${correctOption.letter} is correct. The three angles of a triangle add up to $180^{\\circ}$, and an isosceles triangle has at least two angles of equal measure. If angle $${K}$ measured $${deg(bad)}$, then angle $${T}$ would measure $180^{\\circ}-(${deg(a)}+${deg(bad)})=${deg(badT)}$. The three angles would be $${deg(a)}$, $${deg(bad)}$, and $${deg(badT)}$, and no two of these are equal, so the triangle would not be isosceles. Therefore, angle $${K}$ can't measure $${deg(bad)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

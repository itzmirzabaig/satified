import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1321
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coordinates create isosceles right triangles, k is positive constant]
 * - Difficulty factors: [Coordinate geometry, isosceles right triangles, angle measures]
 * - Distractor patterns: [(90-(t-k)), (90-(t+k)), (90+k)]
 * - Constraints: [Both triangles are 45-45-90 regardless of k]
 * - Question type: [Multiple Choice]
 *
 * FIXED (review of site question 845):
 * - Before: the stem said "where k is a positive constant" but k never appeared:
 *   the vertices of LMN were plain numbers and the choices showed a number in
 *   place of k, e.g. (90+1) degrees. The figure printed every coordinate, so it
 *   fixed k to one number as well. Reasons were vague ("incorrectly adds k").
 * - Now: k stays a letter in the vertices of LMN and in the choices, as the
 *   question intends; the figure is removed (any drawing has to pick one value
 *   of k); the given angle (Q or R) and the asked angle (M or N) vary; each
 *   reason simplifies the choice with t = 45 and says why it fails.
 */

export const generator_1321 = {
  metadata: {
    id: "1321",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // PQR: right angle at P, legs PQ (vertical) and PR (horizontal), both length a.
    const px = getRandomInt(1, 8), py = getRandomInt(1, 8);
    const a = getRandomInt(2, 6);
    // LMN: right angle at L, legs LM (vertical) and LN (horizontal), both length a + k.
    const lx = getRandomInt(1, 8), ly = getRandomInt(1, 8);

    const given = getRandomElement(['Q', 'R']);   // angle whose measure is t
    const asked = getRandomElement(['M', 'N']);   // angle to find

    const optionsData = [
      {
        text: `$(90-(t-k))^\\circ$`,
        isCorrect: false,
        reason: `$(90-(t-k))^\\circ$ equals $(45+k)^\\circ$ when $t = 45$, which changes when $k$ changes, but angle $${asked}$ measures $45^\\circ$ for every positive value of $k$`
      },
      {
        text: `$(90-(t+k))^\\circ$`,
        isCorrect: false,
        reason: `$(90-(t+k))^\\circ$ equals $(45-k)^\\circ$ when $t = 45$, which changes when $k$ changes (and is not even positive when $k \\ge 45$), but angle $${asked}$ measures $45^\\circ$ for every positive value of $k$`
      },
      {
        text: `$(90-t)^\\circ$`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `$(90+k)^\\circ$`,
        isCorrect: false,
        reason: `$(90+k)^\\circ$ is greater than $90^\\circ$, but angle $${asked}$ is one of the two acute angles of right triangle $LMN$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const Q = `(${px}, ${py + a})`;
    const R = `(${px + a}, ${py})`;
    const M = `(${lx}, ${ly + a}+k)`;
    const N = `(${lx + a}+k, ${ly})`;

    return {
      questionText: `Triangles $PQR$ and $LMN$ are graphed in the $xy$-plane. Triangle $PQR$ has vertices $P$, $Q$, and $R$ at $(${px}, ${py})$, $${Q}$, and $${R}$, respectively. Triangle $LMN$ has vertices $L$, $M$, and $N$ at $(${lx}, ${ly})$, $${M}$, and $${N}$, respectively, where $k$ is a positive constant. If the measure of $\\angle ${given}$ is $t^\\circ$, what is the measure of $\\angle ${asked}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. In triangle $PQR$, side $PQ$ is vertical and side $PR$ is horizontal, so angle $P$ is a right angle. Their lengths are $PQ = ${py + a} - ${py} = ${a}$ and $PR = ${px + a} - ${px} = ${a}$, so $PQR$ is an isosceles right triangle and each of its acute angles measures $45^\\circ$. So $t = 45$. In triangle $LMN$, side $LM$ is vertical and side $LN$ is horizontal, so angle $L$ is a right angle, and $LM = (${ly + a}+k) - ${ly} = ${a}+k$ and $LN = (${lx + a}+k) - ${lx} = ${a}+k$. So $LMN$ is also an isosceles right triangle, and angle $${asked}$ measures $45^\\circ$ for every positive value of $k$. Since $90 - t = 90 - 45 = 45$, the measure of angle $${asked}$ is $(90-t)^\\circ$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 875
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angle: 40-60 degrees]
 * - Difficulty factors: [Similar triangles, corresponding angles]
 * - Distractor patterns: [A: complementary angle, C: supplement, D: impossible angle]
 * - Constraints: [Corresponding angles in similar triangles are congruent]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [null]
 */

export const generator_875 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1346): every draw gave angle M and asked for angle Q, so the answer was always the
  // given angle; the stem never said which angle is the right angle; no reason named its value; and
  // the 90 + M choice was called "impossible" with no slip behind it. Now the right angle is placed
  // at L, M, or N, one acute angle is given, and it asks for the match of the given angle or of the
  // other acute angle (found with the angle sum of 180 degrees), with three real slips whose reasons
  // name their values.
  generate: (): QuestionData => {
    const big = ['L', 'M', 'N'];
    const small = ['P', 'Q', 'R'];
    const deg = (n: number) => `$${n}^{\\circ}$`;

    // x = 45 would make the two acute angles equal and two choices collide; reroll it.
    let x = getRandomInt(25, 65);
    while (x === 45) x = getRandomInt(25, 65);
    const other = 90 - x;

    const rightIdx = getRandomInt(0, 2);
    const acute = [0, 1, 2].filter(i => i !== rightIdx);
    const givenIdx = getRandomElement(acute);
    const otherIdx = acute.find(i => i !== givenIdx)!;
    const askDirect = getRandomInt(0, 1) === 1;
    const askedIdx = askDirect ? givenIdx : otherIdx;

    const gB = big[givenIdx], oB = big[otherIdx], rB = big[rightIdx];
    const aS = small[askedIdx], aB = big[askedIdx];

    let correct: number;
    let wrong: { value: number; reason: string }[];
    let steps: string;

    if (askDirect) {
      correct = x;
      wrong = [
        { value: other, reason: `${deg(other)} is the measure of angle $${oB}$, which corresponds to angle $${small[otherIdx]}$, not angle $${aS}$` },
        { value: 180 - x, reason: `${deg(180 - x)} is $180^{\\circ} - ${x}^{\\circ}$, the supplement of angle $${gB}$; corresponding angles of similar triangles are congruent, not supplementary` },
        { value: 90 + x, reason: `${deg(90 + x)} is $90^{\\circ} + ${x}^{\\circ}$, which adds the right angle to angle $${gB}$ instead of using the fact that corresponding angles are congruent` }
      ];
      steps = `Angle $${gB}$ corresponds to angle $${aS}$, and corresponding angles of similar triangles are congruent, so $m\\angle ${aS} = m\\angle ${gB} = ${x}^{\\circ}$.`;
    } else {
      correct = other;
      wrong = [
        { value: x, reason: `${deg(x)} is the measure of angle $${gB}$, which corresponds to angle $${small[givenIdx]}$, not angle $${aS}$` },
        { value: 180 - x, reason: `${deg(180 - x)} is $180^{\\circ} - ${x}^{\\circ}$, which subtracts the given angle from $180^{\\circ}$ but leaves out the right angle` },
        { value: 90 + x, reason: `${deg(90 + x)} is $90^{\\circ} + ${x}^{\\circ}$, the sum of the two known angles of triangle $LMN$, not the third angle` }
      ];
      steps = `Angle $${aS}$ corresponds to angle $${aB}$, so the two angles are congruent. The angle measures of triangle $LMN$ sum to $180^{\\circ}$, and angle $${rB}$ measures $90^{\\circ}$, so $m\\angle ${aB} = 180^{\\circ} - 90^{\\circ} - ${x}^{\\circ} = ${other}^{\\circ}$. Therefore, $m\\angle ${aS} = ${other}^{\\circ}$.`;
    }

    const optionsData = shuffle([
      { text: deg(correct), isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: deg(w.value), isCorrect: false, reason: w.reason }))
    ]).map((opt, index) => ({ ...opt, letter: String.fromCharCode(65 + index) }));

    const correctOption = optionsData.find(o => o.isCorrect)!;
    const incorrectOptions = optionsData.filter(o => !o.isCorrect);

    return {
      questionText: `Right triangles $LMN$ and $PQR$ are similar, where $L$, $M$, and $N$ correspond to $P$, $Q$, and $R$, respectively. In triangle $LMN$, angle $${rB}$ is a right angle and the measure of angle $${gB}$ is $${x}^{\\circ}$. What is the measure of angle $${aS}$?`,
      figureCode: null,
      options: optionsData.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

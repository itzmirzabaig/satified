import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 872
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [scale factor: 2-4, angle: 15-35 degrees]
 * - Difficulty factors: [SSS similarity, corresponding angles equal]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [All sides proportional implies similar, corresponding angles equal]
 * - Question type: [No Figure→Fill in the blank]
 * - Figure generation: [null]
 */

export const generator_872 = {
  metadata: {
    id: "872",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1343): the stem said the triangles "are shown" but there is no figure, described the
  // side ratios in clunky prose, told students to grid their answer (the digital SAT has no grid),
  // left every name and angle untypeset, used "It's" and a hyphenated "side-side-side", and every
  // draw gave angle BAC and asked for angle EDF. Now the ratios are typeset, two angles of
  // triangle ABC are given, and it asks for any angle of triangle DEF: either the match of a given
  // angle or the match of the third angle, found with the angle sum of $180^{\circ}$.
  generate: (): QuestionData => {
    // Vertex data: angle names in ABC and the matching angle names in DEF (A-D, B-E, C-F).
    const verts = [
      { abc: 'BAC', def: 'EDF' },
      { abc: 'ABC', def: 'DEF' },
      { abc: 'BCA', def: 'DFE' }
    ];

    // Three distinct angle measures of triangle ABC summing to 180 exactly.
    let angles: number[];
    do {
      const x = getRandomInt(20, 100);
      const y = getRandomInt(20, 100);
      angles = [x, y, 180 - x - y];
    } while (angles[2] < 20 || new Set(angles).size !== 3);

    const scaleFactor = getRandomInt(2, 4);
    const missing = getRandomInt(0, 2);            // angle of ABC that is not given
    const given = [0, 1, 2].filter(i => i !== missing);
    const asked = getRandomInt(0, 2);              // angle of DEF that is asked for
    const answer = angles[asked];

    const ratio = `$\\dfrac{AB}{DE} = \\dfrac{BC}{EF} = \\dfrac{AC}{DF} = ${scaleFactor}$`;
    const givenText = `the measure of angle $${verts[given[0]].abc}$ is $${angles[given[0]]}^{\\circ}$ and the measure of angle $${verts[given[1]].abc}$ is $${angles[given[1]]}^{\\circ}$`;

    const similarity = `Since ${ratio}, all three pairs of corresponding sides are proportional, so triangle $ABC$ is similar to triangle $DEF$ by the SSS similarity criterion, with $A$, $B$, and $C$ corresponding to $D$, $E$, and $F$, respectively. Corresponding angles of similar triangles have equal measures, so $m\\angle ${verts[asked].def} = m\\angle ${verts[asked].abc}$.`;

    const finish = asked === missing
      ? `The angle measures of triangle $ABC$ sum to $180^{\\circ}$, so $m\\angle ${verts[asked].abc} = 180^{\\circ} - ${angles[given[0]]}^{\\circ} - ${angles[given[1]]}^{\\circ} = ${answer}^{\\circ}$. Therefore, the measure of angle $${verts[asked].def}$ is $${answer}^{\\circ}$.`
      : `It is given that $m\\angle ${verts[asked].abc} = ${answer}^{\\circ}$, so the measure of angle $${verts[asked].def}$ is also $${answer}^{\\circ}$.`;

    return {
      questionText: `In triangles $ABC$ and $DEF$, ${ratio}. In triangle $ABC$, ${givenText}. What is the measure, in degrees, of angle $${verts[asked].def}$?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. ${similarity} ${finish} The ratio of $${scaleFactor}$ changes only the side lengths, not the angle measures.`
    };
  }
};

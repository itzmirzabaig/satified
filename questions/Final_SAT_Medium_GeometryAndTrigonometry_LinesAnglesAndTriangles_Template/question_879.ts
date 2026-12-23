import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 879
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [acute angle: 55-75 degrees]
 * - Difficulty factors: [Congruent triangles, corresponding angles, triangle sum]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [Corresponding angles equal, sum = 180]
 * - Question type: [No Figure→Fill in the blank]
 * - Figure generation: [null]
 */

export const generator_879 = {
  metadata: {
    id: "879",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1350): the explanation used "It's", wrote the degree measures and the equations
  // 74+90+x=180 outside $...$ (with stray dollar signs), and doubled the backslash in
  // $90^{\\circ}$ so it showed raw TeX. Every draw also put the right angles at B and E, gave
  // angle A, and asked for angle F. Now the right angles can be at any matching pair of vertices,
  // the given acute angle can be in either triangle, and the asked angle is the other acute angle
  // of the other triangle, found with the angle sum of $180^{\circ}$.
  generate: (): QuestionData => {
    const abc = ['A', 'B', 'C'];
    const def = ['D', 'E', 'F'];

    const right = getRandomInt(0, 2);                       // vertex index of the right angles
    const acute = [0, 1, 2].filter(i => i !== right);
    const givenIdx = getRandomElement(acute);               // acute angle that is given
    const askedIdx = acute.find(i => i !== givenIdx)!;      // the other acute angle

    // Given triangle and asked triangle (one is ABC, the other DEF).
    const givenInAbc = getRandomInt(0, 1) === 0;
    const givenTri = givenInAbc ? abc : def;
    const askedTri = givenInAbc ? def : abc;

    let angle: number;
    do {
      angle = getRandomInt(20, 70);
    } while (angle === 45);
    const answer = 90 - angle;

    const gName = givenTri[givenIdx];          // given angle
    const gMatch = askedTri[givenIdx];         // its match in the other triangle
    const rName = askedTri[right];             // right angle in the asked triangle
    const aName = askedTri[askedIdx];          // asked angle

    return {
      questionText: `Triangles $ABC$ and $DEF$ are congruent, where $A$ corresponds to $D$, $B$ corresponds to $E$, and $C$ corresponds to $F$. Angles $${abc[right]}$ and $${def[right]}$ are right angles. The measure of angle $${gName}$ is $${angle}^{\\circ}$. What is the measure, in degrees, of angle $${aName}$?`,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. Corresponding angles of congruent triangles have equal measures. Since angle $${gName}$ corresponds to angle $${gMatch}$, the measure of angle $${gMatch}$ is also $${angle}^{\\circ}$. Angle $${rName}$ is a right angle, so its measure is $90^{\\circ}$. The measures of the angles of triangle $${askedTri.join('')}$ sum to $180^{\\circ}$, so $${angle} + 90 + x = 180$, where $x$ is the measure, in degrees, of angle $${aName}$. This gives $${angle + 90} + x = 180$, so $x = 180 - ${angle + 90} = ${answer}$. Therefore, the measure of angle $${aName}$ is $${answer}^{\\circ}$.`
    };
  }
};

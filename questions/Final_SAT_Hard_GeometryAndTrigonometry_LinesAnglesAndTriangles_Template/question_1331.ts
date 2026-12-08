import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1331
 * 
 * FIXES:
 * - Changed options to return `string[]` instead of `object[]`.
 * - Fixed explanation logic to dynamically find the letter associated with each distractor text.
 * - Ensured LaTeX formatting is consistent.
 */

export const generator_1331 = {
  metadata: {
    id: "1331",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Review fix: before, the correct choice was always sides BC and EF, the wrong single
    // side was always AB, the explanation used "Angle-Side-Angle" (hyphenated) and raw line
    // breaks, and the angle A reason was muddled (angle A is already fixed by the givens).
    // Now the corresponding side pair and the lone side vary, and every reason names its slip.
    const angleB = getRandomInt(20, 40);
    const angleC = getRandomInt(35, 50);
    const angleA = 180 - angleB - angleC;

    // corresponding sides: [side of ABC, side of DEF, its two end angles in ABC, in DEF]
    const pairs: [string, string, string, string, string, string][] = [
      ['BC', 'EF', 'B', 'C', 'E', 'F'],
      ['AB', 'DE', 'A', 'B', 'D', 'E'],
      ['AC', 'DF', 'A', 'C', 'D', 'F']
    ];
    const order = shuffle([0, 1, 2]);
    const [s1, s2, x1, x2, y1, y2] = pairs[order[0]];
    const lone = pairs[order[1]][0];

    const optionsRaw = [
      {
        text: `The lengths of sides $${s1}$ and $${s2}$`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `The length of side $${lone}$`,
        isCorrect: false,
        reason: `the length of side $${lone}$ alone gives no length in triangle $DEF$ to compare it with, so the triangles could still be the same shape but different sizes`
      },
      {
        text: `The measures of angles $A$ and $D$`,
        isCorrect: false,
        reason: `angles $A$ and $D$ must each measure $180 - ${angleB} - ${angleC} = ${angleA}$ degrees already, so this adds nothing new; three pairs of congruent angles show only that the triangles are similar, not that they are the same size`
      },
      {
        text: `No additional information is necessary`,
        isCorrect: false,
        reason: `two pairs of congruent angles show only that the triangles are similar, and similar triangles can have different sizes`
      }
    ];

    const shuffledOptions = shuffle(optionsRaw).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In triangles $ABC$ and $DEF$, angles $B$ and $E$ each have measure $${angleB}^\\circ$ and angles $C$ and $F$ each have measure $${angleC}^\\circ$. Which additional piece of information is sufficient to determine whether triangle $ABC$ is congruent to triangle $DEF$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation:
        `Choice ${correctOption.letter} is correct. Since angles $B$ and $E$ are congruent and angles $C$ and $F$ are congruent, the third angles are congruent too: angles $A$ and $D$ each measure $180 - ${angleB} - ${angleC} = ${angleA}$ degrees. ` +
        `So all three pairs of corresponding angles are congruent, which makes the triangles similar, but similar triangles can have different sizes. ` +
        `Side $${s1}$ lies between angles $${x1}$ and $${x2}$, and the corresponding side $${s2}$ lies between the congruent angles $${y1}$ and $${y2}$. ` +
        `If $${s1} = ${s2}$, the triangles are congruent by the angle side angle (ASA) congruence theorem, and if $${s1} \\ne ${s2}$, they are not congruent. So knowing these two lengths is sufficient. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

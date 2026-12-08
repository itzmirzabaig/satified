import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1345
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [Q = x+61, R = 4x+4]
 * - Difficulty factors: [Cofunction identity, complementary angles, solving linear equation]
 * - Constraints: [cos(Q) = sin(R) implies Q + R = 90°]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: null
 *
 * FIXED (italicized, crambled-together text like "angleQ" — same as Q1333/
 * Q1337/Q1342): the stem and explanation wrote LaTeX commands with FOUR
 * backslashes (\\\\angle, \\\\cos, \\\\sin, \\\\circ) — two at runtime —
 * so inside otherwise-valid $...$ segments the renderer treated \\ as a row
 * break and printed the command names as italic math text with spaces
 * collapsed. Now the standard two-in-source form (\\angle -> \angle at
 * runtime). Note the $${angleQ}$ pattern is NOT a double dollar — it is one
 * literal $ plus the ${...} interpolation — and needs no change. No question
 * logic changed.
 */

export const generator_1345 = {
  metadata: {
    id: "1345",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // FIXED (review of site question 872): the wrong choices were the answer plus 14,
    // 18 and 24 with reasons such as "arithmetic error in solving"; the constant of
    // angle Q could be negative ("2x + -5"); x, Q and R appeared as plain text in the
    // explanation. Now every wrong choice is a real slip with its value named:
    //   setting the angles equal (Q = R), using a sum of 180 (supplementary), and
    //   dropping the constants ((a + c)x = 90). The sum of the coefficients divides 90
    //   so every slip value is a whole number.
    let a = 0, c = 0, b = 0, d = 0, x = 0, xEqual = 0, xSupp = 0, xNoConst = 0, angleQ = 0, angleR = 0;
    for (let guard = 0; guard < 2000; guard++) {
      const s = getRandomElement([5, 6, 9, 10]);
      a = getRandomInt(1, s - 2);
      c = s - a;
      if (a === c) continue;
      x = getRandomInt(3, 12);
      d = getRandomInt(1, 20);
      b = 90 - s * x - d;
      if (b < 2) continue;
      angleQ = a * x + b;
      angleR = c * x + d;
      if (angleQ < 10 || angleR < 10 || angleQ > 80 || angleR > 80) continue;
      // slip 1: Q = R  =>  (c - a)x = b - d
      if ((b - d) % (c - a) !== 0) continue;
      xEqual = (b - d) / (c - a);
      if (xEqual <= 0) continue;
      xSupp = (180 - b - d) / s;     // slip 2: Q + R = 180
      xNoConst = 90 / s;             // slip 3: (a + c)x = 90
      const vals = [x, xEqual, xSupp, xNoConst];
      if (new Set(vals).size !== 4) continue;
      break;
    }
    const s = a + c;
    const term = (coef: number, k: number) => `${coef === 1 ? '' : coef}x + ${k}`;
    const exprQ = term(a, b);
    const exprR = term(c, d);

    const optionsData = [
      { text: `${x}`, isCorrect: true, reason: '' },
      {
        text: `${xEqual}`, isCorrect: false,
        reason: `${xEqual} is the result of setting the two angle measures equal, $${exprQ} = ${exprR}$, as if $\\cos(Q) = \\sin(R)$ meant $Q = R$; the angles must be complementary instead`
      },
      {
        text: `${xSupp}`, isCorrect: false,
        reason: `${xSupp} is the result of setting the sum of the angle measures equal to $180$ instead of $90$: $${s}x + ${b + d} = 180$ gives $x = ${xSupp}$`
      },
      {
        text: `${xNoConst}`, isCorrect: false,
        reason: `${xNoConst} is the result of ignoring the constants and solving $${s}x = 90$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The sine of an acute angle is equal to the cosine of its complement: $\\sin(R) = \\cos(90^{\\circ} - R)$. So if $\\cos(Q) = \\sin(R)$ for acute angles $Q$ and $R$, then $Q = 90^{\\circ} - R$, which means the angles are complementary and their measures add up to $90^{\\circ}$. Substituting the given measures gives $(${exprQ}) + (${exprR}) = 90$, so $${s}x + ${b + d} = 90$. Subtracting ${b + d} from both sides gives $${s}x = ${90 - b - d}$, so $x = ${x}$. Check: the angles measure $${angleQ}^{\\circ}$ and $${angleR}^{\\circ}$, which are both acute and add up to $90^{\\circ}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `For two acute angles, $\\angle Q$ and $\\angle R$, $\\cos(Q) = \\sin(R)$. The measures, in degrees, of $\\angle Q$ and $\\angle R$ are $${exprQ}$ and $${exprR}$, respectively. What is the value of $x$?`,
      figureCode: null, // No figure
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: `${x}`,
      explanation: explanation
    };
  }
};

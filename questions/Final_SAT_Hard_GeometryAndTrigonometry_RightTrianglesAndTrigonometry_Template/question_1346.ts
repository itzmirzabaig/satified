import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1346
 * 
 * FIXES:
 * - Fixed LaTeX formatting: `^\\\\circ` changed to `^{\\circ}` to prevent "missing open brace" errors.
 * - Fixed options return type: Now returns `string[]` instead of `object[]`.
 * - Logic: Ensures angles A and B are complementary (sum to 90), making the identity valid.
 */

export const generator_1346 = {
  metadata: {
    id: "1346",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // FIXED (review of site question 873): the explanation wrote 17^{\circ} outside
    // math (bare TeX on the page), was broken into bare lines, and gave no reason for
    // any wrong choice; the choice 2(cos B) + 2(cos A) was not a real slip, and two
    // wrong choices had the same value, 2(sin A)^2.
    // Now: cofunction steps in sentences with every expression in $...$, a reason with
    // values for each wrong choice, the sine of a sum slip (sin A + sin B) replaces
    // the cosine sum, and the correct choice is written with cosines or with sines.
    const A = getRandomInt(15, 40);   // A < 45, so 2(sin A)^2 < 1 and A != B
    const B = 90 - A;
    const deg = (n: number) => `${n}^{\\circ}`;
    const sinA = `\\sin ${deg(A)}`, cosA = `\\cos ${deg(A)}`;
    const sinB = `\\sin ${deg(B)}`, cosB = `\\cos ${deg(B)}`;
    const useCos = Math.random() < 0.5;

    const correctText = useCos
      ? `(${cosB})^2 + (${cosA})^2`
      : `(${sinA})^2 + (${sinB})^2`;
    const correctStep = useCos
      ? `In this choice, $(${cosB})^2 = (${sinA})^2$, so $(${cosB})^2 + (${cosA})^2 = (${sinA})^2 + (${cosA})^2 = 1$.`
      : `In this choice, $(${sinB})^2 = (${cosA})^2$, so $(${sinA})^2 + (${sinB})^2 = (${sinA})^2 + (${cosA})^2 = 1$.`;

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      {
        // (the old 2(cos B)(sin A) had the same value as the next choice, 2(sin A)^2)
        text: `2(${sinA})(${cosA})`, isCorrect: false,
        reason: `$2(${sinA})(${cosA})$ comes from replacing $${cosB}$ with $${cosA}$ and $${sinB}$ with $${sinA}$, as if complementary angles had the same cosine and the same sine; since $(${sinA} - ${cosA})^2 = 1 - 2(${sinA})(${cosA})$, this choice equals 1 only if $${sinA} = ${cosA}$, which is true only for $45^{\\circ}$`
      },
      {
        text: `(${cosB})^2 + (${sinA})^2`, isCorrect: false,
        reason: `$(${cosB})^2 + (${sinA})^2$ pairs $${cosB}$ with $${sinA}$, which are equal, instead of with $${sinB}$; the sum is $2(${sinA})^2$, which is less than 1 because $${deg(A)}$ is less than $45^{\\circ}$`
      },
      {
        text: `${sinA} + ${sinB}`, isCorrect: false,
        reason: `$${sinA} + ${sinB}$ treats the sine of a sum as a sum of sines: the given expression is $\\sin(${deg(A)} + ${deg(B)})$, which is not $${sinA} + ${sinB}$; since $${sinB} = ${cosA}$, this choice equals $${sinA} + ${cosA}$, which is greater than 1 for an acute angle`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Which of the following expressions is equivalent to $(${sinA})(${cosB}) + (${cosA})(${sinB})$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $${A} + ${B} = 90$, the angles measuring $${deg(A)}$ and $${deg(B)}$ are complementary, and the sine of an angle equals the cosine of its complement: $${sinA} = ${cosB}$ and $${cosA} = ${sinB}$. Substituting these into the given expression gives $(${sinA})(${sinA}) + (${cosA})(${cosA}) = (${sinA})^2 + (${cosA})^2$, which equals 1 by the identity $\\sin^2 \\theta + \\cos^2 \\theta = 1$. ${correctStep} So the expressions are equivalent. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

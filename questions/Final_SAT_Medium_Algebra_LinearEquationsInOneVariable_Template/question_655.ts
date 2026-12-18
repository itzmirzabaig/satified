import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 655
 *
 * ORIGINAL ANALYSIS:
 * - Concept: a linear equation ax + p = cx + q has NO solution exactly when the
 *   coefficient of x, (a - c), is zero (a = c) while the constant terms differ
 *   (p != q). Ask for the value of the parameter a that creates this condition.
 * - Constraints: [Exactly one value (a = c) yields no solution; require p != q so
 *   a = c is "no solution", not "infinitely many"]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - The wrong choices were c + 2, c + 4 and c + 6, so the answer was always the
 *   smallest choice and no mistake leads to the others. They are now -c (sign
 *   error), 0 (set a itself equal to 0) and c + q - p (set the coefficient equal
 *   to the right side).
 * - No wrong choice had a reason; each one now has its own.
 * - The stem said "the equation above"; it now says "the given equation".
 * - The constants and the coefficient c can now be negative.
 */

export const generator_655 = {
  metadata: {
    id: "655",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const sign = () => (getRandomInt(0, 1) === 0 ? 1 : -1);
    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);

    // ax + p = cx + q becomes (a - c)x = q - p, which has no solution only when
    // a = c (and q != p). Redraw until the four choices c, -c, 0 and c + q - p
    // are all different.
    let c = 5, p = 7, q = 3;
    for (let tries = 0; tries < 200; tries++) {
      const cc = sign() * getRandomInt(2, 9);
      const pp = sign() * getRandomInt(1, 12);
      const qq = sign() * getRandomInt(1, 12);
      const other = cc + qq - pp;
      if (qq === pp || other === 0 || other === -cc) continue;
      c = cc; p = pp; q = qq;
      break;
    }
    const diff = q - p;
    const equation = `ax ${signed(p)} = ${c}x ${signed(q)}`;

    const optionsData = [
      { text: `$${c}$`, isCorrect: true, reason: '' },
      { text: `$${-c}$`, isCorrect: false, reason: `$${-c}$ is the result of a sign error when moving $${c}x$ to the left side, which leads to $a ${signed(c)} = 0$ instead of $a ${signed(-c)} = 0$` },
      { text: `$0$`, isCorrect: false, reason: `$0$ is the result of setting $a$ itself equal to $0$ instead of setting $a ${signed(-c)}$ equal to $0$; when $a = 0$, the equation still has one solution` },
      { text: `$${c + diff}$`, isCorrect: false, reason: `$${c + diff}$ is the result of setting $a ${signed(-c)}$ equal to $${diff}$ instead of $0$, which gives the equation one solution, $x = 1$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${c > 0 ? `Subtracting $${c}x$ from` : `Adding $${-c}x$ to`} both sides and ${p > 0 ? `subtracting $${p}$ from` : `adding $${-p}$ to`} both sides gives $(a ${signed(-c)})x = ${diff}$. If $a ${signed(-c)}$ is not $0$, dividing both sides by it gives exactly one solution. If $a ${signed(-c)} = 0$, the equation becomes $0 = ${diff}$, which is never true, so there is no solution. Solving $a ${signed(-c)} = 0$ gives $a = ${c}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `$$${equation}$$\nIn the given equation, $a$ is a constant. For what value of $a$ does the equation have no solution?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

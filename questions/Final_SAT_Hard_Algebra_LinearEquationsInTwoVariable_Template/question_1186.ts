import { getRandomInt, getRandomNonZeroInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1186
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Equations In Two Variables
 * - Logic: A line perpendicular to a vertical line is horizontal, and a line
 *   perpendicular to a horizontal line is vertical. The line also passes through
 *   a given point, which fixes its equation.
 * - Review fix: the question asked for the slope of a line perpendicular to
 *   x = c, so the answer was 0 on every draw. It now asks for the equation of the
 *   perpendicular line through a point, and the given line is randomly vertical
 *   or horizontal. The old reasons were generic and named no values.
 */

export const generator_1186 = {
  metadata: {
    id: "1186",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const givenIsVertical = getRandomInt(0, 1) === 0;

    // Line l passes through (p, q). p and q differ so the four choices differ,
    // and the given line uses a third value.
    let p = 0, q = 0, k = 0;
    do {
      p = getRandomNonZeroInt(-9, 9);
      q = getRandomNonZeroInt(-9, 9);
      k = getRandomNonZeroInt(-9, 9);
    } while (p === q || k === p || k === q);

    const given = givenIsVertical ? `x = ${k}` : `y = ${k}`;
    const point = `(${p}, ${q})`;
    const givenKind = givenIsVertical ? 'vertical' : 'horizontal';
    const lineKind = givenIsVertical ? 'horizontal' : 'vertical';
    const coord = givenIsVertical ? 'y' : 'x';
    const other = givenIsVertical ? 'x' : 'y';
    const right = givenIsVertical ? q : p;
    const wrong = givenIsVertical ? p : q;

    const optionsData = [
      { text: `$${coord} = ${right}$`, isCorrect: true, reason: '' },
      { text: `$${other} = ${wrong}$`, isCorrect: false, reason: `$${other} = ${wrong}$ is the ${givenKind} line through $${point}$, which is parallel to the line $${given}$, not perpendicular to it` },
      { text: `$${coord} = ${wrong}$`, isCorrect: false, reason: `$${coord} = ${wrong}$ is ${lineKind}, but it uses the $${other}$-coordinate of $${point}$ in place of the $${coord}$-coordinate, so it does not pass through the point` },
      { text: `$${other} = ${right}$`, isCorrect: false, reason: `$${other} = ${right}$ is ${givenKind}, so it is parallel to the line $${given}$, and it also uses the $${coord}$-coordinate of $${point}$ in place of the $${other}$-coordinate` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In the $xy$-plane, line $\\ell$ passes through the point $${point}$ and is perpendicular to the line with equation $${given}$. Which of the following is an equation of line $\\ell$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The equation $${given}$ represents a ${givenKind} line. A line perpendicular to a ${givenKind} line is ${lineKind}, and every point on a ${lineKind} line has the same $${coord}$-coordinate. Since line $\\ell$ passes through $${point}$, the $${coord}$-coordinate of every point on it is $${right}$, so an equation of line $\\ell$ is $${coord} = ${right}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

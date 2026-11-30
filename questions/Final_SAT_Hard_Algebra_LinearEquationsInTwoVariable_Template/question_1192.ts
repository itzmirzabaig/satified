import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1192
 *
 * - Skill: Linear Equations In Two Variables (perpendicular line with a given
 *   y-intercept)
 * - Line k is x + y = 0 (slope -1) or x - y = 0 (slope 1). Line j is perpendicular
 *   to k, so its slope is the other one, and its y-intercept is (0, b).
 *     slope  1: y = x + b   <=>  x - y = -b
 *     slope -1: y = -x + b  <=>  x + y = b
 * - Review fixes: the choices and the answer carried their own letters, so the
 *   page showed "B. B. x - y = -6"; line k was always x + y = 0 and the y-intercept
 *   was always positive, so the answer always had the same form.
 */

export const generator_1192 = {
  metadata: {
    id: "1192",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const slopeK = getRandomInt(0, 1) === 0 ? 1 : -1;
    const slopeJ = -slopeK;
    const b = getRandomInt(2, 9) * (getRandomInt(0, 1) === 0 ? 1 : -1);

    // Standard form of the line with slope m (1 or -1) and y-intercept (0, c).
    const eq = (m: number, c: number): string => (m === 1 ? `x - y = ${-c}` : `x + y = ${c}`);
    const lineK = slopeK === 1 ? 'x - y = 0' : 'x + y = 0';
    const right = eq(slopeJ, b);

    const optionsData = [
      { text: `$${right}$`, isCorrect: true, reason: '' },
      { text: `$${eq(slopeJ, -b)}$`, isCorrect: false, reason: `$${eq(slopeJ, -b)}$ has the correct slope of $${slopeJ}$, but its $y$-intercept is $(0, ${-b})$, not $(0, ${b})$` },
      { text: `$${eq(slopeK, b)}$`, isCorrect: false, reason: `$${eq(slopeK, b)}$ has the correct $y$-intercept, but its slope is $${slopeK}$, so it is parallel to line $k$ rather than perpendicular to it` },
      { text: `$${eq(slopeK, -b)}$`, isCorrect: false, reason: `$${eq(slopeK, -b)}$ has a slope of $${slopeK}$, so it is parallel to line $k$, and its $y$-intercept is $(0, ${-b})$, not $(0, ${b})$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const kSlopeForm = slopeK === 1 ? 'y = x' : 'y = -x';
    const jSlopeForm = `y = ${slopeJ === 1 ? 'x' : '-x'} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;

    return {
      questionText: `In the $xy$-plane, line $k$ is defined by $${lineK}$. Line $j$ is perpendicular to line $k$, and the $y$-intercept of line $j$ is $(0, ${b})$. Which of the following is an equation of line $j$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Line $k$ can be written as $${kSlopeForm}$, so its slope is $${slopeK}$. The slope of a line perpendicular to line $k$ is the negative reciprocal of $${slopeK}$, which is $${slopeJ}$. Since the $y$-intercept of line $j$ is $(0, ${b})$, line $j$ is $${jSlopeForm}$, which can be rewritten as $${right}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

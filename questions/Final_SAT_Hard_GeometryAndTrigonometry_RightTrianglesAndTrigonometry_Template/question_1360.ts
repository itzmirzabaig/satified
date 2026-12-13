import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1360
 *
 * In a right triangle the two acute angles are complementary, and their
 * tangents are reciprocals: if the legs are a and b, one acute angle has
 * tangent a/b and the other has tangent b/a.
 *
 * FIXES (review of site question 887):
 * - The question never varied (given tangent always sqrt(3)/3, answer always
 *   3/sqrt(3)). The given tangent is now sqrt(3)/3, sqrt(3), or a reduced
 *   fraction p/q, and the four choices keep the SAT pattern: the reciprocal
 *   (correct), the given value, and both of those with a negative sign.
 * - Removed the figure: the stem never refers to it, and its 30 and 60 degree
 *   labels gave the angles away (and would be wrong for the fraction draws).
 * - Reasons did not start with the value; each now names its value and slip.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

export const generator_1360 = {
  metadata: {
    id: "1360",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    let given: string, recip: string, recipStep: string;
    const kind = getRandomInt(0, 3);
    if (kind === 0) {
      given = `\\frac{\\sqrt{3}}{3}`;
      recip = `\\frac{3}{\\sqrt{3}}`;
      recipStep = `The reciprocal of $\\frac{\\sqrt{3}}{3}$ is $\\frac{3}{\\sqrt{3}}$, which is also equal to $\\sqrt{3}$.`;
    } else if (kind === 1) {
      given = `\\sqrt{3}`;
      recip = `\\frac{\\sqrt{3}}{3}`;
      recipStep = `The reciprocal of $\\sqrt{3}$ is $\\frac{1}{\\sqrt{3}}$, and multiplying the numerator and denominator by $\\sqrt{3}$ gives $\\frac{\\sqrt{3}}{3}$.`;
    } else {
      let p = 1, q = 1;
      do {
        p = getRandomInt(2, 12);
        q = getRandomInt(2, 12);
      } while (p === q || gcd(p, q) !== 1);
      given = `\\frac{${p}}{${q}}`;
      recip = `\\frac{${q}}{${p}}`;
      recipStep = `The reciprocal of $\\frac{${p}}{${q}}$ is $\\frac{${q}}{${p}}$.`;
    }

    const optionsData = [
      { text: recip, isCorrect: true, reason: '' },
      { text: given, isCorrect: false, reason: `$${given}$ is the tangent of the given angle, not of the other acute angle` },
      { text: `-${given}`, isCorrect: false, reason: `$-${given}$ is the given tangent with a negative sign, but the other angle's tangent is the reciprocal, and the tangent of an acute angle is positive` },
      { text: `-${recip}`, isCorrect: false, reason: `$-${recip}$ has the correct reciprocal but a negative sign, and the tangent of an acute angle is positive` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Let the legs of the right triangle have lengths $a$ and $b$. For one acute angle, $a$ is the opposite leg and $b$ is the adjacent leg, so its tangent is $\\frac{a}{b}$. For the other acute angle the roles switch, so its tangent is $\\frac{b}{a}$, the reciprocal. ${recipStep} So the tangent of the other acute angle is $${recip}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `In a right triangle, the tangent of one of the two acute angles is $${given}$. What is the tangent of the other acute angle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: recip,
      explanation: explanation
    };
  }
};

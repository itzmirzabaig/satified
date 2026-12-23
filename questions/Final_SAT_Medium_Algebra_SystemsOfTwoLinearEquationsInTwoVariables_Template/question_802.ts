import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 802
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 1, 2, 3, 5, -3]
 * - Difficulty factors: [Substitution, solve for y]
 * - Distractor patterns: [-15, -9, 9, 15]
 * - Constraints: [Integer solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REBUILD: original computed m3 with numerator/denominator swapped, so the
 * displayed second equation did not pass through the solution point and the
 * explanation's "double check" failed; it also produced repeating decimals.
 * Rebuilt answer-first: line 2 (m2*y = m3*x) passes through the origin, so
 * parameterizing the solution as (x,y) = (m2*t, m3*t) puts the point exactly
 * on it. Line 1 (y = m*x + b) is then fitted with integer m and b. Everything
 * is integer for every draw.
 */

export const generator_802 = {
  metadata: {
    id: "802",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Build a consistent integer system with a unique solution.
    //   Line 1: y = m*x + b        (b negative)
    //   Line 2: m2*y = m3*x        (through the origin)
    // Point (x,y) = (m2*t, m3*t) lies on line 2 for any t. Fit line 1 to it.
    let m = 0, b = 0, m2 = 0, m3 = 0, t = 0, xValue = 0, yValue = 0;
    let ok = false;
    let tries = 0;
    while (!ok && tries++ < 50) {
      m2 = getRandomInt(2, 5);
      m3 = getRandomInt(3, 8);
      t = getRandomInt(1, 2);
      m = getRandomInt(2, 5);

      xValue = m2 * t;
      yValue = m3 * t;
      b = yValue - m * xValue; // makes line 1 pass through (xValue, yValue)

      // Require: distinct positive x,y (m2 != m3), a genuinely negative and
      // bounded intercept, and non-parallel lines (unique solution).
      ok =
        m2 !== m3 &&
        b <= -1 && b >= -9 &&
        (m2 * m - m3) !== 0 &&
        // Q1273 fix: the choices for asking x (x, y, -x, t) and for asking y
        // (y, x, sign slip y, m*x) must be distinct by value.
        new Set([xValue, yValue, -xValue, t]).size === 4 &&
        new Set([yValue, xValue, b - m * xValue, m * xValue]).size === 4;
    }
    // Deterministic fallback (never hit in practice, keeps output valid).
    if (!ok) {
      m2 = 2; m3 = 5; t = 1; m = 3;
      xValue = 2; yValue = 5; b = yValue - m * xValue; // = -1
    }

    // Fixed (Q1273): before, the stem said "system of equations below", the wrong choices
    // (-y, x, -x) had no reasons and -x was no real slip, the choices were not typeset, the
    // explanation ended "So the correct choice is $C$" instead of the required format and could
    // show "1x", and it always asked for y. Now the stem says "shown", it asks for x or y, each
    // wrong choice is a real slip whose reason names its value, and the explanation follows the
    // required format. With b = -(m2*m - m3)*t, every value below is an integer, and the
    // loop above redraws until the four choices are distinct.
    const bSign = b >= 0 ? '+' : '-';
    const absB = Math.abs(b);
    const coef = (c: number) => (c === 1 ? '' : c === -1 ? '-' : `${c}`);

    const askX = Math.random() < 0.5;
    const asked = askX ? 'x' : 'y';

    const questionText = `$$\\begin{cases} y = ${m}x ${bSign} ${absB} \\\\ ${m2}y = ${m3}x \\end{cases}$$\n\nIf $(x, y)$ is the solution to the system of equations shown, what is the value of $${asked}$?`;

    const distM = m2 * m;                 // coefficient of x from m2*(m*x)
    const constTerm = m2 * b;             // m2*b (negative)
    const absConst = Math.abs(constTerm);
    const xCoeff = distM - m3;            // nonzero and positive by the guard on b
    const signFlipY = m * (-xValue) + b;  // y found from the sign slip x = -xValue
    const noInterceptY = m * xValue;      // y found by leaving out b

    type Opt = { value: number; isCorrect: boolean; reason: string };
    const optionsData: Opt[] = askX
      ? [
          { value: xValue, isCorrect: true, reason: '' },
          { value: yValue, isCorrect: false,
            reason: `$${yValue}$ is the value of $y$ in the solution, not the value of $x$` },
          { value: -xValue, isCorrect: false,
            reason: `$${-xValue}$ comes from moving $-${absConst}$ to the other side of $${distM}x - ${absConst} = ${m3}x$ without changing its sign, which gives $${coef(xCoeff)}x = -${absConst}$` },
          { value: t, isCorrect: false,
            reason: `$${t}$ comes from multiplying only $${m}x$ by $${m2}$ and not $-${absB}$, which gives $${distM}x - ${absB} = ${m3}x$ and then $${coef(xCoeff)}x = ${absB}$` }
        ]
      : [
          { value: yValue, isCorrect: true, reason: '' },
          { value: xValue, isCorrect: false,
            reason: `$${xValue}$ is the value of $x$ in the solution, not the value of $y$` },
          { value: signFlipY, isCorrect: false,
            reason: `$${signFlipY}$ comes from moving $-${absConst}$ to the other side of $${distM}x - ${absConst} = ${m3}x$ without changing its sign, which gives $x = ${-xValue}$ and then $y = ${m}(${-xValue}) - ${absB} = ${signFlipY}$` },
          { value: noInterceptY, isCorrect: false,
            reason: `$${noInterceptY}$ is $${m}(${xValue})$, which leaves out the $-${absB}$ when substituting $x = ${xValue}$ into the first equation` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${opt.value}$`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    let solution = `Substitute $${m}x - ${absB}$ for $y$ in the second equation: $${m2}(${m}x - ${absB}) = ${m3}x$. Distributing $${m2}$ gives $${distM}x - ${absConst} = ${m3}x$. Subtracting $${m3}x$ from both sides and adding $${absConst}$ to both sides gives $${coef(xCoeff)}x = ${absConst}$`;
    solution += xCoeff === 1 ? '.' : `, so $x = ${xValue}$.`;
    solution += askX
      ? ` Check: the first equation gives $y = ${m}(${xValue}) - ${absB} = ${yValue}$, and $${m2}(${yValue}) = ${m2 * yValue}$ equals $${m3}(${xValue}) = ${m3 * xValue}$.`
      : ` Substituting $x = ${xValue}$ into the first equation gives $y = ${m}(${xValue}) - ${absB} = ${yValue}$.`;

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

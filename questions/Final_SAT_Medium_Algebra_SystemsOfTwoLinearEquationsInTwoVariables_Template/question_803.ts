import { getRandomNonZeroInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 803
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 6, -7, -1, 16, 36]
 * - Difficulty factors: [Substitution with negative numbers]
 * - Distractor patterns: [(-4, -8), (-20/13, -80/13), (4, 40), (20, 136)]
 * - Constraints: [Integer solution with negatives]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * INTENT: Solve a 2x2 linear system by substitution. First equation gives
 * y = m x + b; second equation a2 x - y = c is constructed so the unique
 * solution is x = -4, y = m(-4) + b. Distractors model a sign error on x
 * and a "used +4 instead of -4" arithmetic error.
 */

export const generator_803 = {
  metadata: {
    id: "803",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1274): x was always -4, the slope, intercept and x coefficient always had the same
    // signs and the second equation was always ax - y = c; math used \( \) instead of $...$; the
    // choices were not typeset; one reason claimed (4, 4m + b) satisfies neither equation (it
    // satisfies the first); (4, y) and (-4, y with x = 4) were not real slips; reasons named few
    // values and ended with periods; "left-hand side" was a hyphenated compound. Now x, every
    // sign and the form of the second equation vary, values are typeset, and the wrong choices
    // are three real slips (constant moved with the wrong sign, coordinates swapped, sign error
    // solving the second equation for y), each reason naming its values. Redraw until all valid.
    const lin = (k: number, e: number, v = 'x') =>
      `${k === 1 ? '' : k === -1 ? '-' : k}${v}${e === 0 ? '' : e > 0 ? ` + ${e}` : ` - ${-e}`}`;
    const neg = (n: number) => `(${n})`; // always parenthesize so m(1) never reads as m1

    let m = 0, b = 0, a = 0, x0 = 0, y0 = 0, c = 0, k = 0, e = 0, x1 = 0, y1 = 0;
    let minus = true;
    let guard = 0;
    do {
      m = getRandomNonZeroInt(-7, 7);
      b = getRandomNonZeroInt(-15, 15);
      a = getRandomNonZeroInt(-9, 9);
      x0 = getRandomNonZeroInt(-6, 6);
      minus = Math.random() < 0.5;          // second equation ax - y = c or ax + y = c
      y0 = m * x0 + b;
      c = minus ? a * x0 - y0 : a * x0 + y0;
      k = minus ? a - m : a + m;            // x coefficient after substituting
      e = minus ? -b : b;                   // constant after substituting: kx + e = c
      // Slip 1: moving the constant e to the right side with the wrong sign: kx = c + e.
      x1 = (c + e) / k;
      y1 = m * x1 + b;
    } while (
      guard++ < 1000 && (
        Math.abs(m) < 2 || Math.abs(a) < 2 || Math.abs(k) < 2 ||
        !Number.isInteger(x1) || Math.abs(x1) > 25 ||
        y0 === 0 || y0 === x0 || Math.abs(y0) > 40 || Math.abs(c) > 99 ||
        (x1 === y0 && y1 === x0)
      )
    );

    const eq1 = `y = ${lin(m, b)}`;
    const eq2 = `${a}x ${minus ? '-' : '+'} y = ${c}`;
    const questionText = `What is the solution $(x, y)$ to the given system of equations?\n\n$$${eq1}$$\n$$${eq2}$$`;

    const pt = (p: number, q: number) => `$(${p}, ${q})$`;
    const absE = Math.abs(e);
    // Correct and slipped forms of y from the second equation.
    const yRight = minus ? lin(a, -c) : lin(-a, c);
    const yWrong = minus ? lin(-a, c) : lin(a, -c);

    const optionsData = [
      { text: pt(x0, y0), isCorrect: true, reason: '' },
      { text: pt(x1, y1), isCorrect: false,
        reason: `${pt(x1, y1)} comes from ${e > 0 ? `adding $${absE}$ to both sides of $${lin(k, e)} = ${c}$ instead of subtracting it` : `subtracting $${absE}$ from both sides of $${lin(k, e)} = ${c}$ instead of adding it`}, which gives $${k}x = ${c + e}$, so $x = ${x1}$ and then $y = ${m}${neg(x1)} ${b > 0 ? '+' : '-'} ${Math.abs(b)} = ${y1}$` },
      { text: pt(y0, x0), isCorrect: false,
        reason: `${pt(y0, x0)} lists the coordinates in the wrong order; the solution has $x = ${x0}$ and $y = ${y0}$, so the ordered pair is ${pt(x0, y0)}` },
      { text: pt(x0, -y0), isCorrect: false,
        reason: `${pt(x0, -y0)} has the correct $x$-value, but it comes from a sign error in solving the second equation for $y$ as $y = ${yWrong}$ instead of $y = ${yRight}$, which gives $y = ${-y0}$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const distributed = minus
      ? `Distributing the negative sign gives $${a}x ${m > 0 ? '-' : '+'} ${Math.abs(m)}x ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${c}$, which simplifies to $${lin(k, e)} = ${c}$.`
      : `Combining like terms gives $${lin(k, e)} = ${c}$.`;
    const substituted = `$${a}x ${minus ? '-' : '+'} (${lin(m, b)}) = ${c}$`;
    const explanation =
      `Choice ${correctOption.letter} is correct. The first equation gives $y$ as $${lin(m, b)}$, so substituting $${lin(m, b)}$ for $y$ in the second equation gives ${substituted}. ` +
      `${distributed} ` +
      `${e > 0 ? `Subtracting $${absE}$ from` : `Adding $${absE}$ to`} both sides gives $${k}x = ${c - e}$, and dividing both sides by $${k}$ gives $x = ${x0}$. ` +
      `Substituting $${x0}$ for $x$ in $${eq1}$ gives $y = ${m}${neg(x0)} ${b > 0 ? '+' : '-'} ${Math.abs(b)}$, or $y = ${y0}$. ` +
      `Therefore, the solution is ${pt(x0, y0)}. ` +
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

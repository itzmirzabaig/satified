import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 830
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fractions: 1/9, 1/2 (simple fractions)]
 * - Difficulty factors: [Fractional coefficients, setting equal to solve]
 * - Distractor patterns: [-9, -7, 0, 2]
 * - Constraints: [Clean fraction arithmetic, x=0 solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_830 = {
  metadata: {
    id: "830",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1301): both lines always passed through the origin, so the answer was always 0;
    // the wrong choices were drawn at random from a pool with no real slip behind them; the
    // explanation called the product of the denominators their least common multiple (false
    // for 6 and 3), showed unreduced slopes such as 4/4, and listed the choices in its own
    // "Correct." / "Incorrect." lines instead of the standard format. Now each line has its own
    // reduced fractional slope and a nonzero integer intercept, the solution is a varied integer
    // point, it asks for x or for y, and each wrong choice is a real slip whose reason names its
    // value. A redraw loop keeps all four choices distinct by value.
    const gcd = (p: number, q: number): number => (q === 0 ? Math.abs(p) : gcd(q, p % q));
    const askX = getRandomInt(0, 1) === 1;

    // Writes c times x as "x", "-x" or "cx", never "1x".
    const xTerm = (c: number) => (c === 1 ? 'x' : c === -1 ? '-x' : `${c}x`);
    // Writes a constant after another term as "+ c" or "- c".
    const plus = (c: number) => (c < 0 ? `- ${-c}` : `+ ${c}`);

    let n1 = 1, d1 = 2, s1 = 1, n2 = 1, d2 = 3, s2 = 1;
    let L = 6, A = 0, B = 0, t = 1, x0 = 0, y0 = 0, b1 = 0, b2 = 0;
    let answer = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    for (let tries = 0; tries < 500; tries++) {
      n1 = getRandomInt(1, 4); d1 = getRandomInt(2, 6);
      n2 = getRandomInt(1, 4); d2 = getRandomInt(2, 6);
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;
      s1 = getRandomElement([-1, 1]);
      s2 = getRandomElement([-1, 1]);
      L = (d1 * d2) / gcd(d1, d2);
      if (L > 12) continue;
      A = (s1 * n1 * L) / d1; // first slope times L
      B = (s2 * n2 * L) / d2; // second slope times L
      if (A === B) continue;
      t = getRandomElement([-3, -2, -1, 1, 2, 3]);
      x0 = t * L;
      y0 = getRandomInt(-9, 9);
      b1 = y0 - A * t;
      b2 = y0 - B * t;
      if (b1 === 0 || b2 === 0) continue;

      if (askX) {
        answer = x0;
        optionsData = [
          { text: `$${x0}$`, isCorrect: true, reason: '' },
          { text: `$${-x0}$`, isCorrect: false,
            reason: `$${-x0}$ comes from a sign error when moving the constants, which gives $${xTerm(A - B)} = ${L * (b1 - b2)}$` },
          { text: `$${t}$`, isCorrect: false,
            reason: `$${t}$ comes from multiplying only the terms with $x$ by $${L}$ and not the constants, which gives $${xTerm(A - B)} = ${b2 - b1}$` },
          { text: `$${y0}$`, isCorrect: false,
            reason: `$${y0}$ is the value of $y$, not the value of $x$` },
        ];
      } else {
        answer = y0;
        const signSlip = y0 - 2 * A * t; // first equation evaluated at x = -x0
        optionsData = [
          { text: `$${y0}$`, isCorrect: true, reason: '' },
          { text: `$${x0}$`, isCorrect: false,
            reason: `$${x0}$ is the value of $x$, not the value of $y$` },
          { text: `$${signSlip}$`, isCorrect: false,
            reason: `$${signSlip}$ comes from a sign error that gives $x = ${-x0}$ and then substituting $${-x0}$ into the first equation` },
          { text: `$${A * t}$`, isCorrect: false,
            reason: `$${A * t}$ comes from substituting $x = ${x0}$ into the first equation but leaving out the constant $${b1}$` },
        ];
      }
      if (new Set(optionsData.map(o => o.text)).size === 4) break;
    }

    const frac1 = `${s1 < 0 ? '-' : ''}\\frac{${n1}}{${d1}}`;
    const frac2 = `${s2 < 0 ? '-' : ''}\\frac{${n2}}{${d2}}`;

    const questionText = `The solution to the given system of equations is $(x, y)$. What is the value of $${askX ? 'x' : 'y'}$?\n\n$$\\begin{cases} y = ${frac1}x ${plus(b1)} \\\\ y = ${frac2}x ${plus(b2)} \\end{cases}$$`;

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const k = A - B;
    let solution = `Both equations give $y$, so set the two expressions equal: $${frac1}x ${plus(b1)} = ${frac2}x ${plus(b2)}$. ` +
      `Multiplying each side by $${L}$ clears the fractions: $${xTerm(A)} ${plus(L * b1)} = ${xTerm(B)} ${plus(L * b2)}$. ` +
      `Moving the terms with $x$ to one side and the constants to the other gives $${xTerm(k)} = ${L * (b2 - b1)}$`;
    // When the combined coefficient is 1, the step above already reads x = x0.
    solution += k === 1 ? '.' : `. Dividing each side by $${k}$ gives $x = ${x0}$.`;
    if (!askX) {
      solution += ` Substituting $x = ${x0}$ into the first equation gives $y = ${frac1}(${x0}) ${plus(b1)} = ${A * t} ${plus(b1)} = ${y0}$.`;
    }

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

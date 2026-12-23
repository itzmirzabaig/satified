import { getRandomInt, getRandomNonZeroInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 798
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 6, 7, 2, 2, results: 28, 10]
 * - Difficulty factors: [Substitution after simplification, solve for y]
 * - Distractor patterns: [-2, 7, 14, 18]
 * - Constraints: [Integer solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_798 = {
  metadata: {
    id: "798",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1269): the explanation did not use the Choice ... is correct format, no wrong choice
  // had a reason, two wrong choices were y + 1 and y - 1 and one was 2y (no real slips), the
  // stem and explanation could show "1y", the explanation showed "0 - -6" and left "12x"
  // outside math, y was always negative and x always positive, and it always asked for y.
  // Now x and y can each be positive or negative, it asks for x or y, the elimination uses the
  // least common multiple, and each wrong choice is one real slip (the other variable's value,
  // a sign error when dividing, or forgetting to divide by the coefficient), each with a reason
  // naming its values. A redraw loop keeps all four choices distinct.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    const term = (c: number, v: string) => (c === 1 ? v : `${c}${v}`);
    const eqText = (a: number, b: number, r: number) => `${term(a, 'x')} + ${term(b, 'y')} = ${r}`;
    const minus = (p: number, q: number) => `${p} - ${q < 0 ? `(${q})` : q}`;

    // STEP 1: Answer first. Positive coefficients; equation 2 is the simpler one. Redraw until
    // the system has one solution, the coefficient left after elimination is at least 2, no
    // right side is 0, and all four choices differ.
    const askY = getRandomElement([true, false]);
    let x = 0, y = 0, a1 = 0, b1 = 0, a2 = 0, b2 = 0;
    let k1 = 1, k2 = 1, c1 = 0, c2 = 0, R1 = 0, R2 = 0, d = 0, rhs = 0;
    let firstMinusSecond = true;
    let ans = 0, other = 0;
    for (let guard = 0; guard < 1000; guard++) {
      x = getRandomNonZeroInt(-8, 8);
      y = getRandomNonZeroInt(-6, 6);
      a1 = getRandomInt(4, 8);
      b1 = getRandomInt(5, 9);
      a2 = getRandomInt(2, 3);
      b2 = getRandomInt(1, 3);
      if (a1 * b2 === a2 * b1) continue;   // parallel or same line

      // Eliminate the variable that is NOT asked for.
      const e1 = askY ? a1 : b1, e2 = askY ? a2 : b2;   // coefficients to eliminate
      const s1 = askY ? b1 : a1, s2 = askY ? b2 : a2;   // coefficients that stay
      const L = (e1 * e2) / gcd(e1, e2);
      k1 = L / e1; k2 = L / e2;
      const r1 = a1 * x + b1 * y, r2 = a2 * x + b2 * y;
      if (r1 === 0 || r2 === 0) continue;   // a right side of 0 would show "0 - 18" style steps
      c1 = k1 * s1; c2 = k2 * s2;
      R1 = k1 * r1; R2 = k2 * r2;
      firstMinusSecond = c1 > c2;                         // subtract so the coefficient is positive
      d = firstMinusSecond ? c1 - c2 : c2 - c1;
      rhs = firstMinusSecond ? R1 - R2 : R2 - R1;
      ans = askY ? y : x;
      other = askY ? x : y;
      if (d < 2) continue;
      const vals = [ans, other, -ans, rhs];
      if (new Set(vals).size !== 4) continue;
      break;
    }
    const r1 = a1 * x + b1 * y, r2 = a2 * x + b2 * y;
    const v = askY ? 'y' : 'x', w = askY ? 'x' : 'y';

    // STEP 2: Question text, one equation per line.
    const questionText = `$${eqText(a1, b1, r1)}$\n$${eqText(a2, b2, r2)}$\n\nThe solution to the given system of equations is $(x, y)$. What is the value of $${v}$?`;

    // STEP 3: Options, one real slip per wrong choice.
    const optionsData = [
      { text: `${ans}`, isCorrect: true, reason: '' },
      { text: `${other}`, isCorrect: false,
        reason: `$${other}$ is the value of $${w}$, not the value of $${v}$` },
      { text: `${-ans}`, isCorrect: false,
        reason: `$${-ans}$ comes from a sign error when dividing $${rhs}$ by $${d}$` },
      { text: `${rhs}`, isCorrect: false,
        reason: `$${rhs}$ is the value of $${term(d, v)}$; it still has to be divided by $${d}$ to find $${v}$` }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Explanation by elimination of the other variable.
    const e1 = askY ? a1 : b1;
    const L = k1 * e1;
    const scaled1 = askY ? eqText(L, c1, R1) : eqText(c1, L, R1);
    const scaled2 = askY ? eqText(L, c2, R2) : eqText(c2, L, R2);
    let scaleStep: string;
    if (k1 === 1 && k2 === 1) {
      scaleStep = `Both equations already have the term $${term(L, w)}$.`;
    } else if (k1 === 1) {
      scaleStep = `Multiply both sides of the second equation by $${k2}$ so that both equations have the term $${term(L, w)}$: $${scaled2}$.`;
    } else if (k2 === 1) {
      scaleStep = `Multiply both sides of the first equation by $${k1}$ so that both equations have the term $${term(L, w)}$: $${scaled1}$.`;
    } else {
      scaleStep = `Multiply both sides of the first equation by $${k1}$ and both sides of the second equation by $${k2}$ so that both equations have the term $${term(L, w)}$: $${scaled1}$ and $${scaled2}$.`;
    }
    const [hiC, loC, hiR, loR] = firstMinusSecond ? [c1, c2, R1, R2] : [c2, c1, R2, R1];
    const subtractStep = firstMinusSecond
      ? `Subtracting the second equation from the first eliminates $${w}$`
      : `Subtracting the first equation from the second eliminates $${w}$`;
    const explanation =
      `Choice ${correctOption.letter} is correct. To find $${v}$, eliminate $${w}$. ${scaleStep} ` +
      `${subtractStep}: $${term(hiC, v)} - ${term(loC, v)} = ${minus(hiR, loR)}$, so $${term(d, v)} = ${rhs}$. ` +
      `Dividing both sides by $${d}$ gives $${v} = ${ans}$. ` +
      `Check: with $x = ${x}$ and $y = ${y}$, $${a1}(${x}) + ${b1}(${y}) = ${r1}$ and $${a2}(${x}) + ${b2}(${y}) = ${r2}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

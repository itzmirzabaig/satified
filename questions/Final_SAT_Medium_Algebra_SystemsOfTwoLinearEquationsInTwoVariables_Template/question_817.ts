import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 817
 *
 * ORIGINAL ANALYSIS: [Systems of two linear equations - substitution method]
 * - Number ranges: [coefficients: small integers, solution: negative integers (-1 to -8)]
 * - Difficulty factors: [Solving a 2-variable linear system using substitution]
 * - Constraints: [Medium - integer solution with both x and y negative]
 * - Question type: [Multiple Choice Text]
 */

export const generator_817 = {
  metadata: {
    id: "817",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1288): the explanation had no "Choice X is incorrect because" reason for each wrong
  // choice (one vague closing sentence instead), the stem could show "1y", the explanation could
  // show "+ 0", and two wrong choices were bare sign flips that no consistent slip produces.
  // Now b = 0 is redrawn, a coefficient of 1 prints as plain y, and each wrong choice is a real
  // slip followed through: coordinates written in the wrong order, a sign dropped when dividing
  // for x (with y found from that x), and y - mx = b solved as y = -mx + b (carried through).
  // Each reason names its values.
  generate: (): QuestionData => {
    // Answer first: (x, y) both negative integers with x != y, so the solution is exact.
    // The move slip (writing y = -m x + b) must give a whole number x, so draws are redrawn
    // until it does and all four pairs differ. Fallback values satisfy every condition.
    let x = -2, y = -3, m = 2, b = 1, p = 4, q = 3;
    let moveX = 1, moveY = -1;
    let ok = false;
    for (let tries = 0; tries < 2000 && !ok; tries++) {
      x = -getRandomInt(1, 8);
      y = -getRandomInt(1, 8);
      m = getRandomInt(2, 6);
      b = y - m * x; // first equation y = m x + b, shown as y - m x = b
      q = getRandomInt(1, 4);
      p = getRandomInt(2, 6); // p + q m >= 4, so the lines are never parallel
      if (x === y || b === 0) continue;
      const d = p - q * m; // coefficient of x after the move slip
      if (d === 0) continue;
      const num = p * x + q * y - q * b;
      if (num % d !== 0) continue;
      moveX = num / d;
      moveY = -m * moveX + b;
      if (Math.abs(moveY) > 99) continue;
      const keys = new Set([`${x},${y}`, `${y},${x}`, `${-x},${-m * x + b}`, `${moveX},${moveY}`]);
      ok = keys.size === 4;
    }
    const r = p * x + q * y; // exact by construction

    const coeffX = p + q * m; // coefficient of x after substitution
    const qb = q * b;
    const rhs = r - qb; // coeffX * x = rhs
    const signed = (n: number) => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`);
    const qTerm = q === 1 ? 'y' : `${q}y`;
    const qMul = q === 1 ? '' : `${q}`;

    // Wrong pairs, each from one slip carried through consistently.
    const swapped = { x: y, y: x }; // coordinates in the wrong order
    const divX = -x; // sign dropped when dividing rhs by coeffX
    const divSlip = { x: divX, y: m * divX + b };
    const moveSlip = { x: moveX, y: moveY }; // y - m x = b solved as y = -m x + b
    const dMove = p - q * m;

    const pair = (P: { x: number; y: number }) => `(${P.x}, ${P.y})`;
    const optionsData = [
      { text: `$${pair({ x, y })}$`, isCorrect: true, reason: '' },
      { text: `$${pair(swapped)}$`, isCorrect: false,
        reason: `$${pair(swapped)}$ lists the coordinates in the wrong order; the solution has $x = ${x}$ and $y = ${y}$, so the ordered pair is $${pair({ x, y })}$` },
      { text: `$${pair(divSlip)}$`, isCorrect: false,
        reason: `$${pair(divSlip)}$ comes from dropping the negative sign when dividing $${rhs}$ by $${coeffX}$, which gives $x = ${divX}$ instead of $x = ${x}$, and then $y = ${m}(${divX}) ${signed(b)} = ${divSlip.y}$` },
      { text: `$${pair(moveSlip)}$`, isCorrect: false,
        reason: `$${pair(moveSlip)}$ comes from a sign error when solving the first equation for $y$: writing $y = -${m}x ${signed(b)}$ instead of $y = ${m}x ${signed(b)}$ leads to $${dMove === 1 ? "" : dMove === -1 ? "-" : dMove}x ${signed(qb)} = ${r}$, so $x = ${moveX}$ and $y = -${m}(${moveX}) ${signed(b)} = ${moveY}$` }
    ];
    // All four pairs are distinct by value (checked in the redraw loop).

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation =
      `Choice ${correctOption.letter} is correct. Solving the first equation for $y$ gives $y = ${m}x ${signed(b)}$. ` +
      `Substituting this expression for $y$ into the second equation gives $${p}x + ${qMul}(${m}x ${signed(b)}) = ${r}$, which simplifies to $${coeffX}x ${signed(qb)} = ${r}$. ` +
      `${qb >= 0 ? 'Subtracting' : 'Adding'} $${Math.abs(qb)}$ ${qb >= 0 ? 'from' : 'to'} both sides gives $${coeffX}x = ${rhs}$, and dividing both sides by $${coeffX}$ gives $x = ${x}$. ` +
      `Substituting $x = ${x}$ into $y = ${m}x ${signed(b)}$ gives $y = ${m}(${x}) ${signed(b)} = ${y}$. ` +
      `So the solution is $${pair({ x, y })}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `$\\begin{cases} y - ${m}x = ${b} \\\\ ${p}x + ${qTerm} = ${r} \\end{cases}$\nWhat is the solution $(x, y)$ to the given system of equations?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

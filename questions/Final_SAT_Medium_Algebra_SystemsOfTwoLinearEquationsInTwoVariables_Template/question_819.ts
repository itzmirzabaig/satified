import { getRandomInt, getRandomNonZeroInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 819
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 5, 3, 1, 3, results: 38, 10]
 * - Difficulty factors: [Elimination, solve for x]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Integer answer 7]
 * - Question type: [Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_819 = {
  metadata: {
    id: "819",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: before, the stem said "system of equations below", the second
    // equation could show "1x", the explanation was a numbered markdown list
    // that did not start with "The correct answer is", and every draw had equal
    // y coefficients and asked for x. Now the eliminated variable (x or y), the
    // operation (subtract equal coefficients or add opposite ones), the order of
    // the equations and the variable asked for all vary, and the explanation is
    // plain sentences that start with the answer.
    const elimVar = getRandomElement(['x', 'y']);
    const solveVar = elimVar === 'x' ? 'y' : 'x';
    const addMode = Math.random() < 0.4;
    const askElim = Math.random() < 0.35; // ask for the eliminated variable (needs back substitution)

    let a1 = 0, a2 = 0, c = 0, uVal = 0, wVal = 0, guard = 0;
    do {
      c = getRandomInt(2, 6);
      a1 = getRandomInt(2, 9);
      a2 = getRandomInt(1, 8);
      uVal = getRandomInt(2, 12);
      wVal = getRandomNonZeroInt(-8, 8);
      guard++;
    } while (
      guard < 200 &&
      ((addMode ? a1 + a2 < 3 : a1 - a2 < 2) || // need a real division step
        a1 * uVal + c * wVal === 0 || // no right side of 0 (would show "+ 0")
        a2 * uVal + (addMode ? -c : c) * wVal === 0)
    );
    if ((addMode ? a1 + a2 < 3 : a1 - a2 < 2) || a1 * uVal + c * wVal === 0 || a2 * uVal + (addMode ? -c : c) * wVal === 0) {
      a1 = 7; a2 = 3; c = 5; uVal = 10; wVal = 3; // deterministic fallback, both sides nonzero
    }

    // Equation A: a1*u + c*w = rA. Equation B: a2*u + (+c or -c)*w = rB.
    const cB = addMode ? -c : c;
    const rA = a1 * uVal + c * wVal;
    const rB = a2 * uVal + cB * wVal;
    const xVal = solveVar === 'x' ? uVal : wVal;
    const yVal = solveVar === 'y' ? uVal : wVal;

    // Coefficient display: 1 -> "", -1 -> "-".
    const coef = (k: number, v: string) => (k === 1 ? v : k === -1 ? `-${v}` : `${k}${v}`);
    const lhs = (ku: number, kw: number) => {
      const kx = solveVar === 'x' ? ku : kw;
      const ky = solveVar === 'y' ? ku : kw;
      const yPart = ky < 0 ? `- ${coef(-ky, 'y')}` : `+ ${coef(ky, 'y')}`;
      return `${coef(kx, 'x')} ${yPart}`;
    };
    const eqA = `${lhs(a1, c)} = ${rA}`;
    const eqB = `${lhs(a2, cB)} = ${rB}`;
    const aFirst = Math.random() < 0.5;
    const first = aFirst ? eqA : eqB;
    const second = aFirst ? eqB : eqA;

    const askVar = askElim ? elimVar : solveVar;
    const answer = askVar === 'x' ? xVal : yVal;

    const questionText = `$\\begin{cases} ${first} \\\\ ${second} \\end{cases}$\n\nIn the solution $(x, y)$ to the given system of equations, what is the value of $${askVar}$?`;

    // Elimination step.
    const k = addMode ? a1 + a2 : a1 - a2;
    const rhs = addMode ? rA + rB : rA - rB;
    const rB_ = rB < 0 ? `(${rB})` : `${rB}`;
    let elimStep: string;
    if (addMode) {
      elimStep = `The coefficients of $${elimVar}$ are $${c}$ and $${-c}$, so adding the two equations eliminates $${elimVar}$: $(${lhs(a1, c)}) + (${lhs(a2, cB)}) = ${rA} + ${rB_}$, which gives $${coef(k, solveVar)} = ${rhs}$.`;
    } else {
      const order = aFirst ? 'the second equation from the first' : 'the first equation from the second';
      elimStep = `Both equations have $${coef(c, elimVar)}$, so subtracting ${order} eliminates $${elimVar}$: $(${lhs(a1, c)}) - (${lhs(a2, cB)}) = ${rA} - ${rB_}$, which gives $${coef(k, solveVar)} = ${rhs}$.`;
    }
    let steps = `${elimStep} Dividing both sides by $${k}$ gives $${solveVar} = ${uVal}$.`;
    if (askElim) {
      // Back substitute into equation A: a1*u + c*w = rA.
      const uTerm = a1 * uVal;
      const rest = rA - uTerm;
      // Keep the x term before the y term, as in the equation itself.
      const subst = solveVar === 'x'
        ? `${a1}(${uVal}) + ${coef(c, elimVar)}`
        : `${coef(c, elimVar)} + ${a1}(${uVal})`;
      const substSimple = solveVar === 'x'
        ? `${uTerm} + ${coef(c, elimVar)}`
        : `${coef(c, elimVar)} + ${uTerm}`;
      steps += ` Substituting $${uVal}$ for $${solveVar}$ in the equation $${eqA}$ gives $${subst} = ${rA}$, or $${substSimple} = ${rA}$. Subtracting $${uTerm}$ from both sides gives $${coef(c, elimVar)} = ${rest}$, so $${elimVar} = ${wVal}$.`;
    }

    return {
      questionText: questionText,
      figureCode: null,
      options: [],
      correctAnswer: answer.toString(),
      explanation: `The correct answer is ${answer}. ${steps}`
    };
  }
};

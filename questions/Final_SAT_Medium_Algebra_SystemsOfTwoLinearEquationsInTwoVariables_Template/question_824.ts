import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 824
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: double-digit after scaling]
 * - Difficulty factors: [Infinitely many solutions = equivalent equations]
 * - Distractor patterns: [Various sign combinations that break proportionality]
 * - Constraints: [Correct answer must be a scalar multiple of the original]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * A system has infinitely many solutions iff the two equations are equivalent
 * (one is a nonzero scalar multiple of the other). The correct choice is
 * m*(a,b,c) with m = +/-2..5. The wrong choices are slips made while multiplying:
 * constant left unmultiplied, or one sign not changed. None is proportional to (a,b,c).
 */

// Render "Ax +/- |B|y = C" with sign-aware joining (never produces "+ -").
function fmtEq(A: number, B: number, C: number): string {
  const aTerm = `${A < 0 ? '-' : ''}${Math.abs(A)}x`;
  const bTerm = `${B < 0 ? '-' : '+'} ${Math.abs(B)}y`;
  return `${aTerm} ${bTerm} = ${C}`;
}

export const generator_824 = {
  metadata: {
    id: "824",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1295 review): there was no reason per wrong choice in the Choice X is incorrect because
    // format, the multiplier sat outside math, the wrong choices were sign flips with no student slip
    // behind them, and the correct choice was always a positive multiple of an equation with a
    // positive constant. Now the multiplier can be negative, the constant's sign varies, and each
    // wrong choice is a real slip (constant not multiplied, one sign not changed) with a reason
    // naming its equation and how many solutions it gives.
    const a = getRandomInt(2, 6) * getRandomElement([-1, 1]);
    const b = getRandomInt(3, 8) * getRandomElement([-1, 1]);
    const c = getRandomInt(30, 80) * getRandomElement([-1, 1]);
    const m = getRandomInt(2, 5) * getRandomElement([-1, 1]);   // never 1 or -1

    const original = fmtEq(a, b, c);
    const correctEq = fmtEq(m * a, m * b, m * c);
    // Each wrong triple is distinct from the others and from m*(a, b, c) because m is not 1 or -1,
    // and none is proportional to (a, b, c) because a, b and c are nonzero.
    const leftOnly = fmtEq(m * a, m * b, c);        // multiplied the x and y terms only
    const ySignWrong = fmtEq(m * a, -m * b, m * c);  // sign slip on the y term
    const cSignWrong = fmtEq(m * a, m * b, -m * c);  // sign slip on the constant

    const optionsData = [
      { text: `$${correctEq}$`, isCorrect: true, reason: '' },
      { text: `$${leftOnly}$`, isCorrect: false,
        reason: `$${leftOnly}$ multiplies the $x$ and $y$ terms by $${m}$ but leaves the constant as $${c}$, so its graph is parallel to the graph of the first equation and the system has no solution` },
      { text: `$${ySignWrong}$`, isCorrect: false,
        reason: `$${ySignWrong}$ has a $y$ coefficient of $${-m * b}$ instead of $${m * b}$, so it is not a multiple of the first equation and the system has exactly one solution` },
      { text: `$${cSignWrong}$`, isCorrect: false,
        reason: `$${cSignWrong}$ has a constant of $${-m * c}$ instead of $${m * c}$, so its graph is parallel to the graph of the first equation and the system has no solution` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. A system of two linear equations has infinitely many solutions when the two equations are equivalent, which happens when one equation is the other with every term multiplied by the same nonzero number. Multiplying each term of $${original}$ by $${m}$ gives $${correctEq}$, so the two equations have the same graph and every solution of one is a solution of the other. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `One of the two equations in a system of linear equations is $${original}$. The system has infinitely many solutions. Which of the following could be the second equation in the system?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

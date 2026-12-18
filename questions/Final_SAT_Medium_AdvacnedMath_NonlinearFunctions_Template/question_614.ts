import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 614
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Cubic function x-intercepts identification
 * - Number ranges: Roots at -4, 1, and 3/2
 * - Difficulty: Medium - factoring cubic and identifying non-root
 */

export const generator_614 = {
  metadata: {
    id: "614",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const root1 = getRandomInt(-6, -2);
    const root2 = getRandomInt(1, 3);
    // root3Num is ODD so that root3 = root3Num/2 is a genuine non-integer
    // (3/2, 5/2, 7/2). This guarantees it can never equal the integer root2,
    // so the factor (2x - root3Num) always yields a THIRD distinct root and the
    // options (root2, 0) and (root3Num/2, 0) can never collide as the same point.
    const root3Num = getRandomElement([3, 5, 7]);
    const root3Den = 2;
    const root3 = root3Num / root3Den; // Fraction like 3/2
    
    // Format the factors
    const factor1 = `(x + ${Math.abs(root1)})`;
    const factor2 = `(x - ${root2})`;
    const factor3 = `(2x - ${root3Num})`; // Creates root at 3/2 when = 0
    
    const questionText = `If the given function $f(x)=${factor1}${factor2}${factor3}$ is graphed in the $xy$-plane, where $y=f(x)$, which of the following is NOT an $x$-intercept of the graph?`;
    
    // Before: the choices were not wrapped in $...$ (so (-2, 0) showed a hyphen for the minus sign),
    // the answer was the arbitrary point (-root2/|root1|, 0), the explanation wrote the factor
    // equations and "x-intercepts" outside math, and every wrong choice had the same reason
    // ("is an x-intercept") with no value named. Now the answer is a point a student gets from a
    // real slip, chosen at random among those that are not roots for this draw: the sign slip on
    // (2x - n), forgetting to divide n by 2, or the sign slip on (x - root2) or (x + |root1|).
    const roots = [root1, root2, root3];
    const candidates = [
      { v: -root3, tex: `\\left(-\\frac{${root3Num}}{${root3Den}}, 0\\right)`, x: `-\\frac{${root3Num}}{${root3Den}}`, slip: `taking the opposite sign when solving $${factor3} = 0$` },
      { v: root3Num, tex: `(${root3Num}, 0)`, x: `${root3Num}`, slip: `solving $${factor3} = 0$ without dividing $${root3Num}$ by $2$` },
      { v: -root2, tex: `(${-root2}, 0)`, x: `${-root2}`, slip: `taking the opposite sign when solving $${factor2} = 0$` },
      { v: -root1, tex: `(${-root1}, 0)`, x: `${-root1}`, slip: `taking the opposite sign when solving $${factor1} = 0$` }
    ].filter(c => !roots.includes(c.v));
    const pick = getRandomElement(candidates);
    const notRoot = pick.tex;
    const correctAnswer = `$${notRoot}$`;
    const f1 = pick.v - root1, f2 = pick.v - root2, f3 = 2 * pick.v - root3Num;
    const val = (n: number) => Number.isInteger(n) ? `${n}` : `${n < 0 ? '-' : ''}\\frac{${Math.abs(n * 2)}}{2}`;

    const optionsData = [
      { text: `$(${root1}, 0)$`, isCorrect: false, reason: `$(${root1}, 0)$ is an $x$-intercept, since $x = ${root1}$ makes the factor $${factor1}$ equal to $0$` },
      { text: correctAnswer, isCorrect: true, reason: '' },
      { text: `$(${root2}, 0)$`, isCorrect: false, reason: `$(${root2}, 0)$ is an $x$-intercept, since $x = ${root2}$ makes the factor $${factor2}$ equal to $0$` },
      { text: `$\\left(\\frac{${root3Num}}{${root3Den}}, 0\\right)$`, isCorrect: false, reason: `$\\left(\\frac{${root3Num}}{${root3Den}}, 0\\right)$ is an $x$-intercept, since $x = \\frac{${root3Num}}{${root3Den}}$ makes the factor $${factor3}$ equal to $0$` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. The $x$-intercepts of the graph are the points where $y = f(x) = 0$, which happens when one of the factors equals $0$. Setting $${factor1} = 0$ gives $x = ${root1}$, setting $${factor2} = 0$ gives $x = ${root2}$, and setting $${factor3} = 0$ gives $2x = ${root3Num}$, or $x = \\frac{${root3Num}}{${root3Den}}$. So the $x$-intercepts are $(${root1}, 0)$, $(${root2}, 0)$, and $\\left(\\frac{${root3Num}}{${root3Den}}, 0\\right)$. The point $${notRoot}$ is not among them: substituting $x = ${pick.x}$ makes the three factors equal to $${val(f1)}$, $${val(f2)}$, and $${val(f3)}$, none of which is $0$. This point comes from ${pick.slip}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 554
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Exponential function y-intercept
 * - Number ranges: Coefficient 11, base 1/12
 * - Difficulty: Medium - finding y-intercept of exponential
 * - Distractor patterns: Confusing base with y-intercept, calculation errors
 */

export const generator_554 = {
  metadata: {
    id: "554",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const coefficient = getRandomInt(5, 20);
    const baseNumerator = 1;
    // Fixed: a collision was dodged by nudging the denominator by 1 (now redrawn);
    // the choice (0, c times d) was not a real slip; reasons named no values;
    // "y-intercept" sat outside math. Now the wrong choices are g(1) (substituting
    // x = 1), the base to the power 0 alone, and the base's denominator taken as the
    // initial value, each with its value.
    let baseDenominator = getRandomInt(5, 15);
    // c != d keeps (0, d) and (0, c/d) away from (0, c) and (0, 1); d >= 5 > sqrt(20)
    // keeps c/d away from d.
    while (baseDenominator === coefficient) baseDenominator = getRandomInt(5, 15);
    const gcd = (p: number, q: number): number => (q === 0 ? p : gcd(q, p % q));
    const gd = gcd(coefficient, baseDenominator);
    const g1 = baseDenominator / gd === 1 ? `${coefficient / gd}` : `\\frac{${coefficient / gd}}{${baseDenominator / gd}}`;

    const questionText = `The function $g$ is defined by $g(x)=${coefficient}\\left(\\frac{${baseNumerator}}{${baseDenominator}}\\right)^{x}$. What is the $y$-intercept of the graph of $y=g(x)$ in the $xy$-plane?`;
    
    const correctAnswer = `$(0, ${coefficient})$`;

    const optionsData = [
      { text: correctAnswer, isCorrect: true, reason: '' },
      { text: `$\\left(0, ${g1}\\right)$`, isCorrect: false, reason: `$${g1}$ is $g(1)=${coefficient}\\left(\\frac{1}{${baseDenominator}}\\right)$, the value at $x=1$; the $y$-intercept is where $x=0$` },
      { text: `$(0, 1)$`, isCorrect: false, reason: `1 is $\\left(\\frac{1}{${baseDenominator}}\\right)^{0}$ alone; it still has to be multiplied by ${coefficient}` },
      { text: `$(0, ${baseDenominator})$`, isCorrect: false, reason: `${baseDenominator} is the denominator of the base $\\frac{1}{${baseDenominator}}$, which tells how the function decreases, not its value at $x=0$` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. The $y$-intercept of the graph is the point where $x=0$. Substituting $x=0$ gives $g(0)=${coefficient}\\left(\\frac{${baseNumerator}}{${baseDenominator}}\\right)^{0}=${coefficient}(1)=${coefficient}$, since any nonzero number raised to the power 0 is 1. So the $y$-intercept is $(0, ${coefficient})$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

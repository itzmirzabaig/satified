import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 984
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [ratio 9:5, x=162, find y]
 * - Difficulty factors: [Ratio to equation conversion, cross-multiplication]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Must result in integer answer]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_984 = {
  metadata: {
    id: "984",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: ratio x:y = 9:5, x=162, y=90
    // Strategy: ratio a:b, x = a*k, find y = b*k
    
    // Before: a and b could be equal (ratio 7 to 7, so y = x) or share a factor (ratio 6 to 4).
    // Now the ratio is always in lowest terms with a != b, like the original 9 to 5.
    const gcd = (p: number, q: number): number => (q === 0 ? p : gcd(q, p % q));
    let a = getRandomInt(2, 15); // ratio first term
    let b = getRandomInt(2, 15); // ratio second term
    while (a === b || gcd(a, b) !== 1) {
      a = getRandomInt(2, 15);
      b = getRandomInt(2, 15);
    }
    const k = getRandomInt(5, 30); // multiplier
    
    const x = a * k;
    const y = b * k;
    
    return {
      // Before: the variables x and y in the stem were plain text, not typeset as math, and the
      // product b times x (up to 6,750) was shown in math with no {,} comma.
      questionText: `The ratio $x$ to $y$ is equivalent to the ratio $${a}$ to $${b}$. If the value of $x$ is $${x}$, what is the value of $y$?`,
      figureCode: null,
      options: [],
      correctAnswer: y.toString(),
      explanation: `The correct answer is ${y}. It's given that the ratio of $x$ to $y$ is equivalent to the ratio $${a}$ to $${b}$. It follows that $\\frac{x}{y}=\\frac{${a}}{${b}}$. Multiplying each side of this equation by $${b}y$ yields $\\frac{(${b}y) x}{y}=\\frac{${a}(${b}y)}{${b}}$, or $${b}x=${a}y$. Dividing each side of this equation by $${a}$ yields $\\frac{${b} x}{${a}}=y$. Substituting $${x}$ for $x$ in this equation yields $\\frac{${b}(${x})}{${a}}=y$, which is equivalent to $\\frac{${(b * x).toLocaleString('en-US').replace(/,/g, '{,}')}}{${a}}=y$, or $${y}=y$. Therefore, if the value of $x$ is $${x}$, the value of $y$ is ${y}.`
    };
  }
};

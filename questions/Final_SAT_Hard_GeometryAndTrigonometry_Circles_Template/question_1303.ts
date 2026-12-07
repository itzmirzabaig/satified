import { getRandomInt, getRandomElement, shuffle, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1303
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (-5, 2), radius: 9]
 * - Difficulty factors: [Converting general form to standard form]
 * - Distractor patterns: [Sign errors on linear terms, wrong constant]
 * - Constraints: [Expansion must match]
 * - Question type: [Conceptual→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_1303 = {
  metadata: {
    id: "1303",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the explanation did not start with "The correct answer is", showed
    // "+ -55" when c was negative, wrote xy-plane outside math, and the center was
    // always left of the y-axis and above the x-axis. Now each center coordinate has
    // a random sign, every term is signed correctly, and the explanation shows each step.
    // STEP 1: Generate center (with random signs) and radius
    const h = getRandomElement([-1, 1]) * getRandomInt(3, 8);
    const k = getRandomElement([-1, 1]) * getRandomInt(1, 6);
    // Redraw r if it would make c = 0 (the equation would then end in "+ 0").
    let r = getRandomInt(5, 12);
    while (r * r === h * h + k * k) r = getRandomInt(5, 12);
    // Signed term helpers: lin(6, 'x') -> "+ 6x", lin(-12, 'y') -> "- 12y", num(-55) -> "- 55".
    const lin = (n: number, v: string) => `${n < 0 ? '-' : '+'} ${Math.abs(n)}${v}`;
    const num = (n: number) => `${n < 0 ? '-' : '+'} ${Math.abs(n)}`;
    const bin = (v: string, c: number) => `(${v} ${c < 0 ? '+' : '-'} ${Math.abs(c)})`;

    // STEP 2: Expand to general form x² + y² + ax + by + c = 0
    // (x-h)² + (y-k)² = r²
    // x² - 2hx + h² + y² - 2ky + k² = r²
    // x² + y² - 2hx - 2ky + (h² + k² - r²) = 0
    
    const a = -2 * h;  // Coefficient of x (should be positive if h negative)
    const b = -2 * k;  // Coefficient of y (negative)
    const c = h * h + k * k - r * r;
    
    return {
      questionText: `A circle in the $xy$-plane has its center at $(${h}, ${k})$ and has a radius of $${r}$. An equation of this circle is $x^2 + y^2 ${lin(a, 'x')} ${lin(b, 'y')} + c = 0$, where $c$ is a constant. What is the value of $c$?`,
      figureCode: null,
      options: [],
      correctAnswer: c.toString(),
      explanation: `The correct answer is ${c < 0 ? '-' : ''}${Math.abs(c)}. A circle in the $xy$-plane with center $(h, k)$ and radius $r$ has the equation $(x - h)^2 + (y - k)^2 = r^2$. So this circle has the equation $${bin('x', h)}^2 + ${bin('y', k)}^2 = ${r}^2$, or $${bin('x', h)}^2 + ${bin('y', k)}^2 = ${r * r}$. Expanding the squares gives $x^2 ${lin(a, 'x')} + ${h * h} + y^2 ${lin(b, 'y')} + ${k * k} = ${r * r}$. Subtracting $${r * r}$ from both sides and rearranging the terms gives $x^2 + y^2 ${lin(a, 'x')} ${lin(b, 'y')} + ${h * h} + ${k * k} - ${r * r} = 0$, which is $x^2 + y^2 ${lin(a, 'x')} ${lin(b, 'y')} ${num(c)} = 0$. Comparing this with the given equation shows that $c = ${h * h} + ${k * k} - ${r * r} = ${c}$.`
    };
  }
};

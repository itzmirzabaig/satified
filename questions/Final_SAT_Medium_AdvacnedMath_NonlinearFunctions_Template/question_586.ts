import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 586
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Function transformation (vertical shift)
 * - Number ranges: Simple integer coefficients (1-10 range)
 * - Difficulty: Medium - requires understanding vertical shifts
 * - Distractor patterns: Confusing shift direction, wrong operation type
 *
 * FIXED (options showed raw LaTeX): options 1 and 2 contained \\frac with no
 * $...$ delimiters, so the renderer displayed them literally ("g(x) =
 * \frac{4}{3}x^3"). All four options (and the matching correctAnswer string)
 * are now wrapped in $...$ with a proper x^{3} superscript — the same fix
 * as Q1470/Q1455/Q1472. Nothing else changed.
 */

export const generator_586 = {
  metadata: {
    id: "586",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Generate random coefficient and shift
    // Fixed: two wrong choices were not real slips (dividing the coefficient
    // by the shift, and a fractional exponent 3 over the shift), a shift of 1
    // gave \frac{3}{1}, "down 1 units", and unreduced fractions like 4/2;
    // reasons named no values. Now the shift is 2 to 6 and the wrong choices
    // are the upward shift and the two horizontal shifts (replacing x with
    // x - s or x + s), each reason naming its value.
    const coefficient = getRandomInt(2, 9);
    const shift = getRandomInt(2, 6);

    const questionText = `The function $f$ is defined by $f(x) = ${coefficient}x^3$. In the $xy$-plane, the graph of $y = g(x)$ is the result of shifting the graph of $y = f(x)$ down ${shift} units. Which equation defines function $g$?`;

    const correctAnswer = `$g(x) = ${coefficient}x^{3} - ${shift}$`;

    const optionsData = [
      { text: `$g(x) = ${coefficient}(x - ${shift})^{3}$`, isCorrect: false, reason: `$${coefficient}(x - ${shift})^{3}$ replaces $x$ with $x - ${shift}$, which shifts the graph ${shift} units to the right, not down` },
      { text: `$g(x) = ${coefficient}(x + ${shift})^{3}$`, isCorrect: false, reason: `$${coefficient}(x + ${shift})^{3}$ replaces $x$ with $x + ${shift}$, which shifts the graph ${shift} units to the left, not down` },
      { text: `$g(x) = ${coefficient}x^{3} + ${shift}$`, isCorrect: false, reason: `$${coefficient}x^{3} + ${shift}$ adds ${shift} to every output, which shifts the graph ${shift} units up instead of down` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Shifting a graph down ${shift} units lowers every point of the graph by ${shift}, so each output of the function decreases by ${shift}. That means $g(x) = f(x) - ${shift}$. Since $f(x) = ${coefficient}x^3$, the function $g$ is defined by $g(x) = ${coefficient}x^3 - ${shift}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};
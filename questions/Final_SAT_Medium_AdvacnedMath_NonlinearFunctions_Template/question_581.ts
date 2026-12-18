import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 581
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Rational function transformation
 * - Number ranges: Translation 3 down, 4 right
 * - Difficulty: Medium - horizontal and vertical shifts
 */

export const generator_581 = {
  metadata: {
    id: "581",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the numbers 19 and 5 in f never changed and an unused constant was
    // drawn; a shift of 5 down gave "+ 0"; options had no $...$; two wrong
    // choices subtracted the vertical shift inside the numerator (not a real
    // slip, and one combined two slips) and no reason named a value. Now c and
    // k vary, the constant term stays positive, the wrong choices are the
    // left shift, the upward shift and the two shifts swapped (h differs from
    // v so they are distinct), each with its values named.
    const c = getRandomInt(10, 25);
    const k = getRandomInt(7, 12);
    const verticalShift = getRandomInt(2, 5);
    let horizontalShift = getRandomInt(2, 6);
    while (horizontalShift === verticalShift) horizontalShift = getRandomInt(2, 6);
    const h = horizontalShift;
    const v = verticalShift;

    const questionText = `The function $f$ is defined by $f(x)=\\frac{a-${c}}{x}+${k}$, where $a$ is a constant. The graph of $y=f(x)$ in the $xy$-plane is translated ${v} units down and ${h} units to the right to produce the graph of $y = g(x)$. Which equation defines function $g$?`;

    const g = (den: string, kk: number) => `$g(x) = \\frac{a-${c}}{${den}} + ${kk}$`;
    const correctFormula = g(`x-${h}`, k - v);

    const optionsData = [
      { text: correctFormula, isCorrect: true, reason: '' },
      { text: g(`x+${h}`, k - v), isCorrect: false, reason: `$x + ${h}$ in the denominator moves the graph ${h} units to the left, not to the right` },
      { text: g(`x-${h}`, k + v), isCorrect: false, reason: `${k + v} is $${k} + ${v}$, which moves the graph ${v} units up instead of down` },
      { text: g(`x-${v}`, k - h), isCorrect: false, reason: `$x - ${v}$ and the constant ${k - h}, which is $${k} - ${h}$, swap the two translations, moving the graph ${v} units to the right and ${h} units down` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Translating a graph ${h} units to the right replaces $x$ with $x-${h}$ in the definition of the function. Translating a graph ${v} units down subtracts ${v} from every output of the function. Starting from $f(x)=\\frac{a-${c}}{x}+${k}$, this gives $g(x)=\\frac{a-${c}}{x-${h}}+${k}-${v}$, which is $g(x)=\\frac{a-${c}}{x-${h}}+${k - v}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctFormula,
      explanation
    };
  }
};

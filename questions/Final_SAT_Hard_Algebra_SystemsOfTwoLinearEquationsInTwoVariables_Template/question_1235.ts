import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1235
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 4, -18, -4, h, constants: 5, 2, answer: 18]
 * - Difficulty factors: [No solution, identifying h for parallel lines]
 * - Distractor patterns: [Sign errors, calculation errors]
 * - Constraints: [h must make y-coefficients proportional with x-coefficients]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: null
 */

export const generator_1235 = {
  metadata: {
    id: "1235",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the wrong choices were -h, 0 and 2h with no real slip behind them,
    // and their reasons only said "the system has one solution". Now each wrong
    // choice comes from a real slip: the sign of the y-term, an inverted slope,
    // or a perpendicular slope. a1 = k*j and b1 = k*a1 keep every value whole.
    const [k, j] = getRandomElement([[2, 2], [2, 3], [3, 1], [3, 2], [4, 1], [2, 4]]);
    const a1 = k * j;           // coefficient of x in both equations
    const b1 = k * a1;          // first equation: a1 x = b1 y + c1
    const h = b1;               // no solution: the y-coefficients match too
    const c1 = getRandomInt(3, 8);
    const c2 = getRandomInt(1, 5);

    const eq1 = `${a1}x = ${b1}y + ${c1}`;
    const eq2 = `-${a1}x + hy = ${c2}`;

    // Slope of the first line is a1/b1 = 1/k; slope of the second is a1/h.
    const invertedH = a1 / k;   // a1/h = k (slope of the first line inverted)
    const perpH = -a1 / k;      // a1/h = -k (negative reciprocal: perpendicular)

    const optionsData = [
      { text: `$${h}$`, isCorrect: true, reason: '' },
      { text: `$${-b1}$`, isCorrect: false, reason: `$${-b1}$ results from not changing the sign of $${b1}y$ when moving it to the left side of the first equation, which gives $${a1}x + ${b1}y = ${c1}$ instead of $${a1}x - ${b1}y = ${c1}$` },
      { text: `$${invertedH}$`, isCorrect: false, reason: `$${invertedH}$ results from inverting the slope of the first line, using $${k}$ instead of $\\frac{1}{${k}}$, which gives $\\frac{${a1}}{h} = ${k}$` },
      { text: `$${perpH}$`, isCorrect: false, reason: `$${perpH}$ gives the second line a slope of $\\frac{${a1}}{${perpH}} = ${-k}$, the negative reciprocal of $\\frac{1}{${k}}$, which makes the lines perpendicular, so they intersect at exactly one point` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `In the given system of equations, $h$ is a constant. If the system has no solution, what is the value of $h$? $$${eq1}$$ $$${eq2}$$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Subtracting $${b1}y$ from both sides of the first equation gives $${a1}x - ${b1}y = ${c1}$. A system of two linear equations has no solution when the lines are parallel and distinct. Solving $${a1}x - ${b1}y = ${c1}$ for $y$ gives a slope of $\\frac{${a1}}{${b1}} = \\frac{1}{${k}}$, and solving $-${a1}x + hy = ${c2}$ for $y$ gives a slope of $\\frac{${a1}}{h}$. Setting the slopes equal gives $\\frac{${a1}}{h} = \\frac{1}{${k}}$, so $h = ${h}$. With $h = ${h}$, adding the two equations eliminates both variables and leaves $0 = ${c1 + c2}$, which is false, so the system has no solution. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

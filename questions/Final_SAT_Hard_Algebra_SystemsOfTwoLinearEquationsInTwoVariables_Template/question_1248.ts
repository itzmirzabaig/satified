import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1248
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 2, 6, answer options with various coefficients]
 * - Difficulty factors: [No solution identification from given equation]
 * - Distractor patterns: [Same line, wrong slope, perpendicular]
 * - Constraints: [Correct option must have slope 1/3, different intercept]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: null
 */

export const generator_1248 = {
  metadata: {
    id: "1248",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Given equation: a*x + b*y = c, with b = a*m so the slope is -a/b = -1/m
    // and dividing through by a yields clean integer coefficients.
    const a = getRandomInt(2, 5);
    const m = getRandomInt(3, 5);       // y/x coefficient ratio after reducing
    const b = a * m;
    const q = getRandomInt(4, 10);      // c/a, chosen integer so c is divisible by a
    const c = a * q;

    // Correct answer: same slope (x + m*y = ...) but a DIFFERENT constant, so the
    // lines are parallel and the system has no solution. Use a negative constant
    // (always distinct from the positive q of the equivalent line).
    // Review fix: the correct constant used to be negative in every draw (the
    // only negative choice, which gave the answer away). It is now any nonzero
    // value from -12 to 12 other than q.
    let kB = getRandomInt(-12, 12);
    while (kB === 0 || kB === q) kB = getRandomInt(-12, 12);
    const optCorrect = `x + ${m}y = ${kB}`;

    // Distractor 1: the equivalent equation (divide given eq by a) -> same line,
    // infinitely many solutions, NOT no solution.
    const optEquiv = `x + ${m}y = ${q}`;

    // Distractor 2: slope m, the negative reciprocal of -1/m (perpendicular line).
    const optSlope1 = `${b}x - ${a}y = 0`;

    // Distractor 3: coefficients of x and y swapped, slope -m (the reciprocal).
    // Review fix: this used a random multiplier k, giving slopes like -m/2 that
    // match no student slip; both slope distractors had the same vague reason.
    const optSlope2 = `${b}x + ${a}y = ${c}`;

    const slopeTex = `-\\frac{1}{${m}}`;
    const gcd = (x: number, y: number): number => (y === 0 ? Math.abs(x) : gcd(y, x % y));
    const frac = (p: number, d: number): string => {
      const g = gcd(p, d);
      const P = Math.abs(p) / g, D = d / g;
      const sign = p < 0 ? '-' : '';
      return D === 1 ? `${sign}${P}` : `${sign}\\frac{${P}}{${D}}`;
    };
    const optionsData = [
      { text: optEquiv, isCorrect: false, reason: `dividing both sides of the given equation by $${a}$ gives exactly $${optEquiv}$, so it is the same line and the system has infinitely many solutions` },
      { text: optCorrect, isCorrect: true, reason: '' },
      { text: optSlope1, isCorrect: false, reason: `its slope is $\\frac{${b}}{${a}} = ${m}$, the negative reciprocal of $${slopeTex}$, so this line is perpendicular to the given line, not parallel, and the system has exactly one solution` },
      { text: optSlope2, isCorrect: false, reason: `it swaps the coefficients of $x$ and $y$, so its slope is $-\\frac{${b}}{${a}} = -${m}$ instead of $${slopeTex}$, and the system has exactly one solution` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `One of the two equations in a linear system is $${a}x + ${b}y = ${c}$. The system has no solution. Which of the following could be the other equation in the system?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: optCorrect,
      // Review fix: "y-intercepts" was plain text, and the reasons did not name
      // the slope or the slip behind each wrong choice.
      explanation: `Choice ${correctLetter} is correct. A system of two linear equations has no solution when the lines are parallel and distinct, which means they have the same slope and different $y$-intercepts. Dividing both sides of the given equation by $${a}$ gives $x + ${m}y = ${q}$, so the given line has slope $${slopeTex}$ and $y$-intercept $${frac(q, m)}$. The equation $${optCorrect}$ has the same left side, so its slope is also $${slopeTex}$, but its constant is $${kB}$ instead of $${q}$, so its $y$-intercept is $${frac(kB, m)}$, which is different. The lines are parallel and distinct, so the system has no solution. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

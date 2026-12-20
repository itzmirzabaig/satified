import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1478
 * 
 * ANALYSIS:
 * - Context: Parallel Lines.
 * - Task: Identify slope of a line parallel to a given equation.
 * - Equation: y = mx + b or Ax + By = C.
 * - Logic: Parallel lines have equal slopes.
 */
export const generator_1478 = {
  metadata: {
    id: "1478",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Easy"
  },

  // Fixed: slopes were often not in simplest form (6/4, 8/2), the slope was always positive,
  // and the explanation described the wrong choices without saying which letter each one was.
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

    // With no common factor, p/q, -p/q, q/p and -q/p are four different values.
    let p = 2;
    let q = 3;
    do {
      p = getRandomInt(2, 9);
      q = getRandomInt(2, 9);
    } while (gcd(p, q) !== 1);

    const neg = getRandomInt(0, 1) === 1;          // sign of the slope
    const sign = neg ? '-' : '';
    const flip = neg ? '' : '-';
    const b = getRandomInt(1, 10) * (getRandomInt(0, 1) === 1 ? 1 : -1);

    const slope = `$${sign}\\frac{${p}}{${q}}$`;
    const opposite = `$${flip}\\frac{${p}}{${q}}$`;
    const reciprocal = `$${sign}\\frac{${q}}{${p}}$`;
    const perpendicular = `$${flip}\\frac{${q}}{${p}}$`;
    const equation = `y = ${sign}\\frac{${p}}{${q}}x ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;

    const optionsData = [
      { text: slope, isCorrect: true, reason: '' },
      { text: perpendicular, isCorrect: false, reason: `${perpendicular} is the negative reciprocal of ${slope}, which is the slope of a line perpendicular to the given line` },
      { text: reciprocal, isCorrect: false, reason: `${reciprocal} is the reciprocal of the slope, with the numerator and denominator switched` },
      { text: opposite, isCorrect: false, reason: `${opposite} has the opposite sign of the slope of the given line` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Which of the following is the slope of a line that is parallel to the line with equation $${equation}$ in the $xy$-plane?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Parallel lines have equal slopes. The equation $${equation}$ is in slope-intercept form, $y = mx + b$, where $m$ is the slope, so the slope of the given line is ${slope}. Any line parallel to it must also have a slope of ${slope}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

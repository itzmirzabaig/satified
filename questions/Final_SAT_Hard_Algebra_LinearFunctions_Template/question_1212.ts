import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1212
 *
 * ANALYSIS:
 * - Domain: Algebra
 * - Skill: Linear Functions
 * - Concept: Modeling with Linear Equations (Rates).
 * - Logic: Total Stain = (Total Area / Coverage per Gallon) * Number of Coats.
 */

export const generator_1212 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Before: the explanation was a bold numbered outline with no reasons for the wrong
    // choices, and one wrong choice multiplied w by a number no slip produces.
    const coats = getRandomInt(2, 4);
    // Coverage is a multiple of the number of coats, so the answer simplifies exactly.
    const effectiveCoverage = getRandomInt(8, 19) * 5; // 40 to 95
    const coverage = effectiveCoverage * coats;
    const product = coverage * coats;
    const tex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const optionsData = [
      { text: `$S = \\frac{w}{${effectiveCoverage}}$`, isCorrect: true, reason: '' },
      { text: `$S = \\frac{w}{${coverage}}$`, isCorrect: false, reason: `$\\frac{w}{${coverage}}$ is the number of gallons needed to stain the fence only once` },
      { text: `$S = \\frac{w}{${tex(product)}}$`, isCorrect: false, reason: `it divides the amount needed to stain the fence once by ${coats} instead of multiplying it by ${coats}` },
      { text: `$S = ${tex(product)}w$`, isCorrect: false, reason: `it comes from $${coats}(${coverage}w)$, which multiplies the area by ${coverage} instead of dividing the area by ${coverage}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `One gallon of stain will cover ${coverage} square feet of a surface. A yard has a total fence area of $w$ square feet. Which equation represents the total amount of stain $S$, in gallons, needed to stain the fence in this yard ${coats === 2 ? 'twice' : `${coats} times`}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since one gallon of stain covers ${coverage} square feet, the number of gallons needed to stain $w$ square feet once is $\\frac{w}{${coverage}}$. Staining the fence ${coats === 2 ? 'twice' : `${coats} times`} requires ${coats} times this amount, so $S = ${coats}\\left(\\frac{w}{${coverage}}\\right) = \\frac{${coats}w}{${coverage}}$. Dividing the numerator and the denominator by ${coats} gives $S = \\frac{w}{${effectiveCoverage}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

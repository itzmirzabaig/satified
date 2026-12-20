import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 679
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: -17/3 (specific fraction), constant: 5 (single digit)]
 * - Difficulty factors: [Finding negative reciprocal of a fraction slope]
 * - Distractor patterns: [Not applicable - fill in blank, but could include sign errors, reciprocal without negative, etc.]
 * - Constraints: [Perpendicular slopes are negative reciprocals]
 * - Question type: [Fill-in-the-blank]
 * - Figure generation: [None - conceptual question]
 */

export const generator_679 = {
  metadata: {
    id: "679",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values - use medium difficulty numbers similar to original
    // Original: -17/3, so use medium-sized numerators (10-30) and denominators (2-8)
    // Fix: before, the slope of line k was never reduced, so stems showed things
    // like -22/4 or 20/2 (which is just 10). Now numerator and denominator share
    // no common factor, so the slope of k is always a reduced, non-integer fraction.
    const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
    let numerator = getRandomInt(10, 30);
    let denominator = getRandomInt(2, 8);
    while (gcd(numerator, denominator) !== 1) {
      numerator = getRandomInt(10, 30);
      denominator = getRandomInt(2, 8);
    }
    const yIntercept = getRandomInt(1, 9);

    // Make slope negative half the time for variety
    const slopeSign = getRandomElement([-1, 1]);

    // STEP 2: Calculate perpendicular slope (negative reciprocal)
    // If original slope is -a/b, perpendicular is b/a
    // If original slope is a/b, perpendicular is -b/a
    // Since gcd(numerator, denominator) = 1 and numerator > denominator, this is
    // already reduced and never a whole number.
    const perpSign = -slopeSign;

    // Fill-in answer: a/b fraction (students type it).
    const correctAnswer = `${perpSign === -1 ? '-' : ''}${denominator}/${numerator}`;
    // LaTeX-rendered forms for use inside the explanation's $...$ math only.
    // Fix: before, a negative answer rendered as \frac{-1}{10}; now the sign sits
    // in front of the fraction, the same way the slope of line k is written.
    const slopeKTex = `${slopeSign === -1 ? '-' : ''}\\frac{${numerator}}{${denominator}}`;
    const reciprocalTex = `${slopeSign === -1 ? '-' : ''}\\frac{${denominator}}{${numerator}}`;
    const answerTex = `${perpSign === -1 ? '-' : ''}\\frac{${denominator}}{${numerator}}`;

    return {
      questionText: `Line $k$ is defined by $y=${slopeKTex} x+${yIntercept}$. Line $j$ is perpendicular to line $k$ in the $xy$-plane. What is the slope of line $j$? Enter your answer as a fraction or decimal.`,
      figureCode: null,
      options: [],
      correctAnswer: correctAnswer,
      // Fix: before, the explanation did not start with "The correct answer is ..."
      // (required for fill-in questions) and skipped the reciprocal step and the check.
      explanation: `The correct answer is $${answerTex}$. An equation in the form $y=mx+b$ has slope $m$, so the slope of line $k$ is $${slopeKTex}$. Two lines are perpendicular when the product of their slopes is $-1$, so the slope of line $j$ is the negative reciprocal of $${slopeKTex}$. The reciprocal of $${slopeKTex}$ is $${reciprocalTex}$, and changing its sign gives $${answerTex}$. As a check, $\\left(${slopeKTex}\\right)\\left(${answerTex}\\right)=-1$.`
    };
  }
};

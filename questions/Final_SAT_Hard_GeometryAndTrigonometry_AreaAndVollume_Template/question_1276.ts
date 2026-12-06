import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1276
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: (1/3)π, height: 9]
 * - Difficulty factors: [Solving cone volume for radius, algebraic manipulation]
 * - Distractor patterns: [A: 1/3 (correct), B: 1/√3 (wrong algebra), C: √3 (confused), D: r^2 not r]
 * - Constraints: [Clean fractional answer]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1276 = {
  metadata: {
    id: "1276",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Cone volume V = (1/3)π r^2 h. We pick the answer r = 1/d first so the
    // radius is always a clean unit fraction, then derive the volume that the
    // question states. With r^2 = 1/d^2, the coefficient of π in the volume is
    //   V = (1/3) * (1/d^2) * h = h / (3 d^2).
    const height = getRandomInt(4, 16);
    // d = 3 is skipped: there the "divided by 3" slip 1/(3d) equals 1/d^2.
    const rDenominator = [2, 4, 5, 6][getRandomInt(0, 3)]; // d: radius is 1/d
    const dSquared = rDenominator * rDenominator;

    // Volume coefficient of π as an exact fraction, then simplify.
    const volumeNumerator = height;
    const volumeDenominator = 3 * dSquared;
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));
    const commonDivisor = gcd(volumeNumerator, volumeDenominator);
    const simplifiedNum = volumeNumerator / commonDivisor;
    const simplifiedDen = volumeDenominator / commonDivisor;

    // Display string for the volume coefficient (drops a leading "1").
    const volumeString =
      simplifiedDen === 1
        ? (simplifiedNum === 1 ? "" : simplifiedNum.toString())
        : `\\frac{${simplifiedNum}}{${simplifiedDen}}`;

    // Before: the wrong choices were 1/sqrt(d) and sqrt(d), which only match a
    // real slip when d = 3 (and showed 1/sqrt(4) unsimplified), and the reasons
    // never named their values. Now each wrong choice is a real slip, distinct
    // by value for every d in {2, 4, 5, 6}:
    //   correct = 1/d          (r^2 = 3V/h = 1/d^2)
    //   B = sqrt(3)/(3d)       -> forgot the 1/3: r^2 = V/h = 1/(3d^2)
    //   C = 1/(3d)             -> divided by 3 instead of multiplying: r^2 = V/(3h) = 1/(9d^2)
    //   D = 1/d^2              -> stopped at r^2 without taking the square root
    const correctText = `\\frac{1}{${rDenominator}}`;
    const distractorB = `\\frac{\\sqrt{3}}{${3 * rDenominator}}`;
    const distractorC = `\\frac{1}{${3 * rDenominator}}`;
    const distractorD = `\\frac{1}{${dSquared}}`;

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: distractorB, isCorrect: false, reason: `$${distractorB}$ is the result of leaving out the $\\frac{1}{3}$ in the volume formula, which gives $r^2 = \\frac{1}{${3 * dSquared}}$` },
      { text: distractorC, isCorrect: false, reason: `$${distractorC}$ is the result of dividing by 3 instead of multiplying by 3 when clearing the $\\frac{1}{3}$, which gives $r^2 = \\frac{1}{${9 * dSquared}}$` },
      { text: distractorD, isCorrect: false, reason: `$${distractorD}$ is the value of $r^2$, not $r$; the square root was never taken` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A right circular cone has a volume of $${volumeString}\\pi$ cubic feet and a height of $${height}$ feet. What is the radius, in feet, of the base of the cone?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The volume of a cone is $V = \\frac{1}{3}\\pi r^2 h$. Dividing the given volume by $\\pi$ and substituting $h = ${height}$ gives $${volumeString || "1"} = \\frac{1}{3}(${height})r^2$. Multiplying both sides by $\\frac{3}{${height}}$ gives $r^2 = \\frac{1}{${dSquared}}$, so $r = \\frac{1}{${rDenominator}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

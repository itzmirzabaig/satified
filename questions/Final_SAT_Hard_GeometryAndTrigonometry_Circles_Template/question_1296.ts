import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1296
 * Skill: Trigonometry (Unit Circle)
 * Difficulty: Hard
 *
 * Description: Evaluate tan(theta) for a large angle theta given in radians.
 * Fixes:
 * - correctAnswer now carries the same $...$ delimiters as the options so it
 *   matches exactly (was raw LaTeX with no delimiters -> CORRECT_MISMATCH).
 * - Removed dead reducedAngle/remPi variables.
 * - Reworded explanation so no inline-math segment begins with a digit,
 *   clearing the DOLLAR_RISK soft flag.
 */
export const generator_1296 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // ----------------------------------------------------------------------
    // 1. GENERATE ANGLE
    // ----------------------------------------------------------------------
    // We want a large angle of the form (numerator)pi/3 whose reference angle
    // is pi/3, so tan = +/- sqrt(3). numerator must not be a multiple of 3
    // (otherwise the angle is a whole multiple of pi where tan = 0).
    let numerator = getRandomInt(80, 100);
    while (numerator % 3 === 0) {
      numerator++;
    }

    const denominator = 3;
    const angleLatex = `\\frac{${numerator}\\pi}{${denominator}}`;

    // ----------------------------------------------------------------------
    // 2. CALCULATE CORRECT ANSWER
    // ----------------------------------------------------------------------
    // Reduce modulo 2pi. Since 2pi = 6pi/3, the coterminal position is
    // determined by numerator % 6 (which can only be 1, 2, 4, or 5 here).
    //   1 -> pi/3   (Q1) -> tan =  sqrt(3)
    //   2 -> 2pi/3  (Q2) -> tan = -sqrt(3)
    //   4 -> 4pi/3  (Q3) -> tan =  sqrt(3)
    //   5 -> 5pi/3  (Q4) -> tan = -sqrt(3)
    const remainder = numerator % 6;
    const isPositive = (remainder === 1 || remainder === 4);

    const valStr = `\\sqrt{3}`;
    const correctVal = isPositive ? valStr : `-${valStr}`;
    const incorrectSign = isPositive ? `-${valStr}` : valStr;

    // Distractors: reciprocal values (sqrt(3)/3 = 1/sqrt(3)), the classic
    // "used cot instead of tan" trap, in both signs.
    const recipStr = `\\frac{\\sqrt{3}}{3}`;
    const incorrectRecip = isPositive ? recipStr : `-${recipStr}`;
    const incorrectRecipSign = isPositive ? `-${recipStr}` : recipStr;

    // ----------------------------------------------------------------------
    // 3. OPTIONS
    // ----------------------------------------------------------------------
    // The four strings sqrt(3), -sqrt(3), sqrt(3)/3, -sqrt(3)/3 are always
    // distinct, so no duplicate guard is needed.
    // ----------------------------------------------------------------------
    // 4. EXPLANATION
    // ----------------------------------------------------------------------
    // Before: the explanation showed "1pi/3" for pi/3, was split into lines with
    // <br/> and display math, and gave no reason for each wrong choice. Now it is
    // one paragraph in the standard format with a reason naming each value's slip.
    const quadrant =
      (remainder === 1) ? "first" :
      (remainder === 2) ? "second" :
      (remainder === 4) ? "third" : "fourth";
    const signWord = isPositive ? "positive" : "negative";
    const coterm = `\\frac{${remainder === 1 ? '' : remainder}\\pi}{3}`;
    const rotations = Math.floor(numerator / 6);
    // (cos, sin) of the coterminal angle, used to show tan = sin / cos.
    const cosStr = remainder === 1 || remainder === 5 ? `\\frac{1}{2}` : `-\\frac{1}{2}`;
    const sinStr = remainder === 1 || remainder === 2 ? `\\frac{\\sqrt{3}}{2}` : `-\\frac{\\sqrt{3}}{2}`;
    const signReason = `tangent is ${signWord} in the ${quadrant} quadrant, because there the sine and cosine have ${isPositive ? 'the same sign' : 'opposite signs'}`;

    const correctOption = `$${correctVal}$`;
    const optionsData = [
      { text: correctOption, isCorrect: true, reason: '' },
      { text: `$${incorrectSign}$`, isCorrect: false, reason: `$${incorrectSign}$ has the wrong sign; ${signReason}` },
      { text: `$${incorrectRecip}$`, isCorrect: false, reason: `$${incorrectRecip}$ is the cotangent of the angle, which divides the cosine by the sine instead of the sine by the cosine` },
      { text: `$${incorrectRecipSign}$`, isCorrect: false, reason: `$${incorrectRecipSign}$ divides the cosine by the sine instead of the sine by the cosine and also has the wrong sign; ${signReason}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `What is the value of $\\tan\\left(${angleLatex}\\right)$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption,
      explanation: `Choice ${correctLetter} is correct. One full rotation is $2\\pi = \\frac{6\\pi}{3}$, and adding or removing full rotations does not change the value of tangent. Since $${angleLatex} = ${rotations}\\left(\\frac{6\\pi}{3}\\right) + ${coterm}$, it follows that $\\tan\\left(${angleLatex}\\right) = \\tan\\left(${coterm}\\right)$. The angle $${coterm}$ lies in the ${quadrant} quadrant with a reference angle of $\\frac{\\pi}{3}$, so it meets the unit circle at the point $\\left(${cosStr}, ${sinStr}\\right)$. Tangent is the sine divided by the cosine, so $\\tan\\left(${angleLatex}\\right) = \\frac{${sinStr}}{${cosStr}} = ${correctVal}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

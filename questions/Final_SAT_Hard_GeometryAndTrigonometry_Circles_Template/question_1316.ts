import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1316
 * Skill: Circles (Arc Length and Circumference)
 * Difficulty: Hard
 *
 * Description: Calculate circumference given the arc measure (degrees) and arc length.
 * Fixes:
 * - Fixed degree symbol rendering (used `^\\circ` instead of `\\\\circ`).
 * - Fixed fraction rendering (used `\\frac` instead of `\\\\frac`).
 * - Ensured option uniqueness.
 * - Before: the wrong choices were the arc length itself, twice the arc length and the
 *   arc measure (not real slips), a collision fallback nudged values by a random amount,
 *   no wrong choice had a reason, and the explanation used <br/> and display math.
 *   Now the wrong choices are real slips (180 instead of 360 for a full circle, the rest
 *   of the circle instead of the whole circle, arc length times arc measure), they are
 *   distinct by construction, each has a reason, and the explanation is plain sentences.
 */
export const generator_1316 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // ----------------------------------------------------------------------
    // 1. GENERATE VALUES
    // ----------------------------------------------------------------------
    // Arc measure divides 360, so ratio = 360 / arcAngle is an integer (12, 10, 9, 8, 6, 5, 4).
    // Redraw until arcLength * ratio is even, so the "used 180 instead of 360" slip
    // (arcLength * ratio / 2) is a whole number too.
    let arcAngle = 0;
    let arcLength = 0;
    do {
      arcAngle = getRandomElement([30, 36, 40, 45, 60, 72, 90]);
      arcLength = getRandomInt(2, 9);
    } while ((arcLength * (360 / arcAngle)) % 2 !== 0);

    // ----------------------------------------------------------------------
    // 2. CALCULATE CIRCUMFERENCE
    // ----------------------------------------------------------------------
    // arcLength / C = arcAngle / 360, so C = arcLength * (360 / arcAngle)
    const ratio = 360 / arcAngle;
    const circumference = arcLength * ratio;

    // ----------------------------------------------------------------------
    // 3. DISTRACTORS (real slips, distinct from each other and from the answer:
    //    C/2 = C - L only if ratio = 2; L*angle = C only if angle^2 = 360;
    //    L*angle = C/2 only if angle^2 = 180; L*angle = C - L only if angle = ratio - 1)
    // ----------------------------------------------------------------------
    const dHalf = circumference / 2;              // used 180 degrees for a full circle
    const dRest = circumference - arcLength;      // length of the rest of the circle
    const dProduct = arcLength * arcAngle;        // multiplied arc length by arc measure

    const optionsData = [
      { text: circumference.toString(), isCorrect: true, reason: '' },
      { text: dHalf.toString(), isCorrect: false, reason: `${dHalf} comes from using $180^\\circ$ instead of $360^\\circ$ for a full circle: $${arcLength} \\cdot \\frac{180}{${arcAngle}} = ${dHalf}$` },
      { text: dRest.toString(), isCorrect: false, reason: `${dRest} is the length of the rest of the circle, $${circumference} - ${arcLength} = ${dRest}$, not the circumference of the whole circle` },
      { text: dProduct.toString(), isCorrect: false, reason: `${dProduct} is the product of the arc length and the arc measure, $${arcLength} \\cdot ${arcAngle} = ${dProduct}$, which is not the circumference` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // ----------------------------------------------------------------------
    // 4. RETURN DATA
    // ----------------------------------------------------------------------
    return {
      questionText: `A circle has center $O$, and points $A$ and $B$ lie on the circle. The measure of arc $AB$ is $${arcAngle}^\\circ$ and the length of arc $AB$ is $${arcLength}$ inches. What is the circumference, in inches, of the circle?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: circumference.toString(),
      explanation: `Choice ${correctOption.letter} is correct. The length of an arc is the same fraction of the circumference $C$ as the measure of the arc is of $360^\\circ$. So $\\frac{${arcLength}}{C} = \\frac{${arcAngle}}{360}$. Since $360 \\div ${arcAngle} = ${ratio}$, the fraction $\\frac{${arcAngle}}{360}$ equals $\\frac{1}{${ratio}}$, so $\\frac{${arcLength}}{C} = \\frac{1}{${ratio}}$. Multiplying both sides by $${ratio}C$ gives $C = ${arcLength} \\cdot ${ratio} = ${circumference}$. The circumference of the circle is $${circumference}$ inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

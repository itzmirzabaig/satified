import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1457
 *
 * ANALYSIS:
 * - Context: Similarity of two triangles (LMN and RST).
 * - Given: One pair of congruent angles (L and R) and lengths of adjacent sides (LN and RT).
 * - Goal: Identify sufficient info for similarity.
 * - Logic:
 *   - AA Similarity: Need one more pair of angles.
 *   - SAS Similarity: Need the other adjacent side (LM and RS) to be in the same ratio.
 *
 * FIXED (literal "^circ" + bunched italic text like "andthemeasure" in options):
 * - The wrongAngle option was missing its OPENING $ before both angle
 *   interpolations (`is ${angleN}^\\circ$` instead of `is $${angleN}^\\circ$`),
 *   unlike the correct option which had them. The stray closing $ then paired
 *   with the $ before "$T$", trapping " and the measure of angle " inside a
 *   math segment — rendered italic with its spaces collapsed — and left the
 *   ^\circ fragments outside math mode, displayed as literal text. Both
 *   opening $s added; the option now matches the structure of the correct
 *   option. No question logic changed.
 *
 * FIXED (review of site question 868):
 * - Two wrong choices could actually be correct. The angle choice (M = x,
 *   T = x + 10) makes the triangles similar whenever 2x = 170 - L (for example
 *   L = 60, x = 55); now redrawn. The SSA choice used MN from 6 to 9 with LN
 *   from 8 to 12, so MN could be at least LN (SSA then fixes the triangle and
 *   proves similarity) or below LN sin L (no triangle at all); MN is now drawn
 *   strictly between LN sin L and LN, the true ambiguous case.
 * - The side ratio choice used RS = LM*k + random offset; it is now the real
 *   slip of adding the same difference (RS = LM + (RT - LN)).
 * - Reasons were generic and did not name values; "Angle-Angle" hyphenated;
 *   explanation now uses the standard Choice X format with each step.
 */

export const generator_1457 = {
  metadata: {
    id: "1457",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    let angleL = 0, LN = 0, scaleFactor = 0, angleN = 0, LM = 0, MN = 0;
    for (let guard = 0; guard < 500; guard++) {
      angleL = getRandomInt(50, 70);
      LN = getRandomInt(8, 14);
      scaleFactor = getRandomInt(2, 4);
      angleN = getRandomInt(40, 60);
      LM = getRandomInt(5, 7);
      // SSA ambiguous case: LN sin L < MN < LN gives two different triangles
      const lo = Math.floor(LN * Math.sin(angleL * Math.PI / 180)) + 1;
      if (lo > LN - 1) continue;
      MN = getRandomInt(lo, LN - 1);
      // M = angleN and T = angleN + 10 would make the triangles similar when 2*angleN = 170 - L
      if (2 * angleN === 170 - angleL) continue;
      break;
    }
    const angleT = angleN;
    const RT = LN * scaleFactor;
    const diff = RT - LN;
    const wrongRS = LM + diff; // slip: same difference instead of same ratio
    const ST = MN * scaleFactor;

    const wrongM = angleN;
    const wrongT = angleN + 10;
    const restN = 180 - angleL - wrongM;
    const restS = 180 - angleL - wrongT;

    const optionsRaw = [
      {
        id: 'correctAA',
        text: `The measure of angle $N$ is $${angleN}^\\circ$ and the measure of angle $T$ is $${angleT}^\\circ$`,
        isCorrect: true,
        reason: ''
      },
      {
        id: 'wrongSAS',
        text: `The length of side $LM$ is ${LM} and the length of side $RS$ is ${wrongRS}`,
        isCorrect: false,
        reason: `$RS = ${wrongRS}$ is ${diff} more than $LM = ${LM}$, the same difference as between $RT$ and $LN$, but similar triangles need the same ratio: $\\frac{${wrongRS}}{${LM}}$ is not equal to $\\frac{${RT}}{${LN}} = ${scaleFactor}$, so the sides that include the equal angles are not proportional`
      },
      {
        id: 'SSA',
        text: `The length of side $MN$ is ${MN} and the length of side $ST$ is ${ST}`,
        isCorrect: false,
        reason: `although $\\frac{${ST}}{${MN}} = ${scaleFactor}$, sides $MN$ and $ST$ are opposite the equal angles rather than beside them; since $MN = ${MN}$ is shorter than $LN = ${LN}$, two differently shaped triangles fit these measurements (side, side, angle), so the triangles are not guaranteed to be similar`
      },
      {
        id: 'wrongAngle',
        text: `The measure of angle $M$ is $${wrongM}^\\circ$ and the measure of angle $T$ is $${wrongT}^\\circ$`,
        isCorrect: false,
        reason: `with angle $M = ${wrongM}^\\circ$, triangle $LMN$ has angles $${angleL}^\\circ$, $${wrongM}^\\circ$, and $${restN}^\\circ$, while with angle $T = ${wrongT}^\\circ$, triangle $RST$ has angles $${angleL}^\\circ$, $${restS}^\\circ$, and $${wrongT}^\\circ$; the two triangles do not have the same three angle measures, so they are not similar`
      }
    ];

    const shuffledOptions = shuffle(optionsRaw).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In triangles $LMN$ and $RST$, angle $L$ and angle $R$ each have measure $${angleL}^\\circ$, $LN = ${LN}$, and $RT = ${RT}$. Which additional piece of information is sufficient to prove that triangle $LMN$ is similar to triangle $RST$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Two triangles are similar when two angles of one triangle are congruent to two angles of the other (AA similarity). We are given that angle $L$ and angle $R$ each measure $${angleL}^\\circ$. If angle $N$ and angle $T$ each measure $${angleN}^\\circ$, then a second pair of corresponding angles is congruent, and the third angles $M$ and $S$ each measure $180^\\circ - ${angleL}^\\circ - ${angleN}^\\circ = ${180 - angleL - angleN}^\\circ$. So triangle $LMN$ is similar to triangle $RST$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

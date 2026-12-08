import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1340
 * 
 * FIXES:
 * - Fixed LaTeX syntax `^\\\\circ` to `^{\\circ}` to resolve "missing open brace" errors.
 * - Fixed `options` return type to be `string[]` (previously returned objects).
 * - Refined distractor logic to ensure mathematical precision regarding SSA vs SAS vs AA similarity.
 * - FIXED (literal "^{\circ}" visible in options): the option renderer is not
 *   a reliable KaTeX pass (it injects option text as HTML — the same pipeline
 *   that broke in Questions 85, 411, and 1174). Degree symbols in option text
 *   are now the plain ° character (no LaTeX, no delimiters), which cannot
 *   break in any pipeline. The stem and explanation keep their LaTeX — they
 *   render through the working text path.
 * - FIXED (TS2304 "Cannot find name 'o'"): a previous edit renamed the arrow
 *   parameter to `opt` but left the body referencing `o`. Restored the
 *   original `find(o => o.isCorrect)`.
 */

export const generator_1340 = {
  metadata: {
    id: "1340",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate base angle and side lengths.
    // Before: MN was drawn from 10 to 15 with no link to LN, so MN was often at
    // least LN. When the side opposite angle L is at least the side next to it,
    // angle L, LN and MN fix triangle LMN, so the "SSA" choice with ST = k * MN was
    // then ALSO sufficient (two correct answers). Now MN is drawn strictly between
    // LN * sin(L) and LN, the ambiguous case where two different triangles fit,
    // so that choice is truly not enough.
    let angleL = 0, LN = 0, MN = 0;
    for (;;) {
      angleL = getRandomInt(45, 75);
      LN = getRandomInt(8, 15);
      const lo = LN * Math.sin((angleL * Math.PI) / 180) + 0.5;
      const choices: number[] = [];
      for (let m = Math.ceil(lo); m < LN; m++) choices.push(m);
      if (choices.length > 0) { MN = choices[getRandomInt(0, choices.length - 1)]; break; }
    }
    const scaleFactor = getRandomInt(2, 4);
    const RT = LN * scaleFactor;
    
    // Define other angles for correct answer logic
    const angleM = getRandomInt(40, 60);
    const angleS = angleM; // For AA similarity
    
    // Distractor values
    // Redraw if angle S would equal angle N (180 - L - M): then triangle RST would
    // have the same three angles as LMN in another order, which is confusing.
    let wrongAngle = angleM + getRandomInt(10, 20);
    while (wrongAngle === 180 - angleL - angleM) wrongAngle = angleM + getRandomInt(10, 20);
    
    // Distractor sides (MN is chosen in STEP 1)
    const ST_NonProp = MN * scaleFactor + getRandomInt(2, 5); // Non-proportional
    
    // Distractor sides (SSA case - Side Opposite Angle)
    // Even if proportional, SSA is not sufficient for similarity without specific conditions
    const ST_Prop = MN * scaleFactor;

    // Before: the explanation was broken over many lines, used hyphenated phrasing
    // ("Angle-Angle", "non-included"), said "We are already given", and the wrong
    // choice reasons named no values. Now one paragraph with each reason naming
    // its values. (ST_NonProp / MN = scaleFactor + extra / MN is never equal to
    // scaleFactor, and wrongAngle is 10 to 20 more than angleM, so choices differ.)
    const optionsRaw = [
      {
        id: "A",
        text: `The length of side $MN$ is ${MN} and the length of side $ST$ is ${ST_NonProp}`,
        isCorrect: false,
        reason: `the ratio $\\frac{ST}{MN} = \\frac{${ST_NonProp}}{${MN}}$ is not equal to $\\frac{RT}{LN} = \\frac{${RT}}{${LN}} = ${scaleFactor}$, so these sides are not proportional and triangle $LMN$ cannot be similar to triangle $RST$`
      },
      {
        id: "B",
        text: `The length of side $MN$ is ${MN} and the length of side $ST$ is ${ST_Prop}`,
        isCorrect: false,
        reason: `although $\\frac{ST}{MN} = \\frac{${ST_Prop}}{${MN}} = ${scaleFactor}$ matches $\\frac{RT}{LN} = ${scaleFactor}$, sides $MN$ and $ST$ are opposite the congruent angles $L$ and $R$, not between the given sides. Since $MN = ${MN}$ is shorter than $LN = ${LN}$, two differently shaped triangles have an angle of $${angleL}^{\\circ}$ between a side of ${LN} and another side, with ${MN} as the side opposite that angle, so this information is not enough to prove similarity`
      },
      {
        id: "C",
        text: `The measure of angle $M$ is ${angleM}° and the measure of angle $S$ is ${wrongAngle}°`,
        isCorrect: false,
        reason: `angle $M$ measures $${angleM}^{\\circ}$ and angle $S$ measures $${wrongAngle}^{\\circ}$, so these angles are not congruent and do not give a second pair of congruent angles`
      },
      {
        id: "D",
        text: `The measure of angle $M$ is ${angleM}° and the measure of angle $S$ is ${angleS}°`,
        isCorrect: true,
        reason: ''
      }
    ];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsRaw).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;

    return {
      questionText: `In triangles $LMN$ and $RST$, angles $L$ and $R$ each have measure $${angleL}^{\\circ}$, $LN = ${LN}$, and $RT = ${RT}$. Which additional piece of information is sufficient to prove that triangle $LMN$ is similar to triangle $RST$?`,
      figureCode: null,
      // Fixed: Return simple strings, not objects
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Two triangles are similar when two pairs of corresponding angles are congruent (angle angle similarity). Angles $L$ and $R$ each measure $${angleL}^{\\circ}$, so $\\angle L \\cong \\angle R$. If angles $M$ and $S$ each measure $${angleM}^{\\circ}$, then $\\angle M \\cong \\angle S$ as well, so triangle $LMN$ is similar to triangle $RST$. ${shuffledOptions.filter(o => !o.isCorrect).map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 981
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 473 cm³ = 16 oz, gallon = 128 oz]
 * - Difficulty factors: [Unit conversion, division application problem]
 * - Distractor patterns: [A: glass volume, C/D: division / approximation errors]
 * - Constraints: [Must use given conversions]
 * - Question type: [Text with figure → Multiple Choice Text]
 * - Figure generation: [Glass shape]
 *
 * FIXED (full internal rebuild):
 * - Answer is now genuinely randomized via answer-first construction:
 *   pick fillCount (the answer) and glassOz, then gallonOz = glassOz*fillCount,
 *   so gallonOz / glassOz == fillCount EXACTLY for every draw.
 * - Removed the bogus "V = 7*pi*k^3/48" formula and the unrelated k-labelled
 *   trapezoid (they had nothing to do with the unit conversion and produced a
 *   DOLLAR_RISK from mixing $number$ with $\\frac...$). No inline $letter$
 *   remains, so DOLLAR_RISK cannot fire.
 * - The cm³ value is now HONEST: it is glassOz converted with the real factor
 *   (1 fl oz ≈ 29.5735 cm³), rounded, and presented as "approximately".
 * - Distractors are constructed to be distinct integers and are guaranteed not
 *   to collide with the correct answer or each other (structural + bounded
 *   retry). Previously distractorA (= glassOz) could equal the correct answer
 *   (8), producing DUP_OPTIONS / LETTER_MISMATCH.
 * - Removed the personal name "Jenny"; uses a generic role ("a chef") + "they".
 * - Figure rebuilt as a plain SVG glass whose printed capacity MATCHES glassOz.
 */

export const generator_981 = {
  metadata: {
    id: "981",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // FIXED AGAIN (review of site question 1452):
    // - The gallon was glassOz * fillCount fluid ounces, so the stem stated false facts
    //   such as "1 gallon is 72 fluid ounces" (a gallon is 128 fluid ounces). The
    //   gallon is now always 128 fluid ounces.
    // - So that the answer still varies, the glass holds a size that does not divide
    //   128, and the question ("completely fill") asks for the whole number part of
    //   128 / glassOz. 11 fluid ounces is left out because 128 / 11 rounds down to 11,
    //   the glass size itself.
    // - The distractors were "fillCount + 1 / - 1 / + 2" with the reason "an error in
    //   the division" and two fixed wrong glass sizes; now they are real slips: rounding
    //   128 / glassOz up, the glass size itself, and the cubic centimeters per fluid
    //   ounce from the glass's two measurements. Each reason names its value.
    // - "The glass shown above" is now "The glass shown".
    const gallonOz = 128;
    const glassOz = [6, 7, 9, 10, 12, 13, 14, 15][getRandomInt(0, 7)];
    const fillCount = Math.floor(gallonOz / glassOz); // THE ANSWER
    const roundedUp = fillCount + 1;                   // 128 / glassOz is never whole here
    const quotient = (gallonOz / glassOz).toFixed(2);  // shown with \approx

    // Honest cm³ label: convert the glass capacity with the real factor.
    const glassCm3 = Math.round(glassOz * 29.5735);
    const cm3PerOz = Math.round(glassCm3 / glassOz);   // 30 for every glass size

    // STEP 2: Distractors, all real slips. Values are distinct by construction:
    // fillCount and roundedUp are consecutive, glassOz is neither (11 is excluded),
    // and cm3PerOz = 30 is larger than every other value (at most 22).
    const distractors = [
      { value: roundedUp, reason: `${roundedUp} is $${gallonOz} \\div ${glassOz} \\approx ${quotient}$ rounded up, but after ${fillCount} full glasses only $${gallonOz - fillCount * glassOz}$ fluid ounces remain, which is not enough to fill the glass completely again` },
      { value: glassOz, reason: `${glassOz} is the capacity of the glass in fluid ounces, not the number of times it can be filled` },
      { value: cm3PerOz, reason: `${cm3PerOz} is about $${glassCm3} \\div ${glassOz}$, the number of cubic centimeters in 1 fluid ounce, which uses only the two measurements of the glass and ignores the water in the pitcher` }
    ];

    // STEP 3: Build the glass figure (plain SVG). The printed capacity matches
    // glassOz; the drawing is a simple tapered glass, house style.
    const figureCode = `
      <div style="width:100%;max-width:300px;margin:0 auto;">
        <svg viewBox="0 0 220 260" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg">
          <!-- glass body (tapered) -->
          <polygon points="60,40 160,40 140,220 80,220" fill="#3b82f6" fill-opacity="0.12" stroke="#3b82f6" stroke-width="3" stroke-linejoin="round"/>
          <!-- liquid fill line -->
          <line x1="66" y1="70" x2="154" y2="70" stroke="#3b82f6" stroke-width="2" stroke-dasharray="5 4" opacity="0.7"/>
          <!-- base -->
          <line x1="80" y1="230" x2="140" y2="230" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
          <!-- capacity label -->
          <text x="110" y="140" text-anchor="middle" font-size="18" font-weight="bold" fill="currentColor">${glassOz} fl oz</text>
        </svg>
      </div>`;

    // STEP 4: Options — letters assigned only AFTER shuffling.
    const optionsData = [
      { text: fillCount.toString(), isCorrect: true, reason: '' },
      ...distractors.map(d => ({ text: d.value.toString(), isCorrect: false, reason: d.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `The glass shown can hold a maximum volume of about $${glassCm3}$ cubic centimeters, which is approximately $${glassOz}$ fluid ounces. A chef has a pitcher that contains $1$ gallon of water, where $1$ gallon is $${gallonOz}$ fluid ounces. How many times could they completely fill the glass using the water in the pitcher?`,
      figureCode: figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: fillCount.toString(),
      explanation: `Choice ${correctLetter} is correct. To find how many times the glass can be filled, divide the total volume of water in the pitcher by the capacity of the glass: $${gallonOz} \\div ${glassOz} \\approx ${quotient}$. Only whole fills count, so the glass can be completely filled ${fillCount} times: ${fillCount} glasses use $${fillCount} \\times ${glassOz} = ${fillCount * glassOz}$ fluid ounces, and the remaining $${gallonOz - fillCount * glassOz}$ fluid ounces are less than one full glass. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

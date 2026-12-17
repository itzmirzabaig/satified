import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1439
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [density: 353 kg/m³, mass: 345 kg, answer: ~0.99 (decimal < 1)]
 * - Difficulty factors: [Inverse density formula, cube root calculation, working backwards]
 * - Distractor patterns: [0.98: calculation error, 1.01/1.02: overestimates]
 * - Constraints: [Mass < Density ensures volume < 1, so edge < 1]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 *
 * REVIEW FIX: before, the wrong choices were the answer minus 0.01, plus 0.02
 * and plus 0.03 with generic reasons ("overestimating the cube root"), and the
 * edge was taken as the cube root of the ROUNDED volume. Now the wrong choices
 * are the real slips behind the original SAT choices (0.98, 1.01, 1.02 for
 * 345 and 353):
 *   - stopping at the volume, mass / density, without the cube root
 *   - inverting the ratio (density / mass) and taking the cube root
 *   - inverting the ratio and stopping there
 * A redraw loop keeps all four rounded values distinct, and the edge is the
 * cube root of the exact fraction mass / density.
 */

export const generator_1439 = {
  metadata: {
    id: "1439",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const r2 = (v: number) => v.toFixed(2);
    let density = 353, mass = 345;
    for (let guard = 0; guard < 200; guard++) {
      // Density: 300-400 range (as in 353); mass slightly less so the edge is under 1.
      const d = getRandomInt(300, 400);
      const m = getRandomInt(Math.floor(d * 0.9), d - 1);
      const vals = [Math.cbrt(m / d), m / d, Math.cbrt(d / m), d / m].map(r2);
      if (new Set(vals).size === 4) { density = d; mass = m; break; }
    }

    const volume = mass / density;
    const correctText = r2(Math.cbrt(volume));
    const volumeText = r2(volume);
    const invCbrtText = r2(Math.cbrt(density / mass));
    const invText = r2(density / mass);

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: volumeText, isCorrect: false, reason: `${volumeText} is about the volume, $\\frac{${mass}}{${density}}$ cubic meters; the edge length is the cube root of the volume` },
      { text: invCbrtText, isCorrect: false, reason: `${invCbrtText} comes from dividing the density by the mass, $\\sqrt[3]{\\frac{${density}}{${mass}}}$, instead of dividing the mass by the density` },
      { text: invText, isCorrect: false, reason: `${invText} comes from dividing the density by the mass, $\\frac{${density}}{${mass}}$, and not taking the cube root` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Density is mass divided by volume, so the volume is the mass divided by the density: $\\frac{${mass}}{${density}}$ cubic meters. The volume of a cube is the cube of its edge length, so the edge length is $\\sqrt[3]{\\frac{${mass}}{${density}}} \\approx ${correctText}$ meters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The density of a certain type of wood is $${density}$ kilograms per cubic meter. A sample of this wood is in the shape of a cube and has a mass of $${mass}$ kilograms. To the nearest hundredth of a meter, what is the length of one edge of this sample?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: explanation
    };
  }
};

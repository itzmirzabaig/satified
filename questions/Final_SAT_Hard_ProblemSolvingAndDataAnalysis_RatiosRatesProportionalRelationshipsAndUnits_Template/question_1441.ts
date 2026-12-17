import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1441
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [density: ~800 kg/m³ (triple-digit), edge length: 0.90 (decimal < 1)]
 * - Difficulty factors: [Unit conversion, cube volume calculation, density formula manipulation]
 * - Distractor patterns: [Multiplying by edge instead of edge³, dividing instead of multiplying, wrong operation order]
 * - Constraints: [Edge length must be < 1 to make volume smaller than edge, density × volume should give reasonable mass]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 *
 * REVIEW FIX: before, the explanation showed rounded values as exact
 * (882 times 0.512 = 451.584 shown as = 451.58, and volumes cut to 4 decimals
 * with "="), wrote "Mass = Density × Volume" outside math, printed choices of
 * 1,000 and up without commas, filled collisions with random offsets, and the
 * reasons named no values. Now exact values use "=", rounded ones use
 * \approx, a draw whose mass sits right at a rounding boundary is redrawn,
 * the choices get commas, and the three wrong choices are real slips that are
 * always distinct for edges from 0.50 to 0.99 (each pair differs by at least
 * density times edge squared times (1 minus edge), about 7 or more):
 *   - multiplying by the edge length instead of the volume
 *   - multiplying by the edge length squared (area of a face)
 *   - dividing the density by the volume
 */

export const generator_1441 = {
  metadata: {
    id: "1441",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Density (triple-digit) and a sub-unit edge length (0.50-0.99), matching the
    // original ranges. Mass = density × edge³, rounded to the nearest whole number.
    let density = 882, E = 80;
    for (let guard = 0; guard < 200; guard++) {
      const d = getRandomInt(800, 900);
      const e = getRandomInt(50, 99);
      const m = (d * e * e * e) / 1e6;
      const frac = m - Math.floor(m);
      if (Math.abs(frac - 0.5) > 0.01) { density = d; E = e; break; }
    }
    const edgeText = (E / 100).toFixed(2);           // "0.80"
    const volumeMicro = E * E * E;                   // volume times 10^6, exact
    const volumeExact = String(volumeMicro / 1e6);   // up to 6 decimals
    const volumeDecimals = (volumeExact.split('.')[1] || '').length;
    const mass = (density * volumeMicro) / 1e6;
    const massRounded = Math.round(mass);

    const fmt = (n: number) => n.toLocaleString('en-US');
    const byEdge = Math.round((density * E) / 100);
    const byArea = Math.round((density * E * E) / 1e4);
    const byDivide = Math.round((density * 1e6) / volumeMicro);

    const correctText = fmt(massRounded);
    const optionsData = [
      { text: correctText, isCorrect: true, reason: "" },
      { text: fmt(byEdge), isCorrect: false, reason: `${fmt(byEdge)} comes from multiplying the density by the edge length, $${edgeText}$, instead of by the volume, $${edgeText}^3$` },
      { text: fmt(byArea), isCorrect: false, reason: `${fmt(byArea)} comes from multiplying the density by $${edgeText}^2$, the area of one face, instead of by the volume, $${edgeText}^3$` },
      { text: fmt(byDivide), isCorrect: false, reason: `${fmt(byDivide)} comes from dividing the density by the volume, $\\frac{${density}}{${edgeText}^3}$, instead of multiplying the density by the volume` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(opt => opt.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const volumeStep = volumeDecimals <= 5
      ? `$${edgeText}^3 = ${volumeExact}$`
      : `$${edgeText}^3 \\approx ${(volumeMicro / 1e6).toFixed(4)}$`;
    const massStep = (density * volumeMicro) % 10000 === 0 // exact with at most 2 decimals
      ? `$${density} \\times ${edgeText}^3 = ${String(mass)}$`
      : `$${density} \\times ${edgeText}^3 \\approx ${mass.toFixed(2)}$`;
    const explanation = `Choice ${correctLetter} is correct. The volume of a cube is the cube of its edge length, so the volume of this sample is ${volumeStep} cubic meters. Mass equals density times volume, so the mass is ${massStep} kilograms, which rounds to ${correctText} kilograms. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `A sample of oak has a density of $${density}$ kilograms per cubic meter. The sample is in the shape of a cube, where each edge has a length of $${edgeText}$ meters. To the nearest whole number, what is the mass, in kilograms, of this sample?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: explanation
    };
  }
};

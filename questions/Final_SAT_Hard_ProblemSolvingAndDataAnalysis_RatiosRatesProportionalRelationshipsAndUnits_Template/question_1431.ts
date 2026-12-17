import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1431
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [density: 813 kg/m³, edge: 0.60 m, answer: 176 kg]
 * - Difficulty factors: [Density × cube volume, careful calculation]
 * - Distractor patterns: [176: correct, 488: density×edge, 1355: density/edge, 3764: density/volume]
 * - Constraints: [Edge < 1 ensures volume < 1, making mass < density]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 *
 * Fixed: choices of 1,000 or more (density / edge, density / volume) had no commas; when two
 * slips gave the same value the code filled the gap with the answer plus or minus 50 to 200
 * (not a student slip) and the fixed reason list then no longer matched the values; reasons
 * ("results from ...") named no values; the explanation multiplied by a volume rounded to
 * three decimals, which could disagree with the true mass. Now values are redrawn until all
 * four choices differ, the volume is shown exactly, every reason starts with its value, and
 * numbers of 1,000 or more get commas.
 */

export const generator_1431 = {
  metadata: {
    id: "1431",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    let density = 0, edgeHundredths = 0;
    let volume = 0, mass = 0, massRounded = 0;
    let dTimesEdge = 0, dOverEdge = 0, dOverVolume = 0;
    let guard = 0;
    do {
      density = getRandomInt(800, 900);              // kilograms per cubic meter
      edgeHundredths = getRandomInt(50, 80);         // edge 0.50 .. 0.80 meters
      volume = edgeHundredths ** 3 / 1e6;            // exact, at most 6 decimals
      mass = (density * edgeHundredths ** 3) / 1e6;
      massRounded = Math.round(mass);
      dTimesEdge = Math.round((density * edgeHundredths) / 100);   // forgot to cube the edge
      dOverEdge = Math.round((density * 100) / edgeHundredths);    // divided by the edge
      dOverVolume = Math.round(density / volume);                  // divided by the volume
    } while (
      (new Set([massRounded, dTimesEdge, dOverEdge, dOverVolume]).size < 4 ||
        Math.abs((mass % 1) - 0.5) < 0.05) &&
      guard++ < 100
    );

    const edgeLength = edgeHundredths / 100;
    const fmt = (n: number) => n.toLocaleString('en-US');

    // "is" when the slip gives a whole number exactly, "is about" when it was rounded
    const is = (exact: boolean) => (exact ? 'is' : 'is about');
    const e3 = edgeHundredths ** 3;
    const optionsData = [
      { value: massRounded, isCorrect: true, reason: '' },
      { value: dTimesEdge, isCorrect: false, reason: `${fmt(dTimesEdge)} ${is((density * edgeHundredths) % 100 === 0)} $${density} \\times ${edgeLength}$, the density times the edge length; the edge length must be cubed to get the volume first` },
      { value: dOverEdge, isCorrect: false, reason: `${fmt(dOverEdge)} ${is((density * 100) % edgeHundredths === 0)} $${density} \\div ${edgeLength}$, the density divided by the edge length instead of multiplied by the volume` },
      { value: dOverVolume, isCorrect: false, reason: `${fmt(dOverVolume)} ${is((density * 1e6) % e3 === 0)} $${density} \\div (${edgeLength})^3$, the density divided by the volume; mass is density times volume, not density divided by volume` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: fmt(opt.value),
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // Volume to 4 decimals and mass to 2 (6 decimal values are hard to read); "=" only when exact.
    const volumeShown = Number(volume.toFixed(4));
    const massShown = mass.toFixed(2);
    const explanation = `Choice ${correctOption.letter} is correct. The volume of the cube is $(${edgeLength})^3 ${volumeShown === volume ? '=' : '\\approx'} ${volumeShown}$ cubic meters. Mass equals density times volume, so the mass is $${density} \\times (${edgeLength})^3 ${Number(massShown) === mass ? '=' : '\\approx'} ${massShown}$ kilograms, which is ${massRounded} kilograms to the nearest whole number. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The density of a certain solid substance is $${density}$ kilograms per cubic meter. A sample of this substance is in the shape of a cube, where each edge has a length of $${edgeLength}$ meters. To the nearest whole number, what is the mass, in kilograms, of this sample?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

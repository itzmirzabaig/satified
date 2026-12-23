import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 972
 *
 * Two step unit conversion: furlongs to yards to feet, with the real factors
 * 1 furlong = 220 yards and 1 yard = 3 feet.
 *
 * Fixed: the conversion factors were random ("1 furlong = 232 yards", "1 yard =
 * 5 feet"), which are false; one wrong choice was a floored division shown as
 * if exact (66,584 / 3 shown as 22,194); the other wrong choices were
 * arbitrary combinations (furlongs minus yards minus feet, furlongs plus part
 * of a conversion); reasons named no values; numbers of 1,000+ in math had
 * bare commas. Now the factors are the real ones, the number of furlongs is a
 * multiple of 3 so every value is exact, and the wrong choices are real slips
 * drawn from a pool (stopping at yards, skipping the yards step, dividing by 3,
 * adding the factors) with reasons naming their values.
 */

const fmt = (n: number) => n.toLocaleString('en-US');
const fmtMath = (n: number) => fmt(n).replace(/,/g, '{,}');

export const generator_972 = {
  metadata: {
    id: "972",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const yardsPerFurlong = 220;
    const feetPerYard = 3;
    const furlongs = getRandomInt(67, 166) * 3; // 201 to 498, a multiple of 3

    const totalYards = furlongs * yardsPerFurlong;
    const totalFeet = totalYards * feetPerYard;

    const pool = [
      {
        value: totalYards,
        reason: `${fmt(totalYards)} is the number of yards, $${furlongs} \\cdot ${yardsPerFurlong}$; the yards still need to be multiplied by $${feetPerYard}$ to get feet`
      },
      {
        value: furlongs * feetPerYard,
        reason: `${fmt(furlongs * feetPerYard)} is $${furlongs} \\cdot ${feetPerYard}$, which skips the step of converting furlongs to yards`
      },
      {
        value: totalYards / feetPerYard,
        reason: `${fmt(totalYards / feetPerYard)} divides the ${fmt(totalYards)} yards by $${feetPerYard}$ instead of multiplying by $${feetPerYard}$`
      },
      {
        value: furlongs * (yardsPerFurlong + feetPerYard),
        reason: `${fmt(furlongs * (yardsPerFurlong + feetPerYard))} is $${furlongs} \\cdot ${yardsPerFurlong + feetPerYard}$, which adds the conversion factors $${yardsPerFurlong}$ and $${feetPerYard}$ instead of multiplying them`
      }
    ];
    const wrong = shuffle(pool).slice(0, 3);

    const optionsData = [
      { text: fmt(totalFeet), isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: fmt(w.value), isCorrect: false, reason: w.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A distance of $${furlongs}$ furlongs is equivalent to how many feet? ($1\\text{ furlong} = ${yardsPerFurlong}\\text{ yards}$ and $1\\text{ yard} = ${feetPerYard}\\text{ feet}$)`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: fmt(totalFeet),
      explanation: `Choice ${correctOption.letter} is correct. Convert in two steps. First convert furlongs to yards: $${furlongs} \\cdot ${yardsPerFurlong} = ${fmtMath(totalYards)}$ yards. Then convert yards to feet: $${fmtMath(totalYards)} \\cdot ${feetPerYard} = ${fmtMath(totalFeet)}$ feet. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

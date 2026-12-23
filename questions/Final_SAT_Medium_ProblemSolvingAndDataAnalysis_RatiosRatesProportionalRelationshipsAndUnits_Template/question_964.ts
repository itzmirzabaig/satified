import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 964
 *
 * A city's total area and water area are given with its population; find the
 * population density per square mile of LAND area (subtract water first).
 *
 * Fixed: numbers of 1,000+ were written inside math with a bare comma, the
 * explanation printed the density once as "6340" and once as "6,340", wrong
 * choice reasons named no values, and two wrong choices were the answer times
 * 10 and divided by 10 ("misplaced decimal"), which is not a real slip for this
 * problem. Now the density is a multiple of 10 chosen first so the population
 * is exact, and the wrong choices are real slips: dividing by the total area,
 * adding the water area instead of subtracting it, and dividing by the water area.
 */

const fmt = (n: number) => n.toLocaleString('en-US');
const fmtMath = (n: number) => fmt(n).replace(/,/g, '{,}');
const round10 = (x: number) => Math.round(x / 10) * 10;

export const generator_964 = {
  metadata: {
    id: "964",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 200; attempt++) {
      // Integer tenths keep the subtraction exact.
      const totalTenths = getRandomInt(700, 1100);  // 70.0 to 110.0
      const waterTenths = getRandomInt(80, 150);    // 8.0 to 15.0
      const landTenths = totalTenths - waterTenths;
      const totalArea = totalTenths / 10;
      const waterArea = waterTenths / 10;
      const landArea = landTenths / 10;

      // Density is a multiple of 10, so density * landArea is a whole number.
      const density = getRandomInt(600, 850) * 10;
      const population = (density / 10) * landTenths;

      const wrongTotal = round10(population / totalArea);
      const wrongAdded = round10(population / (totalArea + waterArea));
      const wrongWater = round10(population / waterArea);

      const vals = [density, wrongTotal, wrongAdded, wrongWater];
      if (new Set(vals).size !== 4) continue;

      const sumTenths = totalTenths + waterTenths;
      const optionsData = [
        { text: fmt(density), isCorrect: true, reason: '' },
        {
          text: fmt(wrongTotal), isCorrect: false,
          reason: `${fmt(wrongTotal)} is about the population divided by the total area of ${totalArea} square miles, which still includes the ${waterArea} square miles of water`
        },
        {
          text: fmt(wrongAdded), isCorrect: false,
          reason: `${fmt(wrongAdded)} is about the population divided by ${sumTenths / 10} square miles, the result of adding the water area to the total area instead of subtracting it`
        },
        {
          text: fmt(wrongWater), isCorrect: false,
          reason: `${fmt(wrongWater)} is about the population divided by the water area of ${waterArea} square miles instead of the land area`
        }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `The total area of a coastal city is $${totalArea}$ square miles, of which $${waterArea}$ square miles is water. If the city had a population of $${fmtMath(population)}$ people in the year $2010$, which of the following is closest to the population density, in people per square mile of land area, of the city at that time?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: fmt(density),
        explanation: `Choice ${correctOption.letter} is correct. To find the population density in people per square mile of land area, first find the land area by subtracting the water area from the total area: $${totalArea} - ${waterArea} = ${landArea}$ square miles. Then divide the population by the land area: $${fmtMath(population)} \\div ${landArea} = ${fmtMath(density)}$ people per square mile. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('question_964: could not draw distinct choices');
  }
};

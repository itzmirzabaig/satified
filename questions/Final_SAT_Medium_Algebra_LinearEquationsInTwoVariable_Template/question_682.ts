import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 682
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [2 hectares, 35 hectares, 3934 trees]
 * - Difficulty factors: [Interpreting linear equation in context]
 * - Distractor patterns: [Similar to 3c03cbd8]
 * - Constraints: [Clear variable interpretation]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_682 = {
  metadata: {
    id: "682",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const mathNum = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // The total is built from whole numbers of trees per hectare. Before, it was
    // a random number, so the two averages had no sensible values behind them.
    // Areas start at 2 so the equation never shows "1x".
    const parkArea = getRandomInt(2, 5);
    const homeArea = getRandomInt(20, 40);
    const parkDensity = getRandomInt(150, 400);
    const homeDensity = getRandomInt(30, 80);
    const totalTrees = parkArea * parkDensity + homeArea * homeDensity;

    // Ask about x (the park) or y (the residential area). Before, every draw
    // asked about x, so the answer was always the same sentence.
    const park = { name: 'park', area: parkArea, v: 'x' };
    const home = { name: 'residential area', area: homeArea, v: 'y' };
    const [asked, other] = getRandomInt(0, 1) === 0 ? [park, home] : [home, park];

    const optionsData = [
      { text: `The average number of trees per hectare in the ${asked.name}`, isCorrect: true, reason: '' },
      { text: `The average number of trees per hectare in the ${other.name}`, isCorrect: false, reason: `the average number of trees per hectare in the ${other.name} is represented by $${other.v}$, not by $${asked.v}$` },
      { text: `The total number of trees in the ${asked.name}`, isCorrect: false, reason: `the total number of trees in the ${asked.name} is the product $${asked.area}${asked.v}$, not $${asked.v}$ alone` },
      { text: `The total number of trees in the ${other.name}`, isCorrect: false, reason: `the total number of trees in the ${other.name} is the product $${other.area}${other.v}$, not $${asked.v}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `A neighborhood consists of a park with an area of ${parkArea} hectares and a residential area of ${homeArea} hectares. The total number of trees in the neighborhood is ${totalTrees.toLocaleString('en-US')}. The equation $${parkArea}x+${homeArea}y=${mathNum(totalTrees)}$ represents this situation, where $x$ and $y$ are constants. Which of the following is the best interpretation of $${asked.v}$ in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The two terms on the left side of the equation add up to the total number of trees, so each term is the number of trees in one part of the neighborhood. In the term $${asked.area}${asked.v}$, the number $${asked.area}$ is the size of the ${asked.name} in hectares, so $${asked.area}${asked.v}$ is the number of trees in the ${asked.name}. Multiplying the number of hectares by the average number of trees per hectare gives the number of trees, so $${asked.v}$ is the average number of trees per hectare in the ${asked.name}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

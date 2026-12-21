import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 780
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [formula: H=120p+60, p range: 0.5-0.85]
 * - Difficulty factors: [Formula evaluation with range, heart rate calculation]
 * - Distractor patterns: [B=wrong p range, C=partial range, D=wrong range]
 * - Constraints: [H(0.5) = 120, H(0.85) = 162]
 * - Question type: [Word Problem→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_780 = {
  metadata: {
    id: "780",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  // Fixed (Q1251): every wrong choice had the same reason ("the wrong interval of intensity
  // values") naming no values, one wrong choice was an arbitrary lower intensity band that is no
  // real slip, a collision guard nudged values (making them meaningless), and the resting plus
  // reserve rate could give a maximum heart rate of up to 230 beats per minute, which is not
  // realistic. Now the maximum heart rate stays from 160 to 200, the wrong choices are real slips
  // (forgot to add the resting rate, started at the resting rate, used the full range from p = 0
  // to p = 1), options are redrawn if any two match, the athlete varies, and each reason names
  // its values.
  generate: (): QuestionData => {
    // STEP 1: Values. H = m*p + b with b the resting rate and m = (max rate - resting rate),
    // a multiple of 10 so H is an integer at every intensity in tenths.
    let baseRate = 0, multiplier = 0, minP10 = 0, maxP10 = 0;
    let minH = 0, maxH = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    const fmt = (lo: number, hi: number) => `$${lo} \\leq H \\leq ${hi}$`;

    for (let attempt = 0; attempt < 100; attempt++) {
      baseRate = getRandomInt(50, 80);                         // resting heart rate
      const tensLow = Math.ceil((160 - baseRate) / 10);
      const tensHigh = Math.floor((200 - baseRate) / 10);
      multiplier = 10 * getRandomInt(tensLow, tensHigh);       // max rate stays 160..200
      minP10 = getRandomInt(4, 6);                             // 0.4..0.6
      maxP10 = minP10 + getRandomInt(2, 3);                    // 0.6..0.9

      const perTenth = multiplier / 10;
      minH = perTenth * minP10 + baseRate;
      maxH = perTenth * maxP10 + baseRate;
      const noRestLow = perTenth * minP10;
      const noRestHigh = perTenth * maxP10;
      const fullHigh = multiplier + baseRate;
      const minPStr = (minP10 / 10).toFixed(1);
      const maxPStr = (maxP10 / 10).toFixed(1);

      optionsData = [
        { text: fmt(minH, maxH), isCorrect: true, reason: '' },
        { text: fmt(noRestLow, noRestHigh), isCorrect: false,
          reason: `${fmt(noRestLow, noRestHigh)} finds only $${multiplier}p$ at $p=${minPStr}$ and $p=${maxPStr}$ and forgets to add the resting heart rate $${baseRate}$` },
        { text: fmt(baseRate, maxH), isCorrect: false,
          reason: `${fmt(baseRate, maxH)} starts at $p=0$, the resting heart rate $${baseRate}$, instead of at the recommended lowest intensity $p=${minPStr}$` },
        { text: fmt(baseRate, fullHigh), isCorrect: false,
          reason: `${fmt(baseRate, fullHigh)} uses the full range from $p=0$ to $p=1$, which runs from the resting heart rate to the maximum heart rate, instead of the recommended intensities from $p=${minPStr}$ to $p=${maxPStr}$` }
      ];
      // Redraw (never nudge) if any two options match.
      if (new Set(optionsData.map(o => o.text)).size === 4) break;
    }

    const minPStr = (minP10 / 10).toFixed(1);
    const maxPStr = (maxP10 / 10).toFixed(1);
    const athlete = getRandomElement(['runner', 'cyclist', 'swimmer', 'rower']);

    // STEP 2: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 3: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. Since the coefficient $${multiplier}$ is positive, $H$ increases as $p$ increases, so the smallest target heart rate occurs at $p=${minPStr}$ and the largest at $p=${maxPStr}$. ` +
      `At $p=${minPStr}$, $H=${multiplier}(${minPStr})+${baseRate}=${minH}$. At $p=${maxPStr}$, $H=${multiplier}(${maxPStr})+${baseRate}=${maxH}$. ` +
      `Therefore the target training heart rate satisfies ${fmt(minH, maxH)}. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 4: Return question data.
    return {
      questionText: `For a certain ${athlete}, the Karvonen formula $H=${multiplier}p+${baseRate}$ models the relationship between the ${athlete}'s target heart rate $H$, in beats per minute, and the intensity level $p$ of an activity, where an intensity of $p=0$ corresponds to the resting heart rate and $p=1$ corresponds to the maximum heart rate. For training, it is recommended that the intensity level stay between $${minPStr}$ and $${maxPStr}$, inclusive. Which inequality describes the ${athlete}'s target training heart rate $H$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

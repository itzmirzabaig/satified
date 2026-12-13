import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1383
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [count players, integer mean, lower mean after removing highest]
 * - Difficulty factors: [Working backwards from means to find total, then finding individual value]
 * - Distractor patterns: [difference in means, same-count assumption, mean-based miscalculation]
 * - Constraints: [Total = mean × count, highest = original total - new total]
 * - Question type: [Text→Multiple Choice Text]
 */

export const generator_1383 = {
  metadata: {
    id: "1383",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Integer means keep every derived quantity an exact integer (no float
    // artifacts). Guard the three distractors against colliding with the
    // answer or each other. Bounded retry (<=50).
    let originalCount = 8;
    let originalMean = 15;
    let newMean = 12;
    let highestScore = 0;
    let d1 = 0, d2 = 0, d3 = 0;

    let tries = 0;
    let ready = false;
    while (!ready && tries++ < 50) {
      originalCount = getRandomInt(6, 10);
      originalMean = getRandomInt(12, 20);
      newMean = getRandomInt(8, originalMean - 2);

      const originalTotal = originalMean * originalCount;      // integer
      const newTotal = newMean * (originalCount - 1);          // integer
      highestScore = originalTotal - newTotal;                 // integer

      // The highest score must exceed the reduced mean and stay realistic.
      if (highestScore <= newMean || highestScore > 50) continue;

      // Distractors (all integers):
      d1 = originalMean - newMean;                             // difference in means
      d2 = originalCount * (originalMean - newMean);           // used original count for reduced group
      // Fixed: d3 was highest minus the mean difference, which is not a step any student takes.
      // Now it is (count - 1)(mean difference), the amount by which the highest score exceeds the
      // original mean, i.e. the student forgets to add the original mean back.
      d3 = (originalCount - 1) * (originalMean - newMean);

      // All four values must be mutually distinct.
      const vals = [highestScore, d1, d2, d3];
      const distinct = new Set(vals).size === 4;
      const positive = d1 > 0 && d2 > 0 && d3 > 0;
      if (distinct && positive) ready = true;
    }

    if (!ready) {
      // Deterministic fallback with distinct integer options.
      originalCount = 8; originalMean = 15; newMean = 12;
      const originalTotal = originalMean * originalCount; // 120
      const newTotal = newMean * (originalCount - 1);     // 84
      highestScore = originalTotal - newTotal;            // 36
      d1 = originalMean - newMean;                        // 3
      d2 = originalCount * (originalMean - newMean);      // 24
      d3 = (originalCount - 1) * (originalMean - newMean); // 21
    }

    const originalTotal = originalMean * originalCount;
    const newTotal = newMean * (originalCount - 1);

    // Fixed: reasons did not name the values and were joined with semicolons.
    const diff = originalMean - newMean;
    const optionsData = [
      { text: String(d1), isCorrect: false, reason: `${d1} is $${originalMean} - ${newMean}$, only the difference between the two means, not the removed score` },
      { text: String(d2), isCorrect: false, reason: `${d2} is $${originalMean} \\times ${originalCount} - ${newMean} \\times ${originalCount}$, which uses ${originalCount} players for the remaining group instead of ${originalCount - 1}` },
      { text: String(highestScore), isCorrect: true, reason: "" },
      { text: String(d3), isCorrect: false, reason: `${d3} is $${originalCount - 1} \\times ${diff}$, the amount by which the highest score exceeds the original mean of ${originalMean}; the original mean still has to be added to get $${d3} + ${originalMean} = ${highestScore}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `The mean score of ${originalCount} players in a basketball game was ${originalMean} points. If the highest individual score is removed, the mean score of the remaining ${originalCount - 1} players becomes ${newMean} points. What was the highest score?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: String(highestScore),
      // Fixed: × and − were plain text outside math; now in $...$.
      explanation: `Choice ${correctLetter} is correct. The total of a data set is its mean multiplied by the number of values. The total points scored by all ${originalCount} players is $${originalMean} \\times ${originalCount} = ${originalTotal}$. After the highest score is removed, the remaining ${originalCount - 1} players scored $${newMean} \\times ${originalCount - 1} = ${newTotal}$ points in total. The removed score is the difference of these totals, so the highest score was $${originalTotal} - ${newTotal} = ${highestScore}$ points. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

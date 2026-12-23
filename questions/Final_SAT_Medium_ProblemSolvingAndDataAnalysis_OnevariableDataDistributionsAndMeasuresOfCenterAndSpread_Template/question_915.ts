import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 915
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: ~2500, mean: ~186, std dev: 12-20]
 * - Difficulty factors: [Understanding standard deviation as measure of spread]
 * - Distractor patterns: [Confusing mean with spread, thinking identical data]
 * - Constraints: [Same mean, different std dev]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_915 = {
  metadata: {
    id: "915",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the wrong choice reasons were written for fixed slots of
    // the shuffled list, so after shuffling the choice about medians got the
    // reason about the tallest man and the other way around. The stem said
    // "table below" and never said what was surveyed (the choices suddenly
    // spoke of "the men"), Group B always had the larger spread, and standard
    // deviations up to 24 cm are far larger than real adult male heights
    // show. Now each option carries its own reason, the stem introduces the
    // men and their heights, the group with the larger spread is random, and
    // the standard deviations are realistic.
    const mean = getRandomInt(172, 180);
    const sizeA = getRandomInt(2000, 3000);
    const sizeB = getRandomInt(2000, 3000);
    const smallSd = getRandomInt(52, 68) / 10;
    const largeSd = getRandomInt(84, 106) / 10;
    const bIsWider = Math.random() < 0.5;
    const sdA = bIsWider ? smallSd : largeSd;
    const sdB = bIsWider ? largeSd : smallSd;
    const wide = bIsWider ? 'B' : 'A';
    const narrow = bIsWider ? 'A' : 'B';

    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
      <thead>
        <tr>
          <th style="${cell}">Group</th>
          <th style="${cell}">Sample size</th>
          <th style="${cell}">Mean height (cm)</th>
          <th style="${cell}">Standard deviation (cm)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td style="${cell}">A</td>
          <td style="${cell}">${sizeA.toLocaleString('en-US')}</td>
          <td style="${cell}">${mean}</td>
          <td style="${cell}">${sdA.toFixed(1)}</td>
        </tr>
        <tr>
          <td style="${cell}">B</td>
          <td style="${cell}">${sizeB.toLocaleString('en-US')}</td>
          <td style="${cell}">${mean}</td>
          <td style="${cell}">${sdB.toFixed(1)}</td>
        </tr>
      </tbody>
    </table>`;

    // STEP 3: Create options, each with its own reason.
    const optionsData = [
      {
        text: `The Group A data set was identical to the Group B data set.`,
        isCorrect: false,
        reason: `the standard deviations are different, $${sdA.toFixed(1)}$ cm and $${sdB.toFixed(1)}$ cm, so the two data sets cannot be identical even though their means are both $${mean}$ cm`
      },
      {
        text: `Group ${wide} contained the tallest participant.`,
        isCorrect: false,
        reason: `a larger standard deviation means the heights in Group ${wide} are more spread out overall, but it does not tell which group contains the single tallest man`
      },
      {
        text: `The heights of the men in Group ${wide} had a larger spread than the heights of the men in Group ${narrow}.`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `The median height of Group ${wide} is larger than the median height of Group ${narrow}.`,
        isCorrect: false,
        reason: `the table gives only the mean and the standard deviation of each group, and a larger standard deviation does not mean a larger median, so nothing in the table shows which median is larger`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In two independent surveys, researchers measured the heights, in centimeters (cm), of the adult men in two groups, Group A and Group B. The table shows the sample size of each group and the mean and standard deviation of the heights of the men in each group. Which statement is true based on the table?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Standard deviation measures how spread out the values are around the mean. The standard deviation of the heights is $${largeSd.toFixed(1)}$ cm for Group ${wide} and $${smallSd.toFixed(1)}$ cm for Group ${narrow}. Since $${largeSd.toFixed(1)} > ${smallSd.toFixed(1)}$, the heights of the men in Group ${wide} had a larger spread than the heights of the men in Group ${narrow}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

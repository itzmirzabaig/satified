import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1375
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [hours: 3-5 vs >5, points: 6-13 vs 14+, counts: 6,4,10,4,26,30,10,30,40]
 * - Difficulty factors: [Table interpretation, understanding sampling scope vs subset shown]
 * - Distractor patterns: [A=subset condition, B=specific sample size mentioned, C=subset of sample, D=full population]
 * - Constraints: [Random sample from tournament, table shows subset with practice hours ≥ X]
 * - Question type: [Table included - conceptual question about generalization]
 * - Figure generation: [HTML Table showing practice hours vs points]
 */

export const generator_1375 = {
  metadata: {
    id: "1375",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Fixed: the points column used the HOURS threshold as its lower end ("4 to 17 problem
    // scores"), and the hour rows started above the stated "at least X hours" cut, so teams
    // with exactly X hours were missing. The rows now start at X and the point columns cover
    // every score. Contexts like "match ratings a team scores" did not make sense; all
    // contexts now count points.
    const minHours = getRandomInt(2, 4); // the table shows teams with at least this many hours
    const scoreThreshold = getRandomInt(10, 18);

    // Cell counts for the table
    const cell1 = getRandomInt(4, 8); // low hours, low points
    const cell2 = getRandomInt(2, 6); // low hours, high points
    const row1Total = cell1 + cell2;

    const cell3 = getRandomInt(2, 6); // high hours, low points
    const cell4 = getRandomInt(20, 32); // high hours, high points (larger to show trend)
    const row2Total = cell3 + cell4;

    const col1Total = cell1 + cell3;
    const col2Total = cell2 + cell4;
    const shownTotal = row1Total + row2Total;
    // The whole sample also has teams that practiced fewer than minHours hours.
    const sampleSize = shownTotal + getRandomInt(8, 20);

    const events = ["trivia tournament", "quiz bowl tournament", "math competition", "coding competition"];
    const event = getRandomElement(events);

    // STEP 2: Build HTML table string
    const cell = 'style="border: 1px solid currentColor; padding: 8px;"';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; text-align: center;">
      <thead>
        <tr>
          <th ${cell}>Weekly practice</th>
          <th ${cell}>Fewer than ${scoreThreshold} points</th>
          <th ${cell}>${scoreThreshold} or more points</th>
          <th ${cell}>Total</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td ${cell}>${minHours} to ${minHours + 2} hours</td>
          <td ${cell}>${cell1}</td>
          <td ${cell}>${cell2}</td>
          <td ${cell}>${row1Total}</td>
        </tr>
        <tr>
          <td ${cell}>More than ${minHours + 2} hours</td>
          <td ${cell}>${cell3}</td>
          <td ${cell}>${cell4}</td>
          <td ${cell}>${row2Total}</td>
        </tr>
        <tr>
          <td ${cell}>Total</td>
          <td ${cell}>${col1Total}</td>
          <td ${cell}>${col2Total}</td>
          <td ${cell}>${shownTotal}</td>
        </tr>
      </tbody>
    </table>`;

    // STEP 3: Create options with tracking
    // Fixed: "The N teams in the sample" used the table total, which is only part of the sample;
    // the sample size is now stated in the stem. Reasons were generic and now name each group.
    const optionsData = [
      {
        text: `All teams in the ${event} that scored ${scoreThreshold} or more points in the round`,
        isCorrect: false,
        reason: `the teams that scored ${scoreThreshold} or more points are only one column of the table, and the sample was chosen at random from all teams in the ${event}, not only from high scoring teams`
      },
      {
        text: `The ${sampleSize} teams in the sample`,
        isCorrect: false,
        reason: `the ${sampleSize} teams in the sample are only the teams that were studied, and because they were chosen at random, the results can be generalized beyond them to the whole population they were chosen from`
      },
      {
        text: `The ${shownTotal} teams in the sample that practiced for at least ${minHours} hours per week`,
        isCorrect: false,
        reason: `the ${shownTotal} teams that practiced for at least ${minHours} hours per week are only the part of the sample shown in the table, which is even smaller than the whole sample of ${sampleSize} teams`
      },
      {
        text: `All teams in the ${event}`,
        isCorrect: true,
        reason: ""
      }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Return question data
    return {
      questionText: `A ${event} organizer wanted to study the relationship between the number of points a team scores in a round and the number of hours that a team practices each week. For the study, the organizer selected ${sampleSize} teams at random from all teams in a certain ${event}. The table displays the information for the ${shownTotal} teams in the sample that practiced for at least ${minHours} hours per week. Which of the following is the largest population to which the results of the study can be generalized?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctLetter} is correct. The results of a study that uses a random sample can be generalized to the population from which the sample was selected. The organizer selected the ${sampleSize} teams at random from all teams in the ${event}, so every team in the ${event} had a chance of being chosen. The table shows only the ${shownTotal} sampled teams that practiced for at least ${minHours} hours per week, but that is a choice about which data to display, not a limit on how the sample was chosen. Therefore, the largest population to which the results can be generalized is all teams in the ${event}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

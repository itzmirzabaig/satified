import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1380
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [poll size: 803, Cruz votes: 483, Smith votes: 320, total voters: 6,424]
 * - Difficulty factors: [Proportion calculation, scaling to population, vote margin calculation]
 * - Distractor patterns: [A: raw difference in sample (483-320=163), C: just Cruz's expected votes, D: incorrectly calculated winner votes]
 * - Constraints: [Must calculate expected votes for both, then find difference]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML table with randomized vote counts preserving proportions]
 */

export const generator_1380 = {
  metadata: {
    id: "1380",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fmtM = (n: number) => fmt(n).replace(/,/g, '{,}');

    let pollSize = 0, cruzVotesPoll = 0, smithVotesPoll = 0, scaleFactor = 0, totalVoters = 0;
    let cruzExpected = 0, smithExpected = 0, marginOfVictory = 0, distractorA = 0;
    // Redraw until all four choices are distinct by value.
    do {
      // STEP 1: Generate poll parameters
      pollSize = getRandomInt(700, 900);
      const cruzPercent = getRandomInt(58, 65);
      cruzVotesPoll = Math.round(pollSize * cruzPercent / 100);
      smithVotesPoll = pollSize - cruzVotesPoll;

      // The election size is a whole multiple of the poll size, so every expected count is exact.
      scaleFactor = getRandomInt(7, 12);
      totalVoters = pollSize * scaleFactor;

      // STEP 2: Calculate expected values (exact: scaleFactor times each poll count)
      cruzExpected = totalVoters * cruzVotesPoll / pollSize;
      smithExpected = totalVoters - cruzExpected;
      marginOfVictory = cruzExpected - smithExpected;
      distractorA = cruzVotesPoll - smithVotesPoll; // difference within the poll only
    } while (new Set([marginOfVictory, distractorA, cruzExpected, smithExpected]).size < 4);

    // STEP 3: Options with reasons
    // Fixed: wrong choices had no reasons in the explanation.
    const optionsData = [
      { text: fmt(distractorA), isCorrect: false, reason: `${fmt(distractorA)} is $${cruzVotesPoll} - ${smithVotesPoll}$, the difference in votes among the ${pollSize} voters in the poll, not among the ${fmt(totalVoters)} people who vote in the election` },
      { text: fmt(marginOfVictory), isCorrect: true, reason: "" },
      { text: fmt(cruzExpected), isCorrect: false, reason: `${fmt(cruzExpected)} is the number of votes Angel Cruz is expected to receive, not the number of votes by which Angel Cruz is expected to win` },
      { text: fmt(smithExpected), isCorrect: false, reason: `${fmt(smithExpected)} is the number of votes Terry Smith is expected to receive, not the difference between the two candidates' expected votes` }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 5: Build HTML table (header border used a fixed #333 color; removed)
    const cell = 'style="border: 1px solid currentColor; padding: 10px;"';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; text-align: center;">
      <thead>
        <tr>
          <th ${cell}>Candidate</th>
          <th ${cell}>Votes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td ${cell}>Angel Cruz</td>
          <td ${cell}>${cruzVotesPoll}</td>
        </tr>
        <tr>
          <td ${cell}>Terry Smith</td>
          <td ${cell}>${smithVotesPoll}</td>
        </tr>
      </tbody>
    </table>`;

    // STEP 6: Build explanation
    // Fixed: the explanation wrote \\frac and \\times with doubled backslashes outside $...$,
    // so the whole explanation rendered as one broken italic math line; all math is now in $...$.
    const explanation = `Choice ${correctLetter} is correct. In the poll, ${cruzVotesPoll} of the ${pollSize} voters said they would vote for Angel Cruz, so the proportion of voters expected to vote for Angel Cruz is $\\frac{${cruzVotesPoll}}{${pollSize}}$. If ${fmt(totalVoters)} people vote in the election, the expected number of votes for Angel Cruz is $${fmtM(totalVoters)} \\times \\frac{${cruzVotesPoll}}{${pollSize}} = ${fmtM(cruzExpected)}$. The remaining $${fmtM(totalVoters)} - ${fmtM(cruzExpected)} = ${fmtM(smithExpected)}$ voters would be expected to vote for Terry Smith. Therefore, Angel Cruz would be expected to win by $${fmtM(cruzExpected)} - ${fmtM(smithExpected)} = ${fmtM(marginOfVictory)}$ votes. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The table shows the results of a poll. A total of ${pollSize} voters selected at random were asked which candidate they would vote for in the upcoming election. According to the poll, if ${fmt(totalVoters)} people vote in the election, by how many votes would Angel Cruz be expected to win?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

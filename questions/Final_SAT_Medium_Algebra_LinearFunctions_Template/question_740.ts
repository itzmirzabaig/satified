import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 740 (620fe971_part2 for the actual question)
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 120, rate: 25, equation y = 120 - 25x]
 * - Difficulty factors: [Interpreting x-intercept in context]
 * - Distractor patterns: [B = rate misinterpretation, C = rate value, D = y-intercept]
 * - Constraints: [None - conceptual interpretation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_740 = {
  metadata: {
    id: "740",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (answer-first: guarantees a clean, integer
    // x-intercept with no retry loop). Pick the whole-hour x-intercept and the
    // hourly rate, then derive the starting amount so y = initial - rate*x hits
    // y = 0 exactly at x = xIntercept.
    const xIntercept = getRandomInt(4, 6);   // whole hours until cargo is cleared
    const rate = getRandomInt(17, 30);       // tons moved per hour (the slope)
    const initial = rate * xIntercept;       // starting tons; lands in [68, 180]
    // Because rate >= 17 and xIntercept <= 6, rate can never equal xIntercept,
    // so the two "tons per hour" distractors below can never read the same.

    // FIXED (Q1211): it always asked for the x-intercept. Now it asks for the
    // x-intercept or the y-intercept, so the asked-for thing changes.
    const ask: 'x' | 'y' = Math.random() < 0.5 ? 'x' : 'y';

    // STEP 2: Create options
    // FIXED (Q1211): no reason named its value; now each reason names the
    // value in the choice and the slip that leads to it.
    // initial >= 68 while rate <= 30 and xIntercept <= 6, so all values differ.
    const doneText = `The team will have moved all the cargo in about ${xIntercept} hours.`;
    const startText = `The team started with ${initial} tons of cargo to move.`;
    const rateText = `The team has been moving about ${rate} tons of cargo per hour.`;
    const optionsData = ask === 'x'
      ? [
          { text: doneText, isCorrect: true, reason: '' },
          { text: `The team has been moving about ${xIntercept} tons of cargo per hour.`, isCorrect: false, reason: `$${xIntercept}$ is the $x$-coordinate of the $x$-intercept, which is a number of hours, not a number of tons moved per hour` },
          { text: rateText, isCorrect: false, reason: `$${rate}$ tons per hour is the rate at which the cargo is moved, which is the meaning of the slope, not of the $x$-intercept` },
          { text: startText, isCorrect: false, reason: `$${initial}$ tons is the amount of cargo when $x = 0$, which is the meaning of the $y$-intercept, not of the $x$-intercept` }
        ]
      : [
          { text: startText, isCorrect: true, reason: '' },
          { text: `The team has been moving about ${initial} tons of cargo per hour.`, isCorrect: false, reason: `$${initial}$ is the $y$-coordinate of the $y$-intercept, which is the amount of cargo at the start, not the amount moved each hour` },
          { text: rateText, isCorrect: false, reason: `$${rate}$ tons per hour is the rate at which the cargo is moved, which is the meaning of the slope, not of the $y$-intercept` },
          { text: doneText, isCorrect: false, reason: `$${xIntercept}$ hours is the time when $y = 0$, which is the meaning of the $x$-intercept, not of the $y$-intercept` }
        ];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // FIXED (Q1211): the explanation jumped from y = 0 straight to the answer
    // and wrote "hours" after the math; now each solving step is shown.
    const solution = ask === 'x'
      ? `The $x$-intercept is the point on the graph where $y = 0$, that is, where $0$ tons of cargo remain to be moved. Substituting $y = 0$ into $y = ${initial} - ${rate}x$ gives $0 = ${initial} - ${rate}x$. Adding $${rate}x$ to both sides gives $${rate}x = ${initial}$, and dividing both sides by $${rate}$ gives $x = ${xIntercept}$. So the $x$-intercept is $(${xIntercept}, 0)$, which means the team will have moved all the cargo about $${xIntercept}$ hours after it started working.`
      : `The $y$-intercept is the point on the graph where $x = 0$, that is, the moment the team started working. Substituting $x = 0$ into $y = ${initial} - ${rate}x$ gives $y = ${initial} - ${rate}(0) = ${initial}$. So the $y$-intercept is $(0, ${initial})$, which means the team started with $${initial}$ tons of cargo to move.`;

    // STEP 4: Return question data
    return {
      questionText: `A team of workers has been moving cargo off of a ship. The equation $y = ${initial} - ${rate}x$ models the approximate number of tons of cargo, $y$, that remains to be moved $x$ hours after the team started working. The graph of this equation in the $xy$-plane is a line. What is the best interpretation of the ${ask === 'x' ? '$x$-intercept' : '$y$-intercept'} in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 955
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total 250-300, two given probabilities in hundredths]
 * - Difficulty factors: [Probability to count conversion, fill-in-blank]
 * - Distractor patterns: [N/A - fill in blank]
 * - Constraints: [P(missing) = 1 - sum of the other two, count = total x P(missing)]
 * - Question type: [Word Problem->Fill in the Blank]
 * - Figure generation: [No figure needed]
 *
 * FIX NOTES: before, the total and probabilities were independent, so the count was
 * Math.round-ed yet shown as exact (0.27 x 268 = 72, really 72.36), and the explanation
 * had its math outside $...$. Now the total is drawn so that total x p is a whole number
 * for every probability, the math is typeset, and the asked group is A, B or C.
 */

export const generator_955 = {
  metadata: {
    id: "955",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const names = ['A', 'B', 'C'];
    // Totals that each allow many probability triples with whole number counts.
    const totals = [250, 260, 275, 280, 300];
    let total = 0;
    let pInt: number[] = [];
    let ok = false;
    for (let tries = 0; tries < 2000 && !ok; tries++) {
      if (tries % 50 === 0) total = totals[getRandomInt(0, totals.length - 1)];
      const p1 = getRandomInt(40, 50);
      const p2 = getRandomInt(20, 30);
      pInt = shuffle([p1, p2, 100 - p1 - p2]);
      ok = pInt.every(p => (total * p) % 100 === 0);
    }
    if (!ok) { total = 300; pInt = shuffle([45, 25, 30]); }

    const target = getRandomInt(0, 2);
    const others = [0, 1, 2].filter(i => i !== target);
    const fmtP = (p: number) => (p / 100).toString();
    const pA = fmtP(pInt[others[0]]);
    const pB = fmtP(pInt[others[1]]);
    const pT = fmtP(pInt[target]);
    const count = (total * pInt[target]) / 100;

    return {
      questionText: `At a conference, there are a total of ${total} attendees. Each attendee is assigned to either group A, group B, or group C. If one of these attendees is selected at random, the probability of selecting an attendee who is assigned to group ${names[others[0]]} is ${pA}, and the probability of selecting an attendee who is assigned to group ${names[others[1]]} is ${pB}. How many attendees are assigned to group ${names[target]}?`,
      figureCode: null,
      options: [],
      correctAnswer: count.toString(),
      explanation: `The correct answer is ${count}. Since every attendee is in exactly one of the three groups, the three probabilities must sum to 1. So the probability of selecting an attendee in group ${names[target]} is $1 - ${pA} - ${pB} = ${pT}$. Therefore, the number of attendees in group ${names[target]} is $${pT} \\times ${total} = ${count}$.`
    };
  }
};

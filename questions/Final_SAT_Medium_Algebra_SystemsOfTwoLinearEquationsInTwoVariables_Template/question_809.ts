import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 809
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [people: 202 (triple-digit), tents: 60 (double-digit), capacities: 2 and 4]
 * - Difficulty factors: [Word problem, system with two variables, substitution]
 * - Distractor patterns: [30, 20, 19, 18 - around the solution]
 * - Constraints: [Integer solution, valid tent counts]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * INTENT: totalPeople campers take totalTents tents; some hold 2, some hold 4,
 * all full. Solve x + y = totalTents, 2x + 4y = totalPeople for x (# of 2-person
 * tents). Answer-first: pick numTwoPerson, then totalPeople is derived exact.
 *
 * numTwoPerson is capped at floor((totalTents-2)/2) so numFourPerson >= numTwoPerson+2.
 * That guarantees the four options {c-1, c, c+1, numFourPerson} are pairwise
 * distinct for every draw (numFourPerson > c+1). Distractors: off-by-one slips
 * and "solved for the wrong variable" (number of 4-person tents).
 */

export const generator_809 = {
  metadata: {
    id: "809",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1280): two wrong choices were the answer plus or minus 1 ("an off-by-one error"),
    // which is not a real student slip; reasons were full sentences with periods; math used
    // \( \) while the site renders $...$; the text used hyphenated compounds ("2-person tents",
    // "four-person tents", "off-by-one"); and every draw used tents for 2 and 4 people and asked
    // for the smaller tents. Now the capacities vary, it asks for the smaller or the larger
    // tents, math is typeset with $...$, and each wrong choice is one real slip (the other kind
    // of tent, the number of people instead of tents, or stopping before dividing by the
    // difference in capacities) whose reason names its values. A redraw loop keeps the four
    // choices distinct.
    const pairs: [number, number][] = [[2, 4], [2, 5], [3, 5], [2, 6], [4, 6], [3, 6]];
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: Answer-first construction for exact whole numbers.
      const [small, big] = pairs[getRandomInt(0, pairs.length - 1)];
      const diff = big - small;
      const totalTents = getRandomInt(30, 80);
      const numSmall = getRandomInt(4, totalTents - 4);
      const numBig = totalTents - numSmall;
      const totalPeople = small * numSmall + big * numBig;
      const askSmall = getRandomInt(0, 1) === 1;

      const askedCap = askSmall ? small : big;
      const otherCap = askSmall ? big : small;
      const answer = askSmall ? numSmall : numBig;
      const other = askSmall ? numBig : numSmall;

      // STEP 2: Slips.
      const peopleInAsked = askedCap * answer;            // people, not tents
      const notDivided = diff * answer;                   // stopped before dividing by diff
      if (new Set([answer, other, peopleInAsked, notDivided]).size < 4) continue;

      const tentsAsked = `tents that hold $${askedCap}$ people each`;
      const tentsOther = `tents that hold $${otherCap}$ people each`;

      // Last steps depend on which variable is solved for.
      const stopExpr = askSmall
        ? `$${big}(${totalTents}) - ${fm(totalPeople)}$`
        : `$${fm(totalPeople)} - ${small}(${totalTents})$`;
      const optionsData = [
        { text: `$${answer}$`, isCorrect: true, reason: '' },
        { text: `$${other}$`, isCorrect: false,
          reason: `$${other}$ is the number of ${tentsOther}, not the number of ${tentsAsked}` },
        { text: `$${peopleInAsked}$`, isCorrect: false,
          reason: `$${peopleInAsked}$ is $${askedCap}(${answer})$, the number of people who slept in the ${tentsAsked}, not the number of those tents` },
        { text: `$${notDivided}$`, isCorrect: false,
          reason: `$${notDivided}$ is ${stopExpr}, which equals $${diff}${askSmall ? 'x' : 'y'}$, so it still has to be divided by $${diff}$ to find $${askSmall ? 'x' : 'y'}$` }
      ];

      // STEP 3: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 4: Explanation, solved for the asked variable.
      const setup =
        `Let $x$ be the number of tents that hold $${small}$ people each and $y$ be the number of tents that hold $${big}$ people each. ` +
        `The number of tents gives $x + y = ${totalTents}$, and the number of people gives $${small}x + ${big}y = ${fm(totalPeople)}$. `;
      const solve = askSmall
        ? `From the first equation, $y = ${totalTents} - x$. Substituting into the second equation gives $${small}x + ${big}(${totalTents} - x) = ${fm(totalPeople)}$, or $${small}x + ${fm(big * totalTents)} - ${big}x = ${fm(totalPeople)}$, which simplifies to $${fm(big * totalTents)} - ${diff}x = ${fm(totalPeople)}$. ` +
          `Then $${diff}x = ${fm(big * totalTents)} - ${fm(totalPeople)} = ${notDivided}$, so $x = \\frac{${notDivided}}{${diff}} = ${answer}$. ` +
          `So $${answer}$ tents hold $${small}$ people each, and $y = ${totalTents} - ${answer} = ${other}$ tents hold $${big}$ people each. `
        : `From the first equation, $x = ${totalTents} - y$. Substituting into the second equation gives $${small}(${totalTents} - y) + ${big}y = ${fm(totalPeople)}$, or $${fm(small * totalTents)} - ${small}y + ${big}y = ${fm(totalPeople)}$, which simplifies to $${fm(small * totalTents)} + ${diff}y = ${fm(totalPeople)}$. ` +
          `Then $${diff}y = ${fm(totalPeople)} - ${fm(small * totalTents)} = ${notDivided}$, so $y = \\frac{${notDivided}}{${diff}} = ${answer}$. ` +
          `So $${answer}$ tents hold $${big}$ people each, and $x = ${totalTents} - ${answer} = ${other}$ tents hold $${small}$ people each. `;
      const check = `Check: $${small}(${numSmall}) + ${big}(${numBig}) = ${small * numSmall} + ${big * numBig} = ${fm(totalPeople)}$ people. `;

      const explanation =
        `Choice ${correctOption.letter} is correct. ` + setup + solve + check +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      const questionText = `A group of ${fmt(totalPeople)} people went on an overnight camping trip and took ${totalTents} tents. Some of the tents hold ${small} people each, and the rest hold ${big} people each. All of the tents were filled to capacity, and every person slept in a tent. How many of the tents hold ${askedCap} people each?`;

      // STEP 5: Return question data.
      return {
        questionText: questionText,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_809: no valid draw');
  }
};

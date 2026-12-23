import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 804
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [votes: 15,000 difference, ratio: 3:1]
 * - Difficulty factors: [Word problem, system from ratios]
 * - Distractor patterns: [7500, 15000, 22500, 45000]
 * - Constraints: [Integer solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * INTENT: A ballot proposal. "In favor" votes are `ratio` times the "against"
 * votes, and there are `diff` more in-favor votes than against. Solve the
 * system f = ratio*a, f = a + diff for a (votes against).
 *
 * Construction is answer-first: pick `against` as a clean integer, then
 * favor = ratio*against and diff = favor - against are automatically integers
 * (no modulo hack, no float artifacts). ratio in [3,5] guarantees the four
 * options {against, diff, favor, total} = {1, ratio-1, ratio, ratio+1} units
 * of `against` are pairwise distinct for every draw.
 */

export const generator_804 = {
  metadata: {
    id: "804",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1275): it always asked for the votes against and was always a library; math used
    // \( \) instead of $...$ and showed "7,604" inside math with a bare comma; values in the check
    // lacked commas; reasons used "incorrect;" instead of "incorrect because", ended with periods
    // and did not show how each value arises; "in-favor" was a hyphenated compound. Now the
    // proposal varies, it asks for the votes against or in favor, values are typeset with {,},
    // and each reason names its value and the slip.
    const ratio = getRandomInt(3, 5);          // "ratio times as many in favor as against"
    const against = getRandomInt(1500, 6000);  // votes against
    const favor = ratio * against;             // votes in favor
    const diff = favor - against;              // (ratio - 1) * against, the reported difference
    const total = favor + against;             // (ratio + 1) * against, total votes cast
    // Options are 1, ratio - 1, ratio and ratio + 1 times `against`; ratio >= 3 keeps them distinct.

    const proposal = getRandomElement(['a new library', 'a new public park', 'a new bridge', 'a school renovation', 'a new community pool']);
    const askFavor = Math.random() < 0.5;

    const fm = (n: number) => n.toLocaleString('en-US');          // prose and choices
    const fx = (n: number) => fm(n).replace(/,/g, '{,}');         // inside math

    const questionText = `A proposal for ${proposal} was included on an election ballot. A radio show stated that ${ratio} times as many people voted in favor of the proposal as voted against it. A social media post reported that ${fm(diff)} more people voted in favor of the proposal than voted against it. Based on these data, how many people voted ${askFavor ? 'in favor of' : 'against'} the proposal?`;

    const answer = askFavor ? favor : against;
    const optionsData = [
      { text: fm(answer), isCorrect: true, reason: '' },
      { text: fm(diff), isCorrect: false,
        reason: `$${fx(diff)}$ is the reported difference between the number of votes in favor and the number of votes against, not the number of votes ${askFavor ? 'in favor' : 'against'}` },
      { text: fm(total), isCorrect: false,
        reason: `$${fx(total)}$ is the total number of votes, $${fx(favor)} + ${fx(against)}$, not the number of votes ${askFavor ? 'in favor' : 'against'}` },
      askFavor
        ? { text: fm(against), isCorrect: false,
            reason: `$${fx(against)}$ is the value of $a$, the number of people who voted against the proposal, not the number who voted in favor` }
        : { text: fm(favor), isCorrect: false,
            reason: `$${fx(favor)}$ is the value of $f$, the number of people who voted in favor of the proposal, not the number who voted against` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const finish = askFavor
      ? `Substituting $${fx(against)}$ for $a$ in $f = ${ratio}a$ gives $f = ${ratio}(${fx(against)}) = ${fx(favor)}$. So ${fm(favor)} people voted in favor of the proposal.`
      : `So ${fm(against)} people voted against the proposal. As a check, $f = ${ratio}(${fx(against)}) = ${fx(favor)}$, and $${fx(favor)} - ${fx(against)} = ${fx(diff)}$.`;
    const explanation =
      `Choice ${correctOption.letter} is correct. Let $f$ be the number of people who voted in favor of the proposal and $a$ be the number who voted against it. ` +
      `Since $${ratio}$ times as many people voted in favor as voted against, $f = ${ratio}a$. Since $${fx(diff)}$ more people voted in favor than voted against, $f = a + ${fx(diff)}$. ` +
      `Substituting $${ratio}a$ for $f$ in the second equation gives $${ratio}a = a + ${fx(diff)}$. Subtracting $a$ from both sides gives $${ratio - 1}a = ${fx(diff)}$, and dividing both sides by $${ratio - 1}$ gives $a = ${fx(against)}$. ` +
      `${finish} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

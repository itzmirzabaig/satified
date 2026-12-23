import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 912
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total beads: 10,000 (large number), estimated percent: 15% (clean percentage), margin: 2% (clean percentage)]
 * - Difficulty factors: [Converting percentage bounds to actual counts, large number arithmetic]
 * - Distractor patterns: [A=above upper count bound, C=incorrect range calculation, D=below lower count bound]
 * - Constraints: [Must convert % to count correctly: count = (percent/100) * total]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_912 = {
  metadata: {
    id: "912",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // REVIEW FIX: before, one wrong choice was an arbitrary range (15% and 88% of the bounds),
    // the explanation used a numbered list with bullets, "×" and "%" outside math and no
    // reasons in the required format, candies came from a craft store, and it always asked
    // for the items of the given color. Now every wrong choice is a real slip (percents read
    // as counts, margin of error read as a count, margin taken as a percent of the estimate,
    // the wrong group), the explanation is plain typeset sentences, the store fits the item,
    // and it asks for the items of that color or the items not of that color.
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const dec = (pct: number) => (pct / 100).toFixed(2);

    const items = [
      { name: "beads", color: "red", container: "bag", store: "a craft store" },
      { name: "marbles", color: "blue", container: "jar", store: "a toy store" },
      { name: "buttons", color: "white", container: "box", store: "a fabric store" },
      { name: "jelly beans", color: "green", container: "jar", store: "a candy shop" },
    ];
    const item = getRandomElement(items);
    const askNot = Math.random() < 0.5; // ask for the items NOT of the color

    let total = 0, p = 0, e = 0;
    let lowPct = 0, highPct = 0, lowCount = 0, highCount = 0, est = 0, rel = 0;
    let tries = 0;
    do {
      total = getRandomInt(5, 20) * 1000;
      p = getRandomInt(2, 5) * 5;       // 10% to 25% of the given color
      e = getRandomInt(1, 4);           // margin of error in percent
      // Percent range for the asked group.
      lowPct = askNot ? 100 - p - e : p - e;
      highPct = askNot ? 100 - p + e : p + e;
      lowCount = (lowPct * total) / 100;
      highCount = (highPct * total) / 100;
      est = ((askNot ? 100 - p : p) * total) / 100;   // estimated count of the asked group
      rel = (est * e) / 100;                          // margin wrongly taken as e% of the estimate
      tries++;
    } while (tries < 200 && !Number.isInteger(rel));

    const ineq = (a: number, b: number) => `$${fmt(a)} < r < ${fmt(b)}$`;
    const groupWord = askNot ? `${item.name} that are not ${item.color}` : `${item.color} ${item.name}`;
    const otherWord = askNot ? `${item.color} ${item.name}` : `${item.name} that are not ${item.color}`;

    type Opt = { text: string; isCorrect: boolean; reason: string; key: string };
    const correct: Opt = { text: ineq(lowCount, highCount), isCorrect: true, reason: '', key: `${lowCount}-${highCount}` };

    const otherLowPct = 100 - highPct, otherHighPct = 100 - lowPct;
    const pool: Opt[] = [
      {
        text: ineq(lowPct, highPct), isCorrect: false, key: `${lowPct}-${highPct}`,
        reason: `$${lowPct}$ and $${highPct}$ are the bounds of the percent of ${groupWord}, not the number of ${groupWord}; each percent must be multiplied by the $${fmt(total)}$ ${item.name} in the ${item.container}`,
      },
      {
        text: ineq(est - e, est + e), isCorrect: false, key: `${est - e}-${est + e}`,
        reason: `$${fmt(est - e)}$ and $${fmt(est + e)}$ come from subtracting and adding $${e}$ ${item.name} to the estimated count of $${fmt(est)}$, but the margin of error is $${e}\\%$ of all $${fmt(total)}$ ${item.name}, which is $${fmt((e * total) / 100)}$ ${item.name}`,
      },
      {
        text: ineq(est - rel, est + rel), isCorrect: false, key: `${est - rel}-${est + rel}`,
        reason: `$${fmt(est - rel)}$ and $${fmt(est + rel)}$ come from taking $${e}\\%$ of the estimated count of $${fmt(est)}$, but the margin of error is $${e}\\%$ of all $${fmt(total)}$ ${item.name}`,
      },
      {
        text: ineq((otherLowPct * total) / 100, (otherHighPct * total) / 100), isCorrect: false,
        key: `${(otherLowPct * total) / 100}-${(otherHighPct * total) / 100}`,
        reason: `$${fmt((otherLowPct * total) / 100)}$ and $${fmt((otherHighPct * total) / 100)}$ are the plausible bounds for the number of ${otherWord}, not the number of ${groupWord}`,
      },
    ];

    // Pick three wrong choices whose ranges differ from each other and from the answer.
    let wrong: Opt[] = [];
    do {
      wrong = shuffle(pool).slice(0, 3);
    } while (new Set([correct.key, ...wrong.map(o => o.key)]).size !== 4);

    const shuffledOptions = shuffle([correct, ...wrong]).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const pctStep = askNot
      ? `The estimate of $${p}\\%$ with a margin of error of $${e}\\%$ means the actual percent of ${item.color} ${item.name} is plausibly between $${p}\\% - ${e}\\% = ${p - e}\\%$ and $${p}\\% + ${e}\\% = ${p + e}\\%$. So the percent of ${groupWord} is plausibly between $100\\% - ${p + e}\\% = ${lowPct}\\%$ and $100\\% - ${p - e}\\% = ${highPct}\\%$.`
      : `The estimate of $${p}\\%$ with a margin of error of $${e}\\%$ means the actual percent of ${groupWord} is plausibly between $${p}\\% - ${e}\\% = ${lowPct}\\%$ and $${p}\\% + ${e}\\% = ${highPct}\\%$.`;
    const solution = `${pctStep} Since there are $${fmt(total)}$ ${item.name} in the ${item.container}, the number of ${groupWord} is plausibly between $${dec(lowPct)}(${fmt(total)}) = ${fmt(lowCount)}$ and $${dec(highPct)}(${fmt(total)}) = ${fmt(highCount)}$, so the most plausible statement is ${ineq(lowCount, highCount)}.`;

    const rDef = askNot
      ? `If $r$ is the actual number of ${item.name} in the ${item.container} that are not ${item.color}`
      : `If $r$ is the actual number of ${item.color} ${item.name} in the ${item.container}`;

    return {
      questionText: `A ${item.container} containing $${fmt(total)}$ ${item.name} of assorted colors is purchased from ${item.store}. To estimate the percent of ${item.color} ${item.name} in the ${item.container}, a random sample of ${item.name} is selected from the ${item.container}. Based on the sample, the percent of ${item.color} ${item.name} in the ${item.container} is estimated to be $${p}\\%$, with an associated margin of error of $${e}\\%$. ${rDef}, which of the following is most plausible?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

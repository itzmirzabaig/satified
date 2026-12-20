import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 684
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [cups ice cream, bananas, per-cup calcium, per-banana calcium]
 * - Difficulty factors: [Setting up a linear equation, solving for an unknown]
 * - Distractor patterns: [forgot to divide, subtracted only one item of the other
 *   ingredient, ignored the other ingredient]
 * - Constraints: [Clean integer answer built from the answer-first]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 *
 * Model: (cups)(perCup) + (bananas)(perBanana) = total, solve for whichever unit
 * amount is asked. total is built from the answer, so it is an integer every draw.
 */

export const generator_684 = {
  metadata: {
    id: "684",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: before, every draw asked for the calcium in a banana, two wrong choices
    // (answer + one cup's calcium, answer times the number of cups) were built from the
    // answer itself rather than from a slip a student could make with the given numbers,
    // totals of 1,000 or more had no comma, and the ranges allowed up to 15 mg per banana
    // and 400 mg per cup (a medium banana has about 6 mg; a cup of ice cream about
    // 150 to 250 mg). Now either the banana or the cup of ice cream is asked about, and
    // the wrong choices are: forgot to divide, subtracted only one item of the other
    // ingredient, and ignored the other ingredient altogether.
    const fmt = (n: number): string => n.toLocaleString('en-US');
    const mathNum = (n: number): string => fmt(n).replace(/,/g, '{,}');
    const plural = (n: number, one: string, many: string): string => (n === 1 ? one : many);

    const askBanana = Math.random() < 0.5;
    let cups = 0, bananas = 0, perCup = 0, perBanana = 0;
    let correct = 0, forgotDivide = 0, oneOnly = 0, ignoredOther = 0;
    let total = 0;
    for (let tries = 0; tries < 200; tries++) {
      cups = getRandomInt(3, 6);
      bananas = getRandomInt(2, 4);
      if (askBanana) {
        // perCup is a multiple of bananas so every slip below is a whole number.
        const k = getRandomInt(Math.ceil(150 / bananas), Math.floor(250 / bananas));
        perCup = bananas * k;
        perBanana = getRandomInt(4, 8);
        total = cups * perCup + bananas * perBanana;
        correct = perBanana;
        forgotDivide = total - cups * perCup;          // calcium in all the bananas
        oneOnly = (total - perCup) / bananas;           // subtracted only one cup
        ignoredOther = total / bananas;                 // never subtracted the ice cream
      } else {
        // perBanana is a multiple of cups so every slip below is a whole number.
        const choicesB = [4, 5, 6, 7, 8].filter(v => v % cups === 0);
        if (choicesB.length === 0) continue;
        perBanana = choicesB[getRandomInt(0, choicesB.length - 1)];
        perCup = getRandomInt(150, 250);
        total = cups * perCup + bananas * perBanana;
        correct = perCup;
        forgotDivide = total - bananas * perBanana;     // calcium in all the cups
        oneOnly = (total - perBanana) / cups;           // subtracted only one banana
        ignoredOther = total / cups;                    // never subtracted the bananas
      }
      const vals = [correct, forgotDivide, oneOnly, ignoredOther];
      if (vals.every(Number.isInteger) && new Set(vals).size === 4) break;
    }

    const bananaWord = (n: number) => `${n} ${plural(n, 'banana', 'bananas')}`;
    const allBananas = bananas === 2 ? 'both bananas' : `all ${bananas} bananas`;
    const allCups = `all ${cups} cups of ice cream`;

    const optionsData = askBanana
      ? [
          { text: `$${mathNum(correct)}$`, isCorrect: true, reason: '' },
          { text: `$${mathNum(forgotDivide)}$`, isCorrect: false, reason: `${fmt(forgotDivide)} is the calcium in ${allBananas} combined; it still has to be divided by ${bananas} to get the calcium in 1 banana` },
          { text: `$${mathNum(oneOnly)}$`, isCorrect: false, reason: `${fmt(oneOnly)} results from subtracting the calcium in only 1 cup of ice cream, ${fmt(perCup)} mg, instead of the calcium in ${allCups}, before dividing by ${bananas}` },
          { text: `$${mathNum(ignoredOther)}$`, isCorrect: false, reason: `${fmt(ignoredOther)} results from dividing the total calcium by ${bananas} without first subtracting the calcium from the ice cream` }
        ]
      : [
          { text: `$${mathNum(correct)}$`, isCorrect: true, reason: '' },
          { text: `$${mathNum(forgotDivide)}$`, isCorrect: false, reason: `${fmt(forgotDivide)} is the calcium in ${allCups} combined; it still has to be divided by ${cups} to get the calcium in 1 cup` },
          { text: `$${mathNum(oneOnly)}$`, isCorrect: false, reason: `${fmt(oneOnly)} results from subtracting the calcium in only 1 banana, ${perBanana} mg, instead of the calcium in ${allBananas}, before dividing by ${cups}` },
          { text: `$${mathNum(ignoredOther)}$`, isCorrect: false, reason: `${fmt(ignoredOther)} results from dividing the total calcium by ${cups} without first subtracting the calcium from the bananas` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const intro = `A batch of banana milkshakes is made from ${cups} cups of ice cream and ${bananaWord(bananas)}, and it contains ${fmt(total)} milligrams (mg) of calcium in total.`;
    const questionText = askBanana
      ? `${intro} Each cup of the ice cream used contains ${fmt(perCup)} mg of calcium, and each banana contains the same amount of calcium. How much calcium, in mg, is in 1 banana?`
      : `${intro} Each banana used contains ${perBanana} mg of calcium, and each cup of the ice cream contains the same amount of calcium. How much calcium, in mg, is in 1 cup of the ice cream?`;

    const solution = askBanana
      ? `Let $b$ be the calcium, in mg, in 1 banana. The total calcium gives the equation $${cups}(${mathNum(perCup)})+${bananas}b=${mathNum(total)}$. The ice cream provides $${cups}(${mathNum(perCup)})=${mathNum(cups * perCup)}$ mg, so $${mathNum(cups * perCup)}+${bananas}b=${mathNum(total)}$. Subtracting $${mathNum(cups * perCup)}$ from both sides gives $${bananas}b=${mathNum(forgotDivide)}$, and dividing both sides by $${bananas}$ gives $b=${mathNum(correct)}$. So 1 banana contains ${fmt(correct)} mg of calcium.`
      : `Let $c$ be the calcium, in mg, in 1 cup of the ice cream. The total calcium gives the equation $${cups}c+${bananas}(${perBanana})=${mathNum(total)}$. The bananas provide $${bananas}(${perBanana})=${bananas * perBanana}$ mg, so $${cups}c+${bananas * perBanana}=${mathNum(total)}$. Subtracting $${bananas * perBanana}$ from both sides gives $${cups}c=${mathNum(forgotDivide)}$, and dividing both sides by $${cups}$ gives $c=${mathNum(correct)}$. So 1 cup of the ice cream contains ${fmt(correct)} mg of calcium.`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(opt => `Choice ${opt.letter} is incorrect because ${opt.reason}.`).join(' ')}`
    };
  }
};

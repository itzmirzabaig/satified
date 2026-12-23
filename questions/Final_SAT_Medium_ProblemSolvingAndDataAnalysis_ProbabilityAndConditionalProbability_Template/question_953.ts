import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 953
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [total 300-400, two given probabilities in hundredths]
 * - Difficulty factors: [Probability complement rule, decimal to count conversion]
 * - Distractor patterns: [missing probability read as a count, another theater's count,
 *   customers NOT in the asked theater]
 * - Constraints: [Probabilities must sum to 1, every count must be a whole number]
 * - Question type: [Word Problem->Multiple Choice Text]
 * - Figure generation: [No figure needed]
 *
 * FIX NOTES: before, the total and probabilities were independent, so the count
 * (e.g. 0.39 x 308 = 120.12) was Math.round-ed yet shown as exact "= 120". Now the
 * total is drawn so that total x p is a whole number for every probability. The
 * asked theater was always C; now it is A, B or C. Reasons now name their values.
 */

export const generator_953 = {
  metadata: {
    id: "953",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const names = ['A', 'B', 'C'];

    // STEP 1: probabilities in hundredths (integers) and a total that makes every
    // count exact: total * p / 100 must be a whole number for all three.
    let total = 0;
    let pInt: number[] = [];
    let counts: number[] = [];
    let target = 0;
    let ansCount = 0;
    let candidates: { value: number; reason: string }[] = [];
    // Totals that each allow many probability triples (drawn first so the total
    // is not almost always 300 or 400).
    const totals = [300, 320, 325, 340, 350, 360, 375, 380, 400];
    let tries = 0;
    do {
      tries++;
      counts = []; // cleared so a skipped draw can never end the loop with stale values
      if (tries % 50 === 1) total = totals[getRandomInt(0, totals.length - 1)];
      const p1 = getRandomInt(35, 50);
      const p2 = getRandomInt(20, 30);
      const p3 = 100 - p1 - p2;
      pInt = shuffle([p1, p2, p3]);
      if (pInt.some(p => (total * p) % 100 !== 0)) continue;
      counts = pInt.map(p => (total * p) / 100);
      target = getRandomInt(0, 2);
      ansCount = counts[target];
      const others = [0, 1, 2].filter(i => i !== target);
      const pT = (pInt[target] / 100).toString();
      candidates = [
        { value: pInt[target], reason: `${pInt[target]} is the probability ${pT} written as a whole number, not the number of customers in theater ${names[target]}` },
        { value: counts[others[0]], reason: `${counts[others[0]]} is the number of customers in theater ${names[others[0]]}, not theater ${names[target]}` },
        { value: counts[others[1]], reason: `${counts[others[1]]} is the number of customers in theater ${names[others[1]]}, not theater ${names[target]}` },
        { value: total - ansCount, reason: `${total - ansCount} is the number of customers in theaters ${names[others[0]]} and ${names[others[1]]} combined, found by multiplying ${total} by the sum of the two given probabilities instead of by 1 minus that sum` }
      ];
    } while (
      tries < 2000 &&
      (counts.length === 0 || new Set([ansCount, ...candidates.map(c => c.value)]).size !== 5)
    );

    const others = [0, 1, 2].filter(i => i !== target);
    const fmtP = (p: number) => (p / 100).toString();
    const pA = fmtP(pInt[others[0]]);
    const pB = fmtP(pInt[others[1]]);
    const pT = fmtP(pInt[target]);

    // STEP 2: three of the four real slips, all distinct by value.
    const chosen = shuffle(candidates).slice(0, 3);
    const optionsData = [
      { text: ansCount.toString(), isCorrect: true, reason: '' },
      ...chosen.map(c => ({ text: c.value.toString(), isCorrect: false, reason: c.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `At a movie theater, there are a total of ${total} customers. Each customer is located in either theater A, theater B, or theater C. If one of these customers is selected at random, the probability of selecting a customer who is located in theater ${names[others[0]]} is ${pA}, and the probability of selecting a customer who is located in theater ${names[others[1]]} is ${pB}. How many customers are located in theater ${names[target]}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: ansCount.toString(),
      explanation: `Choice ${correctLetter} is correct. Since every customer is in exactly one of the three theaters, the three probabilities must sum to 1. So the probability of selecting a customer in theater ${names[target]} is $1 - ${pA} - ${pB} = ${pT}$. Therefore, the number of customers in theater ${names[target]} is $${pT} \\times ${total} = ${ansCount}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

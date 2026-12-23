import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 900
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 1000, percentage: 78%]
 * - Difficulty factors: [Distinguishing between sample statistics and population parameters,
 *   Understanding sampling variability across repeated samples,
 *   Recognizing external validity limits (different cities)]
 * - Distractor patterns: [II only (accepts sampling variability but misses other issues),
 *   I and II only (accepts population estimate and sample stability),
 *   I and III only (accepts population estimate and external validity)]
 * - Constraints: [Sample size must be large (500-2000),
 *   Percentage must be realistic (60-85% range for environmental questions),
 *   City context must be maintained]
 * - Question type: [Conceptual - No figure, Multiple choice text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_900 = {
  metadata: {
    id: "900",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Medium"
  },
  
  // Fixed (Q1371): the statements were numbered 1, 2, 3 while the choices named I, II and III;
  // the answer was always "None"; the percentage of the sample was often not a whole number of
  // adults (78% of 1,234); the wrong-choice reasons named no values; "satisfied with the noise
  // pollution levels" read oddly; numbers were untypeset with no comma on 1,000+; and the
  // statements ran on in one line. Now the statements are labeled I, II and III on their own
  // lines, the sample size makes the percentage a whole number of adults, each statement is
  // either a fact about the sample (must be true) or a claim about all adults, another sample, or
  // another city (need not be true), so the correct choice varies, and each wrong choice names
  // the statement it gets wrong and why.
  generate: (): QuestionData => {
    const topics = [
      "quality of the air",
      "cleanliness of the streets",
      "number of public parks",
      "quality of the drinking water",
      "trash collection service",
      "public bus service"
    ];
    const topic = getRandomElement(topics);

    // Percentage satisfied, and a sample size that makes it a whole number of adults.
    const pct = getRandomInt(60, 85);
    const sizes: number[] = [];
    for (let k = 500; k <= 2000; k++) if ((k * pct) % 100 === 0) sizes.push(k);
    const n = getRandomElement(sizes);
    const count = (n * pct) / 100;
    // Commas for 1,000+ inside math.
    const m = (v: number) => v.toLocaleString('en-US').replace(/,/g, '{,}');

    type Stmt = { must: boolean; text: string; full: (r: string) => string; short: string };
    const sampleCount: Stmt = {
      must: true,
      text: `Of the adults surveyed, $${m(count)}$ responded that they were satisfied with the ${topic} in the city.`,
      full: r => `Statement ${r} must be true: $${pct}\\%$ of $${m(n)}$ is $\\dfrac{${pct}}{100} \\times ${m(n)} = ${m(count)}$, so $${m(count)}$ of the adults surveyed responded that they were satisfied.`,
      short: `$${pct}\\%$ of $${m(n)}$ is $${m(count)}$`
    };
    const sampleHalf: Stmt = {
      must: true,
      text: `More than half of the adults surveyed responded that they were satisfied with the ${topic} in the city.`,
      full: r => `Statement ${r} must be true: $${pct}\\%$ is greater than $50\\%$, so more than half of the adults surveyed responded that they were satisfied.`,
      short: `$${pct}\\%$ is greater than $50\\%$`
    };
    const population: Stmt = {
      must: false,
      text: `Of all adults in the city, $${pct}\\%$ are satisfied with the ${topic} in the city.`,
      full: r => `Statement ${r} need not be true: the $${pct}\\%$ describes only the $${m(n)}$ adults who were surveyed. It is an estimate of the percentage of all adults in the city who are satisfied, and that percentage may be somewhat higher or lower.`,
      short: `the sample's $${pct}\\%$ is only an estimate of the percentage for all adults in the city`
    };
    const repeat: Stmt = {
      must: false,
      text: `If another $${m(n)}$ adults selected at random from the city were surveyed, $${pct}\\%$ of them would report that they are satisfied with the ${topic} in the city.`,
      full: r => `Statement ${r} need not be true: random samples of the same size usually give somewhat different percentages, so another sample of $${m(n)}$ adults from the city might not give exactly $${pct}\\%$.`,
      short: `another random sample from the city could give a somewhat different percentage`
    };
    const otherCity: Stmt = {
      must: false,
      text: `If $${m(n)}$ adults selected at random from a different city were surveyed, $${pct}\\%$ of them would report that they are satisfied with the ${topic} in their own city.`,
      full: r => `Statement ${r} need not be true: the survey sampled adults from only one city, so its results cannot be generalized to a different city, where conditions and opinions may be quite different.`,
      short: `the survey sampled only one city, so its results cannot be generalized to a different city`
    };

    // 0, 1 or 2 of the three statements must be true, in random positions.
    const numTrue = getRandomElement([0, 0, 1, 1, 2]);
    const stmts: Stmt[] = shuffle([
      ...shuffle([sampleCount, sampleHalf]).slice(0, numTrue),
      ...shuffle([population, repeat, otherCity]).slice(0, 3 - numTrue)
    ]);
    const romans = ["I", "II", "III"];
    const truth = stmts.map(s => s.must);

    // All eight answer sets in the usual SAT wording.
    const allSets = [
      { text: "None", set: [false, false, false] },
      { text: "I only", set: [true, false, false] },
      { text: "II only", set: [false, true, false] },
      { text: "III only", set: [false, false, true] },
      { text: "I and II only", set: [true, true, false] },
      { text: "I and III only", set: [true, false, true] },
      { text: "II and III only", set: [false, true, true] },
      { text: "I, II, and III", set: [true, true, true] }
    ];
    const key = (set: boolean[]) => set.map(v => (v ? 1 : 0)).join('');
    const correctSet = allSets.find(c => key(c.set) === key(truth))!;
    const wrongSets = shuffle(allSets.filter(c => c !== correctSet)).slice(0, 3);
    // Keep the chosen four in the usual SAT order.
    const chosen = allSets.filter(c => c === correctSet || wrongSets.includes(c));

    const optionsData = chosen.map(c => {
      const isCorrect = c === correctSet;
      const parts: string[] = [];
      c.set.forEach((pick, i) => {
        if (pick && !truth[i]) parts.push(`includes statement ${romans[i]}, which need not be true because ${stmts[i].short}`);
        if (!pick && truth[i]) parts.push(`leaves out statement ${romans[i]}, which must be true because ${stmts[i].short}`);
      });
      return { text: c.text, isCorrect, reason: isCorrect ? '' : `it ${parts.join(', and it ')}` };
    });

    const letteredOptions = optionsData.map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = letteredOptions.find(o => o.isCorrect)!;
    const incorrectOptions = letteredOptions.filter(o => !o.isCorrect);

    const trueRomans = romans.filter((_, i) => truth[i]);
    const conclusion =
      numTrue === 0 ? `none of the statements must be true` :
      numTrue === 1 ? `only statement ${trueRomans[0]} must be true` :
      `only statements ${trueRomans[0]} and ${trueRomans[1]} must be true`;

    const explanation = `Choice ${correctOption.letter} is correct. ` +
      stmts.map((s, i) => s.full(romans[i])).join(' ') + ` Therefore, ${conclusion}. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `A polling agency recently surveyed $${m(n)}$ adults who were selected at random ` +
        `from a large city and asked each of the adults, "Are you satisfied with the ${topic} in the city?" ` +
        `Of those surveyed, $${pct}\\%$ responded that they were satisfied with the ${topic} in the city. ` +
        `Based on the results of the survey, which of the following statements must be true?\n` +
        stmts.map((s, i) => `${romans[i]}. ${s.text}`).join('\n'),
      figureCode: null,
      options: letteredOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

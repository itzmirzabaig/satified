import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 911
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [mean: 4.5 (single decimal), margin of error: 0.5 (simple decimal)]
 * - Difficulty factors: [Understanding confidence intervals, margin of error interpretation]
 * - Distractor patterns: [A=apply to individuals not population mean, B=assume exact mean is most likely, C=exclude values beyond margin]
 * - Constraints: [Must preserve confidence interval concept, proper interpretation of "plausible" vs "certain"]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_911 = {
  metadata: {
    id: "911",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // REVIEW FIX: before, the stem was always about visitors' distances, "1 miles" could
    // appear, one wrong choice used an arbitrary value (lower bound minus 1), and the
    // explanation lumped all wrong choices together with no reason naming a value. Now the
    // context varies, it asks for the best conclusion or the plausible interval, units agree
    // in number, and each wrong choice is a real misreading with its own reason.

    // Values are kept on a grid of 0.25 so every bound and half margin is exact.
    const num = (v: number) => `${Math.round(v * 100) / 100}`;

    type Ctx = {
      intro: string;          // who was sampled and what was asked
      means: number[];        // possible sample means
      margins: number[];      // possible margins of error
      unit: [string, string]; // singular, plural
      meanOf: string;         // "the mean distance hiked by all visitors to the park"
      allBetween: (lo: string, hi: string) => string;
      mostExactly: (m: string) => string;
      groupAll: string;       // "all visitors to the park"
    };

    const hikeUnit = getRandomElement<[string, string]>([["mile", "miles"], ["kilometer", "kilometers"]]);
    const contexts: Ctx[] = [
      {
        intro: `A park ranger asked a random sample of visitors to a state park how far they hiked during their visit.`,
        means: [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8],
        margins: [0.5, 1, 1.5],
        unit: hikeUnit,
        meanOf: `the mean distance hiked by all visitors to the park`,
        allBetween: (lo, hi) => `all visitors to the park hiked between ${lo} and ${hi}`,
        mostExactly: (m) => `most visitors to the park hiked exactly ${m}`,
        groupAll: `all visitors to the park`,
      },
      {
        intro: `A researcher asked a random sample of students at a large high school how many hours of sleep they get on a typical school night.`,
        means: [6, 6.5, 7, 7.5],
        margins: [0.5, 1],
        unit: ["hour", "hours"],
        meanOf: `the mean number of hours of sleep on a typical school night for all students at the school`,
        allBetween: (lo, hi) => `every student at the school gets between ${lo} and ${hi} of sleep on a typical school night`,
        mostExactly: (m) => `most students at the school get exactly ${m} of sleep on a typical school night`,
        groupAll: `all students at the school`,
      },
      {
        intro: `A city planner asked a random sample of adults who work in a certain city how many minutes their commute to work takes.`,
        means: [20, 22, 24, 25, 26, 28, 30, 32, 35, 38, 40],
        margins: [2, 4, 6],
        unit: ["minute", "minutes"],
        meanOf: `the mean commute time for all adults who work in the city`,
        allBetween: (lo, hi) => `every adult who works in the city has a commute between ${lo} and ${hi}`,
        mostExactly: (m) => `most adults who work in the city have a commute of exactly ${m}`,
        groupAll: `all adults who work in the city`,
      },
      {
        intro: `A librarian asked a random sample of members of a public library how many books they read last year.`,
        means: [8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20],
        margins: [2, 4],
        unit: ["book", "books"],
        meanOf: `the mean number of books read last year by all members of the library`,
        allBetween: (lo, hi) => `every member of the library read between ${lo} and ${hi} last year`,
        mostExactly: (m) => `most members of the library read exactly ${m} last year`,
        groupAll: `all members of the library`,
      },
    ];
    const ctx = getRandomElement(contexts);

    const m = getRandomElement(ctx.means);
    const e = getRandomElement(ctx.margins);
    const lo = m - e;
    const hi = m + e;
    const u = (v: number) => (v === 1 ? ctx.unit[0] : ctx.unit[1]);
    const q = (v: number) => `$${num(v)}$ ${u(v)}`;          // number with its unit
    const qBare = (v: number) => `$${num(v)}$`;              // number alone

    const askConclusion = Math.random() < 0.5;

    const solution = `A margin of error describes how far the population mean may plausibly be from the sample mean. Since the sample mean is ${q(m)} and the margin of error is ${q(e)}, it is plausible that ${ctx.meanOf} is between $${num(m)} - ${num(e)} = ${num(lo)}$ and $${num(m)} + ${num(e)} = ${num(hi)}$ ${u(hi)}. This interval is about the mean of the whole group, not about the values for individual people.`;

    type Opt = { text: string; isCorrect: boolean; reason: string };
    let correct: Opt;
    let pool: Opt[];
    let questionText: string;

    if (askConclusion) {
      correct = {
        text: `It is plausible that ${ctx.meanOf} is between ${qBare(lo)} and ${q(hi)}.`,
        isCorrect: true, reason: '',
      };
      pool = [
        {
          text: `It is likely that ${ctx.allBetween(qBare(lo), q(hi))}.`, isCorrect: false,
          reason: `the interval from $${num(lo)}$ to $${num(hi)}$ is a plausible range for the mean of ${ctx.groupAll}, not for each individual value, and individual values can be less than $${num(lo)}$ or greater than $${num(hi)}$`,
        },
        {
          text: `It is likely that ${ctx.mostExactly(q(m))}.`, isCorrect: false,
          reason: `$${num(m)}$ is the sample mean, and a mean does not tell how many individuals have that exact value`,
        },
        {
          text: `It is certain that ${ctx.meanOf} is exactly ${q(m)}.`, isCorrect: false,
          reason: `$${num(m)}$ is only an estimate from a sample, and the margin of error of $${num(e)}$ means the mean of ${ctx.groupAll} could plausibly be any value from $${num(lo)}$ to $${num(hi)}$`,
        },
      ];
      questionText = `${ctx.intro} Based on the responses, the sample mean was ${q(m)}, with an associated margin of error of ${q(e)}. Which of the following is the best conclusion from these data?`;
    } else {
      const between = (a: number, b: number) => `Between ${qBare(a)} and ${q(b)}`;
      correct = { text: between(lo, hi), isCorrect: true, reason: '' };
      pool = [
        {
          text: between(m, hi), isCorrect: false,
          reason: `this interval only adds the margin of error to $${num(m)}$, but the plausible values also extend $${num(e)}$ less than $${num(m)}$, down to $${num(lo)}$`,
        },
        {
          text: between(lo, m), isCorrect: false,
          reason: `this interval only subtracts the margin of error from $${num(m)}$, but the plausible values also extend $${num(e)}$ greater than $${num(m)}$, up to $${num(hi)}$`,
        },
        {
          text: between(m - e / 2, m + e / 2), isCorrect: false,
          reason: `$${num(m - e / 2)}$ and $${num(m + e / 2)}$ come from treating $${num(e)}$ as the whole width of the interval and splitting it in half, but the margin of error is the distance on each side of $${num(m)}$`,
        },
      ];
      questionText = `${ctx.intro} Based on the responses, the sample mean was ${q(m)}, with an associated margin of error of ${q(e)}. Which of the following is the most plausible range of values for ${ctx.meanOf}?`;
    }

    // Each pool has exactly three wrong choices, all distinct from each other and the answer.
    // (A sub-interval such as "between m and m + e" is not offered as a wrong conclusion,
    // since it is still plausible and would make two statements true.)
    const wrong = pool;
    const optionsData: Opt[] = [correct, ...wrong];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

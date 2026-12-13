import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1376
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [yes: 28%, no: 70% (doesn't sum to 100% - implies "don't know/no opinion" or rounding)]
 * - Difficulty factors: [Understanding voluntary response bias, non-random sampling]
 * - Distractor patterns: [A=percentages don't sum (mathematically wrong reason), B=not random sample (correct), C=expects 50/50 split, D=time constraint]
 * - Constraints: [Voluntary response poll, specific media audience, self-selection bias]
 * - Question type: [Conceptual - No figure needed]
 * - Figure generation: [None]
 */

export const generator_1376 = {
  metadata: {
    id: "1376",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Fixed: yes and no were drawn independently, so they could add to more than 100%
    // (39% and 63%). Now yes + no is always between 90% and 99%, like the original 28% and 70%,
    // and the rest is the share who gave neither answer.
    const yesPercent = getRandomInt(20, 45);
    const noPercent = 100 - yesPercent - getRandomInt(1, 10);
    const otherPercent = 100 - yesPercent - noPercent;

    // Fixed: media type and show type were drawn separately ("a US radio talk weekend
    // roundtable" whose host invited "viewers"). Each show now carries its own audience word.
    const shows = [
      { name: "cable news political talk show", audience: "viewers", access: "cable television" },
      { name: "network evening news broadcast", audience: "viewers", access: "television" },
      { name: "radio talk show", audience: "listeners", access: "radio" },
      { name: "streaming news program", audience: "viewers", access: "a streaming service" },
      { name: "weekend radio roundtable", audience: "listeners", access: "radio" }
    ];
    const show = getRandomElement(shows);

    const topics = [
      "the new federal infrastructure policy",
      "the proposed education reform bill",
      "the recent tax legislation",
      "the new environmental regulations",
      "the healthcare policy changes"
    ];
    const topic = getRandomElement(topics);

    const timing = ["Near the end", "During the middle", "At the beginning"];
    const time = getRandomElement(timing);

    // STEP 2: Create options with tracking
    const optionsData = [
      {
        text: "The percentages do not add up to 100%, so any possible conclusions from the poll are invalid.",
        isCorrect: false,
        reason: `the ${yesPercent}% and ${noPercent}% add to ${100 - otherPercent}%, and the other ${otherPercent}% can simply be respondents who gave neither answer, so the total alone does not make the poll invalid`
      },
      {
        text: "Those who responded to the poll were not a random sample of the population of the United States.",
        isCorrect: true,
        reason: ""
      },
      {
        text: "There were not 50% \"Yes\" responses and 50% \"No\" responses.",
        isCorrect: false,
        reason: `the split of ${yesPercent}% and ${noPercent}% says nothing about how respondents were chosen, and a representative poll can show any split, not only 50% and 50%`
      },
      {
        text: `The show did not allow ${show.audience} enough time to respond to the poll.`,
        isCorrect: false,
        reason: `even with unlimited time to respond, the respondents would still be only ${show.audience} of this show who chose to answer, so the amount of time does not explain why the results are not representative`
      }
    ];

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Return question data
    // Fixed: the explanation used to begin "Choice B is correct. the poll relied ..." (a lowercase
    // sentence copied from the reason); it now gives the full reasoning directly.
    return {
      questionText: `${time} of a US ${show.name}, the host invited ${show.audience} to respond to a poll on the show's website that asked, "Do you support ${topic} discussed during the show?" At the end of the show, the host reported that ${yesPercent}% responded "Yes," and ${noPercent}% responded "No." Which of the following best explains why the results are unlikely to represent the sentiments of the population of the United States?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctLetter} is correct. For the results of a poll to represent an entire population, the respondents must be a representative sample of that population, which is usually achieved by selecting them at random. The people who answered this poll had access to ${show.access} and the internet, chose to follow this particular show, and then chose to respond. These self-selected respondents were not randomly selected from the population of the United States, so their opinions are unlikely to match the opinions of the whole country. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1372
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 20, mean: 2.4]
 * - Difficulty factors: [Recognizing sampling bias - location-based selection]
 * - Distractor patterns: [A=accepts sample statistic as population parameter, B=blames sample size, C=identifies bias (correct), D=claims no bias]
 * - Constraints: [Convenience sample at playground creates bias toward families with children]
 * - Question type: [Conceptual - No figure needed]
 * - Figure generation: [None]
 *
 * Fix (review): every topic received the same 1.2 to 3.2 value, so "mean
 * monthly spending on children's activities was 2.4" made no sense, and the
 * pets topic had no link to the children bias the explanation relied on; the
 * explanation opened with a lowercase fragment ("families at a pediatrician's
 * office waiting room are ...") and used "location-based"; the reasons did not
 * name the values. Now each topic is tied to having children and has its own
 * realistic value, the explanation is full sentences, and each reason names the
 * sample size, location or value involved.
 */

export const generator_1372 = {
  metadata: {
    id: "1372",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const sampleSize = getRandomInt(15, 30);

    const location = getRandomElement([
      "a playground",
      "a children's museum",
      "a pediatrician's office",
      "an elementary school during afternoon pickup",
      "a toy store"
    ]);

    // Each topic depends on whether a household has children, and has a value
    // that fits it.
    const topicData = getRandomElement([
      { topic: "mean number of children per household", value: (getRandomInt(12, 32) / 10).toFixed(1) },
      { topic: "mean number of children's books per household", value: `${getRandomInt(18, 60)}` },
      { topic: "mean number of bedrooms per household", value: (getRandomInt(24, 40) / 10).toFixed(1) },
      { topic: "mean amount spent on child care per household each month", value: `\\$${getRandomInt(25, 90) * 10}` }
    ]);
    const topic = topicData.topic;
    const val = topicData.value;

    const optionsData = [
      {
        text: `The ${topic} in the community is ${val}.`,
        isCorrect: false,
        reason: `${val} is the mean for the ${sampleSize} families surveyed at ${location}, and those families are more likely to have children than households in the community as a whole, so the sample mean cannot be assumed to equal the community mean`
      },
      {
        text: `A determination about the ${topic} in the community should not be made because the sample size is too small.`,
        isCorrect: false,
        reason: `the main problem is not the sample size of ${sampleSize}; even a much larger sample taken at ${location} would still overrepresent households with children`
      },
      {
        text: `The sampling method is flawed and may produce a biased estimate of the ${topic} in the community.`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `The sampling method is not flawed and is likely to produce an unbiased estimate of the ${topic} in the community.`,
        isCorrect: false,
        reason: `surveying only families at ${location} leaves out most households without children, so the sample is not representative of the community`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `To determine the ${topic} in a community, a researcher surveyed ${sampleSize} families at ${location}. For the ${sampleSize} families surveyed, the ${topic} was ${val}. Which of the following statements must be true?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. To use a sample statistic to estimate a value for a population, the sample must be representative of the population, which is best achieved by selecting the sample at random from the whole population. The researcher surveyed only families at ${location}, and families there are much more likely to have children than households in the community as a whole. Because the ${topic} depends on whether a household has children, this sampling method is flawed and may produce a biased estimate for the community. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

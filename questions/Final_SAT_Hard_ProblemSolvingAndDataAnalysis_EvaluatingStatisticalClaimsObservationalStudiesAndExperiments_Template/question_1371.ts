import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1371
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 40, positive responses: 32 (80%)]
 * - Difficulty factors: [Understanding sampling vs population, generalization limits]
 * - Distractor patterns: [A=sample only, C=all students (over-generalization), D=county (geographic over-generalization)]
 * - Constraints: [Random sample from specific grade at specific school]
 * - Question type: [Conceptual - No figure needed]
 * - Figure generation: [None]
 *
 * Fix (review): the sample-only reason read "because represents the sample
 * only" (no subject); grades were hyphenated ("sixth-grade students") and one
 * topic was "after-school programs"; "technology use in classrooms were" broke
 * subject verb agreement; the explanation quoted fragments of the stem. Now each
 * topic carries its own verb and adjective, grades read "students in the sixth
 * grade", and every reason is a full clause naming the group involved.
 */

export const generator_1371 = {
  metadata: {
    id: "1371",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const sampleSize = getRandomInt(30, 60);
    const percentPositive = getRandomInt(60, 90);
    const positiveResponses = Math.round(sampleSize * percentPositive / 100);

    const grade = getRandomElement(["fourth", "fifth", "sixth", "seventh", "eighth"]);
    const gradeGroup = `students in the ${grade} grade`;

    const topicData = getRandomElement([
      { topic: "morning announcements", verb: "were", adjs: ["helpful", "useful", "informative"] },
      { topic: "lunch menu options", verb: "were", adjs: ["satisfactory", "appealing", "healthy"] },
      { topic: "school library services", verb: "were", adjs: ["helpful", "useful", "satisfactory"] },
      { topic: "programs offered after school", verb: "were", adjs: ["enjoyable", "beneficial", "worthwhile"] },
      { topic: "use of tablets in classrooms", verb: "was", adjs: ["helpful", "beneficial", "useful"] }
    ]);
    const adjective = getRandomElement(topicData.adjs);

    const optionsData = [
      {
        text: `The ${sampleSize} students who were surveyed`,
        isCorrect: false,
        reason: `the ${sampleSize} students who were surveyed are only the sample, and since they were selected at random, the results can be applied to the larger group they were drawn from`
      },
      {
        text: `All ${gradeGroup} at the school`,
        isCorrect: true,
        reason: ''
      },
      {
        text: "All students at the school",
        isCorrect: false,
        reason: `the sample included only ${gradeGroup}, so students in other grades at the school had no chance of being selected`
      },
      {
        text: `All ${gradeGroup} in the county in which the school is located`,
        isCorrect: false,
        reason: `the sample was drawn from only one school, so ${gradeGroup} at other schools in the county had no chance of being selected`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A sample of ${sampleSize} ${gradeGroup} was selected at random from a certain school. The ${sampleSize} students completed a survey about the ${topicData.topic}, and ${positiveResponses} of them said the ${topicData.topic} ${topicData.verb} ${adjective}. Which of the following is the largest population to which the results of the survey can be applied?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Results from a random sample can be applied to the population the sample was selected from, but not to any larger group. The ${sampleSize} students were selected at random from the ${gradeGroup} at one school, so the largest population to which the results can be applied is all ${gradeGroup} at that school. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1373
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [tree age: specific value, years of treatment: consecutive years]
 * - Difficulty factors: [Understanding experimental scope - randomly selected from specific age group in specific location]
 * - Distractor patterns: [A=sample only, B=wrong age group, C=geographic over-generalization, D=correct specific group]
 * - Constraints: [Random assignment to groups within specific age cohort from specific habitat]
 * - Question type: [Conceptual - No figure needed]
 * - Figure generation: [None]
 *
 * Fix (review): plurals were built by adding "s" ("eucalyptuss"); the article
 * was fixed at "a" ("a ecologist"); the stem said "Each group was subjected to
 * different watering patterns", so the groups did not clearly differ; one wrong
 * choice was the answer age plus 3 years, an arbitrary offset; the sample-only
 * reason read "because since ...". Now tree names are stored as plurals, the
 * article matches the word, the groups receive different treatments, the age
 * distractor is all trees of every age in the area (a real over-generalization),
 * and every reason is a full clause naming the group involved.
 */

export const generator_1373 = {
  metadata: {
    id: "1373",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const treeAge = getRandomInt(5, 25);
    const studyDuration = getRandomInt(2, 5);
    const sampleSize = getRandomInt(4, 15) * 10;

    const place = getRandomElement([
      { country: "South Africa", trees: "baobab trees", area: "nature reserve" },
      { country: "Brazil", trees: "rubber trees", area: "rainforest reserve" },
      { country: "Australia", trees: "eucalyptus trees", area: "national park" },
      { country: "Canada", trees: "sugar maple trees", area: "provincial forest" }
    ]);

    const design = getRandomElement([
      { sentence: "The two groups were watered on different schedules", outcome: "growth rates" },
      { sentence: "The two groups received different amounts of fertilizer", outcome: "heights" },
      { sentence: "The two groups were pruned using different methods", outcome: "leaf density" }
    ]);

    const professional = getRandomElement(["scientist", "forestry researcher", "ecologist", "botanist"]);
    const article = /^[aeiou]/i.test(professional) ? 'an' : 'a';

    const optionsData = [
      {
        text: `Only the ${sampleSize} ${place.trees} that were selected`,
        isCorrect: false,
        reason: `the ${sampleSize} selected trees are only the sample, and since they were selected at random, the results can be applied to the population they were drawn from`
      },
      {
        text: `All the ${place.trees} in this ${place.area}`,
        isCorrect: false,
        reason: `the trees were selected only from ${place.trees} that were ${treeAge} years old, so trees of other ages in the ${place.area} had no chance of being selected`
      },
      {
        text: `All the ${place.trees} that were ${treeAge} years old in ${place.country}`,
        isCorrect: false,
        reason: `the trees were selected from only one ${place.area}, so ${place.trees} in other parts of ${place.country} had no chance of being selected`
      },
      {
        text: `All the ${place.trees} that were ${treeAge} years old in this ${place.area}`,
        isCorrect: true,
        reason: ''
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In a certain ${place.area} in ${place.country}, ${article} ${professional} randomly selected ${sampleSize} of the ${place.trees} that were ${treeAge} years old and randomly assigned them to two groups. ${design.sentence} for ${studyDuration} consecutive years, and the ${professional} compared the ${design.outcome} of the trees in the two groups. Based on the design of the study, what is the largest group to which the results can be applied?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. When a study uses a randomly selected sample, the largest group to which the results can be applied is the population from which the sample was selected. The ${professional} randomly selected the trees from the ${place.trees} that were ${treeAge} years old in one ${place.area}. Therefore, the largest group to which the results can be applied is all the ${place.trees} that were ${treeAge} years old in this ${place.area}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

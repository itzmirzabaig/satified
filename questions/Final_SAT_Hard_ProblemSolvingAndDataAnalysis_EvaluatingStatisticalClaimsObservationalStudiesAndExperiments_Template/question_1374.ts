import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1374
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 35]
 * - Difficulty factors: [Understanding scope of random sample from specific school]
 * - Distractor patterns: [A=sample only, C=city (too broad), D=all students (includes non-middle school)]
 * - Constraints: [Random sample from one middle school in large city]
 * - Question type: [Conceptual - No figure needed]
 * - Figure generation: [None]
 */

export const generator_1374 = {
  metadata: {
    id: "1374",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    const sampleSize = getRandomInt(25, 50);

    // Fixed: "A education researcher" (wrong a/an); each professional now carries its article.
    const professionals = [
      { name: "psychologist", article: "A" },
      { name: "education researcher", article: "An" },
      { name: "cognitive scientist", article: "A" },
      { name: "learning specialist", article: "A" }
    ];
    const professional = getRandomElement(professionals);

    // Fixed: the stem used to split the activity into words and printed broken grammar such as
    // "students who participating the a peer tutoring program", and the skill phrase gave
    // "increases students' solving linear equations". Each intervention now stores full phrases,
    // plus the school levels where it makes sense (no linear equations in elementary school).
    const interventions = [
      { activity: "playing a certain educational game", did: "played the game", skill: "ability to add fractions", improvement: "accuracy when adding fractions", levels: ["elementary school", "middle school"] },
      { activity: "using a certain interactive math app", did: "used the app", skill: "ability to solve linear equations", improvement: "speed in solving linear equations", levels: ["middle school", "high school"] },
      { activity: "participating in a peer tutoring program", did: "participated in the program", skill: "reading comprehension", improvement: "reading assessment scores", levels: ["elementary school", "middle school", "high school"] },
      { activity: "completing daily problem sets", did: "completed the daily problem sets", skill: "geometric reasoning", improvement: "geometry test scores", levels: ["middle school", "high school"] }
    ];
    const intervention = getRandomElement(interventions);
    const gradeLevel = getRandomElement(intervention.levels);
    const otherLevels = ["elementary school", "middle school", "high school"].filter(l => l !== gradeLevel);

    // STEP 2: Create options with tracking
    // Fixed: reasons were generic; each now names the group and the slip.
    const optionsData = [
      {
        text: `The ${sampleSize} students in the sample`,
        isCorrect: false,
        reason: `the ${sampleSize} students in the sample are only the students who were studied, and the results of a random sample can be generalized to the whole population the sample was drawn from, which is every student at the school`
      },
      {
        text: "All students at the school",
        isCorrect: true,
        reason: ""
      },
      {
        text: `All ${gradeLevel} students in the city`,
        isCorrect: false,
        reason: `all ${gradeLevel} students in the city is too large a group, since the sample was drawn from only one ${gradeLevel} and students at the other ${gradeLevel}s in the city had no chance of being chosen`
      },
      {
        text: "All students in the city",
        isCorrect: false,
        reason: `all students in the city is too large a group, since the sample was drawn from only one ${gradeLevel}, so students at other schools in the city, including all ${otherLevels[0]} and ${otherLevels[1]} students, had no chance of being chosen`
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
    // Fixed: the study now randomly assigns the treatment within the sample, so the stated
    // improvement is a fair experimental result rather than an unsupported claim.
    const half = Math.floor(sampleSize / 2);
    return {
      questionText: `${professional.article} ${professional.name} designed and conducted a study to determine whether ${intervention.activity} increases ${gradeLevel} students' ${intervention.skill}. For the study, the ${professional.name} chose a random sample of ${sampleSize} students from all of the students at one of the ${gradeLevel}s in a large city. The ${professional.name} randomly assigned ${half} of these students to begin ${intervention.activity} and the other ${sampleSize - half} students not to. The students who ${intervention.did} showed significantly greater improvement in ${intervention.improvement} than the other students. What is the largest group to which the results of the study can be generalized?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctLetter} is correct. The results of a study that uses a random sample can be generalized to the population from which the sample was chosen, and no further. Here the ${professional.name} chose the ${sampleSize} students at random from all of the students at one ${gradeLevel}, so every student at that school had a chance of being chosen. Therefore, the largest group to which the results can be generalized is all students at the school. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

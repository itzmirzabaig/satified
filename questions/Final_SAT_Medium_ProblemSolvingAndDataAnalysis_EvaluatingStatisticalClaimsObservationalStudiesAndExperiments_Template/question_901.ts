import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 901
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [No specific numbers - conceptual sampling question]
 * - Difficulty factors: [Understanding generalization limits, identifying sampling frame vs target population]
 * - Distractor patterns: [All professors in US (overgeneralization), 
 *   All history professors in US (slightly narrowed but still overgeneralized),
 *   All professors at CSU (wrong profession - too broad)]
 * - Constraints: [Must maintain university system context,
 *   Must preserve subject matter (history) distinction]
 * - Question type: [Conceptual - No figure, Multiple choice text]
 * - Figure generation: [None - conceptual statistics question]
 */

export const generator_901 = {
  metadata: {
    id: "901",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Evaluating Statistical Claims Observational Studies And Experiments",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, "the University of Texas System" etc. were dropped into "at all ${uniSystem}",
    // giving broken phrases like "at all University of Texas System"; topics such as "asked to name
    // the use of digital textbooks" did not read as questions; reasons were vague and did not name the
    // population; and the answer was always the system level. Now each system (real public university
    // systems with real member campuses) carries its own phrases, topics are full clauses, each reason
    // names the population it overreaches to, and the sample comes from either a whole system or one
    // named campus, so the correct population changes between draws.
    const systems = [
      { the: "the California State University system", all: "all California State University campuses",
        campuses: ["San Diego State University", "San Jose State University", "San Francisco State University"] },
      { the: "the University of Texas System", all: "all University of Texas System universities",
        campuses: ["the University of Texas at Austin", "the University of Texas at El Paso", "the University of Texas at Arlington"] },
      { the: "the State University of New York system", all: "all State University of New York campuses",
        campuses: ["Binghamton University", "Stony Brook University", "the University at Buffalo"] },
      { the: "the University of North Carolina System", all: "all University of North Carolina System universities",
        campuses: ["North Carolina State University", "Appalachian State University", "East Carolina University"] },
      { the: "the Pennsylvania State System of Higher Education", all: "all Pennsylvania State System of Higher Education universities",
        campuses: ["West Chester University", "Shippensburg University", "Millersville University"] },
      { the: "the University System of Georgia", all: "all University System of Georgia institutions",
        campuses: ["Georgia State University", "Kennesaw State University", "Valdosta State University"] }
    ];
    const sys = getRandomElement(systems);

    const discipline = getRandomElement(["history", "mathematics", "biology", "economics", "psychology", "chemistry"]);

    // Each topic is a complete clause after "The professors surveyed were asked ...".
    const topic = getRandomElement([
      "to name the publishers of the textbooks they currently use",
      "how much the textbooks required for their courses cost",
      "how often they switch to a new edition of a required textbook",
      "whether they use digital textbooks in their courses",
      "whether they assign open educational resources in place of a textbook"
    ]);

    const level = getRandomElement(["system", "campus"]);
    const campus = getRandomElement(sys.campuses);
    const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

    let sampleFrom: string;      // where the sample was drawn, as written in the stem
    let correctText: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let populationWords: string;

    if (level === "system") {
      sampleFrom = sys.the;
      populationWords = `${discipline} professors at ${sys.all}`;
      correctText = `All ${populationWords}`;
      optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        { text: `All professors in the United States`, isCorrect: false,
          reason: `the sample included only ${discipline} professors from ${sys.the}, so the results cannot be generalized to professors of other subjects or to professors at colleges outside that system` },
        { text: `All ${discipline} professors in the United States`, isCorrect: false,
          reason: `the sample was selected only from ${sys.the}, so the results cannot be generalized to ${discipline} professors at colleges outside that system` },
        { text: `All professors at ${sys.all}`, isCorrect: false,
          reason: `the sample included only ${discipline} professors, so the results cannot be generalized to professors of other subjects at ${sys.all}` }
      ];
    } else {
      sampleFrom = `${campus}, one of the campuses of ${sys.the}`;
      populationWords = `${discipline} professors at ${campus}`;
      correctText = `All ${populationWords}`;
      optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        { text: `All ${discipline} professors at ${sys.all}`, isCorrect: false,
          reason: `the sample was selected only from ${campus}, so the results cannot be generalized to ${discipline} professors at the other campuses of ${sys.the}` },
        { text: `All professors at ${campus}`, isCorrect: false,
          reason: `the sample included only ${discipline} professors, so the results cannot be generalized to professors of other subjects at ${campus}` },
        { text: `All ${discipline} professors in the United States`, isCorrect: false,
          reason: `the sample was selected only from ${campus}, so the results cannot be generalized to ${discipline} professors at other colleges in the United States` }
      ];
    }

    // Shuffle and assign letters; each option keeps its own reason.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Selecting a sample at random when conducting a survey allows the results to be generalized to the population from which the sample was selected, but not beyond that population. In this situation, the sample was selected at random from the ${discipline} professors ${level === "system" ? "in " + sys.the : "at " + campus}. Therefore, the largest population to which the results of the survey can be generalized is all ${populationWords}. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `A survey was conducted using a sample of ${discipline} professors selected at random from ${sampleFrom}. The professors surveyed were asked ${topic}. What is the largest population to which the results of the survey can be generalized?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: explanation
    };
  }
};

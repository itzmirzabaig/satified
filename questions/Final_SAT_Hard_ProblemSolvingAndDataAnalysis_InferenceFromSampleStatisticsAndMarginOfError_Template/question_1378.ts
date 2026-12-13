import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1378
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [class size: 26, percent with 2+ siblings: 34.6%, total classes: 1,800]
 * - Difficulty factors: [Multi-step estimation, complementary percentage, scaling to population]
 * - Distractor patterns: [A: calculates "at least 2 siblings" instead of "fewer than 2", B: uses half the population incorrectly, D: gives total population without adjustment]
 * - Constraints: [Must calculate 65.4% of total population, 34.6% of 26 ≈ 9 students, so 17 have fewer]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: null (no figure in original)
 */

export const generator_1378 = {
  metadata: {
    id: "1378",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate parameters matching original complexity
    // Fixed: the percent was picked from a fixed list (34.6, 42.9, ...) independently of the
    // random class size, so it was often impossible (42.9% of 23 students is 9.867 students),
    // and the explanation then claimed "42.9% of 23 is 10". Now the count k is chosen first and
    // the percent is k / classSize rounded to the nearest tenth, exactly as a real survey reports
    // it (like the original 9 of 26 = 34.6%), and the explanation shows the true product.
    const classSize = getRandomInt(22, 30);
    const k = getRandomInt(Math.ceil(classSize * 0.25), Math.floor(classSize * 0.45));
    const tenths = Math.round((1000 * k) / classSize); // percent times 10, an integer
    // Whole number only when the percent is exactly whole (6 of 24 = 25%); 9 of 29 shows 31.0.
    const percentText = (100 * k) % classSize === 0 ? `${(100 * k) / classSize}` : (tenths / 10).toFixed(1);
    // percent of classSize = tenths * classSize / 1000, an exact decimal with at most 3 places
    const productThousandths = tenths * classSize;
    const productExact = productThousandths % 1000 === 0;
    const productText = String(Number((productThousandths / 1000).toFixed(3)));

    // Fixed: an odd number of total students made the "half" choice a rounded value; the
    // number of classes is now even so half of the total is a whole number.
    const totalClasses = 2 * getRandomInt(750, 1100);

    // STEP 2: Calculate key values
    const studentsWithAtLeastTwo = k;
    const studentsWithFewerThanTwo = classSize - k;

    const totalStudents = classSize * totalClasses;
    const estimateFewerThanTwo = studentsWithFewerThanTwo * totalClasses;
    const estimateAtLeastTwo = studentsWithAtLeastTwo * totalClasses;

    // STEP 3: Distractors (all distinct: k < classSize / 2 < classSize - k < classSize)
    const distractorA = estimateAtLeastTwo; // "at least" instead of "fewer than"
    const distractorB = totalStudents / 2; // half of all students
    const distractorD = totalStudents; // total without adjustment

    const fmt = (n: number) => n.toLocaleString('en-US');
    const fmtM = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(distractorA), isCorrect: false, reason: `${fmt(distractorA)} is $${k} \\times ${fmtM(totalClasses)}$, the estimate for the number of students in the state who have at least two siblings, not fewer than two siblings` },
      { text: fmt(distractorB), isCorrect: false, reason: `${fmt(distractorB)} is half of the ${fmt(totalStudents)} students in the state, but only ${k} of the ${classSize} students in the class have at least two siblings, so more than half of the students have fewer than two siblings` },
      { text: fmt(estimateFewerThanTwo), isCorrect: true, reason: "" },
      { text: fmt(distractorD), isCorrect: false, reason: `${fmt(distractorD)} is $${classSize} \\times ${fmtM(totalClasses)}$, the estimated total number of students in the state, before removing the students who have at least two siblings` }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 5: Build explanation (multiplications now in math; they were plain text with ×)
    const productSentence = productExact
      ? `Since ${percentText}% of ${classSize} is ${k}, there were ${k} students in the class who reported having at least two siblings`
      : `Since ${percentText}% of ${classSize} is ${productText}, and the number of students must be a whole number, there were ${k} students in the class who reported having at least two siblings`;
    const explanation = `Choice ${correctLetter} is correct. ${productSentence}, so $${classSize} - ${k} = ${classSize - k}$ students reported having fewer than two siblings. The class is representative of the classes in the state, and the average class size in the state is also ${classSize}, so each class in the state has about ${classSize - k} students who have fewer than two siblings. With ${fmt(totalClasses)} classes in the state, the best estimate is $${classSize - k} \\times ${fmtM(totalClasses)} = ${fmtM(estimateFewerThanTwo)}$ students. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `In State X, a class consisting of ${classSize} students was surveyed and ${percentText} percent of the students reported that they had at least two siblings. The average class size in the state is ${classSize}. If the students in this class are representative of students in the state's classes and there are ${fmt(totalClasses)} classes in the state, which of the following best estimates the number of students in the state who have fewer than two siblings?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

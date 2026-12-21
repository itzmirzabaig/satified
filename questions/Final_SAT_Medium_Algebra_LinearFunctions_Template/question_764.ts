import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 764
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 4 (single digit), constant: 0.6 (decimal), weight: 0.5 (decimal)]
 * - Difficulty factors: [Word problem translation, decimal arithmetic]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [None - straightforward evaluation]
 * - Question type: [Text→Fill in Blank]
 * - Figure generation: [None]
 */

export const generator_764 = {
  metadata: {
    id: "764",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1235): the explanation put numbers outside $...$, used y without saying what it was,
  // and wrote "Substituting ... :" as a fragment; values were floating point sums rounded after the
  // fact; body weights up to 0.7 grams are heavier than a worker bumblebee (about 0.1 to 0.4 grams)
  // and head widths under 1.5 mm are smaller than a worker bumblebee's;
  // and every draw asked for the head width. Now values are built in tenths so every sum is exact,
  // weights stay in a worker's range, the explanation defines both variables in full sentences with
  // typeset numbers, and it asks either for the head width or, given the head width, for the weight.
  generate: (): QuestionData => {
    // Work in tenths (integers) so no floating point error can creep in.
    const coef = getRandomInt(3, 6);          // millimeters per gram
    const c10 = getRandomInt(15, 20);         // constant term 1.5 to 2 mm, in tenths (head widths 1.8 to 4.4 mm)
    const w10 = getRandomInt(1, 4);           // body weight 0.1 to 0.4 g, in tenths
    const p10 = coef * w10;                   // coef times weight, in tenths
    const h10 = c10 + p10;                    // head width, in tenths
    const d = (t: number) => String(t / 10);  // tenths -> shortest decimal string (e.g. 27 -> "2.7")
    const constant = d(c10), weight = d(w10), product = d(p10), head = d(h10);
    const ask = getRandomElement(['width', 'weight']);

    const intro = `According to a model, the head width, in millimeters, of a worker bumblebee can be estimated by adding ${constant} to ${coef} times the body weight of the bee, in grams.`;
    const model = `Let $x$ be the body weight of the bee, in grams, and let $y$ be its estimated head width, in millimeters. The model is $y = ${constant} + ${coef}x$.`;

    if (ask === 'width') {
      return {
        questionText: `${intro} According to the model, what would be the head width, in millimeters, of a worker bumblebee that has a body weight of ${weight} grams?`,
        figureCode: null,
        options: [],
        correctAnswer: head,
        explanation: `The correct answer is ${head}. ${model} Substituting $${weight}$ for $x$ gives $y = ${constant} + ${coef}(${weight}) = ${constant} + ${product} = ${head}$. So the model estimates a head width of $${head}$ millimeters.`
      };
    }

    return {
      questionText: `${intro} According to the model, what would be the body weight, in grams, of a worker bumblebee that has a head width of ${head} millimeters?`,
      figureCode: null,
      options: [],
      correctAnswer: weight,
      explanation: `The correct answer is ${weight}. ${model} Substituting $${head}$ for $y$ gives $${head} = ${constant} + ${coef}x$. Subtracting $${constant}$ from both sides gives $${product} = ${coef}x$. Dividing both sides by $${coef}$ gives $x = ${weight}$. So the model gives a body weight of $${weight}$ grams.`
    };
  }
};

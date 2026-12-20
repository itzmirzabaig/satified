import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 691
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [5 hectares, 24 hectares, 4529 trees]
 * - Difficulty factors: [Interpreting linear equation in context]
 * - Distractor patterns: [Confusing x with y, confusing total with average]
 * - Constraints: [Equation: 5x + 24y = 4529]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_691 = {
  metadata: {
    id: "691",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: no wrong choice had a reason, the stem could read "a 8-hectare", the total was
  // a random number that did not come from any pair of averages, and every draw asked
  // about x. Now the total is built from real averages, the part of the equation asked
  // about changes, and each wrong choice says which part of the equation it describes.
  generate: (): QuestionData => {
    // STEP 1: Generate parameters.
    const area1 = getRandomInt(3, 12);   // hectares of industrial park, coefficient of x
    const area2 = getRandomInt(15, 35);  // hectares of neighborhood, coefficient of y
    const avg1 = getRandomInt(20, 90);   // average trees per hectare in the industrial park
    const avg2 = getRandomInt(100, 190); // average trees per hectare in the neighborhood
    const totalTrees = area1 * avg1 + area2 * avg2;
    const totalLabel = totalTrees.toLocaleString('en-US');
    const equation = `${area1}x + ${area2}y = ${totalLabel.replace(/,/g, '{,}')}`;

    // STEP 2: The four statements and the part of the equation each one describes.
    const meanings = [
      { term: 'x', text: 'The average number of trees per hectare in the industrial park' },
      { term: 'y', text: 'The average number of trees per hectare in the neighborhood' },
      { term: `${area1}x`, text: 'The total number of trees in the industrial park' },
      { term: `${area2}y`, text: 'The total number of trees in the neighborhood' }
    ];
    const target = getRandomElement(meanings);

    const shuffledOptions = shuffle(meanings).map((m, index) => ({
      ...m,
      isCorrect: m.term === target.term,
      reason: m.term === target.term
        ? ''
        : `${m.text.charAt(0).toLowerCase()}${m.text.slice(1)} is represented by $${m.term}$, not by $${target.term}$`,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const inPark = target.term.endsWith('x');
    const area = inPark ? area1 : area2;
    const place = inPark ? 'industrial park' : 'neighborhood';
    const letter = inPark ? 'x' : 'y';
    const conclusion = target.term === letter
      ? `In the term $${area}${letter}$, the number $${area}$ is the size of the ${place}, in hectares, so $${letter}$ is the average number of trees per hectare in the ${place}`
      : `In the term $${area}${letter}$, the number $${area}$ is the size of the ${place}, in hectares, and $${letter}$ is the average number of trees per hectare there, so $${area}${letter}$ is the total number of trees in the ${place}`;

    return {
      questionText: `A certain township consists of an industrial park with an area of ${area1} hectares and a neighborhood with an area of ${area2} hectares. The total number of trees in the township is ${totalLabel}. The equation $${equation}$ represents this situation. Which of the following is the best interpretation of $${target.term}$ in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The number of trees in a region equals its area, in hectares, times the average number of trees per hectare. The right side of the equation, ${totalLabel}, is the total number of trees in the township, so the two terms on the left side are the numbers of trees in the two regions. ${conclusion}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

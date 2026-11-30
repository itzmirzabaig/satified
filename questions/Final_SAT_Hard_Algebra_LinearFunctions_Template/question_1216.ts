import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1216
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [suit fabric: 5 yards (single-digit), equation: y - 5x = 6]
 * - Difficulty factors: [Interpreting linear equation in context, understanding constant term]
 * - Distractor patterns: [A: wrong variable interpretation, B: wrong total, C: wrong usage amount]
 * - Constraints: [y = 5x + 6, interpret 6 as excess fabric]
 * - Question type: [Word problem → Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1216 = {
  metadata: {
    id: "1216",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the reasons stated facts without naming the slip, "Choice A is
    // incorrect; ..." wording, and a missing comma before $y$ in the stem.
    const yardsPerSuit = getRandomInt(3, 8); // 3-8 yards per suit
    const excessFabric = getRandomInt(3, 12); // 3-12 yards excess

    const optionsData = [
      { text: `Kaylani made ${excessFabric} suits.`, isCorrect: false, reason: `the number of suits that Kaylani made is represented by $x$, not by ${excessFabric}` },
      { text: `Kaylani purchased a total of ${yardsPerSuit * excessFabric} yards of fabric.`, isCorrect: false, reason: `${yardsPerSuit * excessFabric} is the product of ${yardsPerSuit} and ${excessFabric}, but the total length of fabric purchased is represented by $y$` },
      { text: `Kaylani used a total of ${excessFabric} yards of fabric to make the suits.`, isCorrect: false, reason: `the total length of fabric used to make the suits is represented by $${yardsPerSuit}x$, not by ${excessFabric}` },
      { text: `Kaylani purchased ${excessFabric} yards more fabric than she used to make the suits.`, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `Kaylani used fabric measuring ${yardsPerSuit} yards in length to make each suit for a men's choir. The relationship between the number of suits that Kaylani made, $x$, and the total length of fabric that she purchased, $y$, in yards, is represented by the equation $y - ${yardsPerSuit}x = ${excessFabric}$. What is the best interpretation of ${excessFabric} in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Kaylani made $x$ suits and used ${yardsPerSuit} yards of fabric for each suit, so $${yardsPerSuit}x$ represents the total length of fabric, in yards, that she used. Since $y$ represents the total length of fabric that she purchased, $y - ${yardsPerSuit}x$ represents how much more fabric she purchased than she used. The equation $y - ${yardsPerSuit}x = ${excessFabric}$ therefore means that Kaylani purchased ${excessFabric} yards more fabric than she used to make the suits. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 822
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [questions: 40, score: 50 (double-digit)]
 * - Difficulty factors: [Word problem, system setup, elimination]
 * - Distractor patterns: [Fill in blank]
 * - Constraints: [Integer solution]
 * - Question type: [Fill in the blank]
 * - Figure generation: [None]
 */

export const generator_822 = {
  metadata: {
    id: "822",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1293): the variables x and y and every equation in the explanation were outside
    // math, the score could be 0 or negative (which also printed "+ -1" in the explanation),
    // the explanation used clunky wording ("from the player", "the system of two equations"),
    // and every draw was a trivia game asking for the number of correct answers. Now the score
    // is always positive, the game varies, the question asks for either the correct or the
    // incorrect answers, and every expression in the explanation is typeset.
    const games = [
      { game: 'a trivia game', person: 'player' },
      { game: 'a quiz show', person: 'contestant' },
      { game: 'a math contest', person: 'student' }
    ];

    for (let attempt = 0; attempt < 500; attempt++) {
      const g = getRandomElement(games);
      const askCorrect = getRandomInt(0, 1) === 1;

      // STEP 1: Answer first. Score = k*x - y with x + y = N, so score = (k + 1)x - N.
      const totalQuestions = getRandomInt(30, 50);
      const k = getRandomInt(2, 4);
      const correct = getRandomInt(Math.floor(totalQuestions / 3), Math.floor(2 * totalQuestions / 3));
      const incorrect = totalQuestions - correct;
      const score = (k + 1) * correct - totalQuestions;
      if (score < 1) continue; // a score of 0 or less reads oddly and printed "+ -1" before

      const answer = askCorrect ? correct : incorrect;

      // STEP 2: Question text.
      const ask = askCorrect
        ? `how many questions did the ${g.person} answer correctly?`
        : `how many questions did the ${g.person} answer incorrectly?`;
      const questionText = `The score in ${g.game} is found by subtracting the number of incorrect answers from ${k} times the number of correct answers. If a ${g.person} answered ${totalQuestions} questions and got a score of ${score}, ${ask}`;

      // STEP 3: Explanation with every step typeset.
      const finish = askCorrect
        ? `So the ${g.person} answered $${correct}$ questions correctly.`
        : `So the ${g.person} answered $${correct}$ questions correctly, and $y = ${totalQuestions} - ${correct} = ${incorrect}$, which means the ${g.person} answered $${incorrect}$ questions incorrectly.`;
      const explanation =
        `The correct answer is ${answer}. Let $x$ be the number of questions the ${g.person} answered correctly and $y$ be the number of questions the ${g.person} answered incorrectly. ` +
        `The ${g.person} answered $${totalQuestions}$ questions, so $x + y = ${totalQuestions}$. ` +
        `The score is $${k}$ times the number of correct answers minus the number of incorrect answers, and the score was $${score}$, so $${k}x - y = ${score}$. ` +
        `Adding the two equations eliminates $y$: $(x + y) + (${k}x - y) = ${totalQuestions} + ${score}$, which simplifies to $${k + 1}x = ${totalQuestions + score}$. ` +
        `Dividing both sides by $${k + 1}$ gives $x = ${correct}$. ` + finish;

      return {
        questionText: questionText,
        figureCode: null,
        options: [],
        correctAnswer: answer.toString(),
        explanation: explanation
      };
    }
    throw new Error('generator_822: no valid draw');
  }
};

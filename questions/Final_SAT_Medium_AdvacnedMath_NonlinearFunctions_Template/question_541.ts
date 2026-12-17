import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_541 = {
  metadata: {
    id: "541",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: the time was always 3 half lives, the start mass 110 to 300 gave
    // decimal masses like 13.75, the stem said "a 150-gram sample" (hyphenated),
    // and the wrong choice reasons were joined with semicolons and did not name
    // the values in every case. Now the number of half lives (2, 3 or 4) varies,
    // the start mass is a multiple of 16 so every mass is a whole number, the time
    // and the remaining mass are redrawn until they differ, and each reason says
    // what the choice gets wrong with its values.
    let halfLife = 0, initial = 0, halfLives = 0, time = 0, remaining = 0;
    do {
      halfLife = getRandomInt(20, 40);
      halfLives = getRandomInt(2, 4);
      initial = getRandomInt(5, 20) * 16;
      time = halfLives * halfLife;
      remaining = initial / Math.pow(2, halfLives);
    } while (time === remaining || time === initial);

    const questionText = `A sample of a certain isotope takes ${halfLife} years to decay to half its original mass. The function $s(t)=${initial}(0.5)^{\\frac{t}{${halfLife}}}$ gives the approximate mass of this isotope, in grams, that remains $t$ years after a sample of ${initial} grams starts to decay. Which statement is the best interpretation of $s(${time})=${remaining}$ in this context?`;

    const massDecreased = initial - remaining;

    const optionsData = [
      { text: `Approximately ${remaining} grams of the sample remains ${time} years after the sample starts to decay.`, isCorrect: true, reason: '' },
      { text: `The mass of the sample has decreased by approximately ${remaining} grams ${time} years after the sample starts to decay.`, isCorrect: false, reason: `${remaining} grams is the mass that remains, not the decrease; after ${time} years the mass has decreased by $${initial} - ${remaining} = ${massDecreased}$ grams` },
      { text: `The mass of the sample has decreased by approximately ${time} grams ${remaining} years after the sample starts to decay.`, isCorrect: false, reason: `it switches the roles of the input and output, reading ${time} as a mass and ${remaining} as a time, and it also treats the output as a decrease instead of the mass that remains` },
      { text: `Approximately ${time} grams of the sample remains ${remaining} years after the sample starts to decay.`, isCorrect: false, reason: `it switches the input and output: ${time} is the number of years $t$ and ${remaining} is the mass in grams, so this statement would describe $s(${remaining})=${time}$` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `Approximately ${remaining} grams of the sample remains ${time} years after the sample starts to decay.`;
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. In the given function, $s(t)$ represents the approximate mass, in grams, of the sample that remains $t$ years after the sample starts to decay. So in $s(${time})=${remaining}$, the input ${time} is a number of years and the output ${remaining} is a mass in grams that remains; indeed $${initial}(0.5)^{\\frac{${time}}{${halfLife}}} = ${initial}(0.5)^{${halfLives}} = ${remaining}$. It follows that the best interpretation of $s(${time})=${remaining}$ is that approximately ${remaining} grams of the sample remains ${time} years after the sample starts to decay. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 568
 *
 * ORIGINAL ANALYSIS:
 * - Type: Exponential decay interpretation - percent decrease
 * - Number ranges: [initialValue: 100-150, decayRate: 8-15%]
 * - Difficulty: Medium - understanding exponential decay rate interpretation
 * - Distractor patterns: Confusing linear vs exponential, wrong unit scale
 *
 * Fixed: the explanation gave no reasons for the wrong choices; two wrong choices
 * said the species "decreases by <initial value>", which is not a real slip; the
 * base printed as 0.90 for a 10% rate. Now the wrong choices are the unit slip
 * (1 meter), reading the base as the percent decrease (91% for 0.91) and both
 * slips together, each with a reason naming its value; the base prints plainly.
 */

export const generator_568 = {
  metadata: {
    id: "568",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const initialValue = getRandomInt(100, 150);
    const decayRate = getRandomInt(8, 15);
    const keptPercent = 100 - decayRate;
    const decayBase = String(keptPercent / 100);
    const unitScale = 100; // d is in hundreds of meters

    const questionText = `The function $N(d)=${initialValue}(${decayBase})^{d}$ can be used to model the number of species of brachiopods at various ocean depths $d$, where $d$ is in hundreds of meters. Which of the following does the model predict?`;

    const correctAnswer = `For every increase in depth by ${unitScale} meters, the number of brachiopod species decreases by ${decayRate}%.`;

    const optionsData = [
      { text: `For every increase in depth by 1 meter, the number of brachiopod species decreases by ${decayRate}%.`, isCorrect: false, reason: `1 meter is the change in $d$ itself, but $d$ is in hundreds of meters, so an increase of 1 in $d$ is an increase in depth of ${unitScale} meters` },
      { text: `For every increase in depth by ${unitScale} meters, the number of brachiopod species decreases by ${keptPercent}%.`, isCorrect: false, reason: `${keptPercent}% is the percent of the species that remain after each increase of ${unitScale} meters, since multiplying by $${decayBase}$ keeps ${keptPercent}% of the value; the decrease is $100\\%-${keptPercent}\\%=${decayRate}\\%$` },
      { text: `For every increase in depth by 1 meter, the number of brachiopod species decreases by ${keptPercent}%.`, isCorrect: false, reason: `${keptPercent}% is the percent that remains, not the percent decrease, and 1 meter ignores that $d$ is in hundreds of meters` },
      { text: correctAnswer, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. Each time $d$ increases by 1, the value of $N(d)$ is multiplied by $${decayBase}$. Since $${decayBase}=1-${String(decayRate / 100)}$, multiplying by $${decayBase}$ keeps ${keptPercent}% of the number of species, which is a decrease of ${decayRate}%. Because $d$ is in hundreds of meters, an increase of 1 in $d$ is an increase in depth of ${unitScale} meters. So the model predicts that for every increase in depth by ${unitScale} meters, the number of brachiopod species decreases by ${decayRate}%. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer,
      explanation
    };
  }
};

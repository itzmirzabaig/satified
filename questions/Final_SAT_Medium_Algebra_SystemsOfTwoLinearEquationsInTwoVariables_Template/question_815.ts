import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 815
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [length: 106, parts: x, y (double-digit)]
 * - Difficulty factors: [Word problem, system setup, substitution]
 * - Distractor patterns: [25, 28, 56, 86]
 * - Constraints: [Integer solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Intent: A wire of total length L is cut into parts x and y with
 *   x + y = L  and  x = m*y + offset.  Solve for x.
 * Answer-first construction: pick integer y, multiplier m, and offset, then
 * derive x = m*y + offset and L = x + y so every value is an exact integer.
 */

export const generator_815 = {
  metadata: {
    id: "815",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1286): the explanation did not use the "Choice X is correct." format, the wrong
    // choices had no "is incorrect because" reasons, numbers in the steps and reasons were
    // outside $...$, choices were not typeset, the "subtracts the offset" reason claimed the
    // student used x = my - offset throughout (which would change y too), a random offset
    // top-up could add choices with no real slip, and every draw was a wire with "more than"
    // that asked for x. Now the object varies (wire, rope, ribbon, board), the relation is
    // "more than" or "less than", the question asks for x or y, and each wrong choice is one
    // real slip whose reason names its values. Redraws until all four choices are distinct.
    const settings = [
      { object: 'wire', unit: 'inches' },
      { object: 'rope', unit: 'feet' },
      { object: 'ribbon', unit: 'inches' },
      { object: 'board', unit: 'inches' }
    ];

    // Drawn once, before the redraw loop, so x and y are asked equally often.
    const askX = getRandomInt(0, 1) === 0;

    for (let attempt = 0; attempt < 500; attempt++) {
      const s = settings[getRandomInt(0, settings.length - 1)];

      // STEP 1: Answer-first integer construction. x = m*y + sgn*offset, L = x + y.
      const yValue = getRandomInt(10, 25);
      const m = getRandomInt(3, 6);
      const offset = getRandomInt(2, 10);
      const more = getRandomInt(0, 1) === 0;      // "more than" or "less than"
      const sgn = more ? 1 : -1;
      const xValue = m * yValue + sgn * offset;   // always greater than y here
      const L = xValue + yValue;
      const opWord = more ? 'more' : 'less';
      const opSym = more ? '+' : '-';
      const step = L - sgn * offset;              // value of (m + 1)y

      // STEP 2: Choices, each one real slip.
      type Opt = { value: number; isCorrect: boolean; reason: string };
      let optionsData: Opt[];
      if (askX) {
        const wrongSign = m * yValue - sgn * offset;
        optionsData = [
          { value: xValue, isCorrect: true, reason: '' },
          { value: yValue, isCorrect: false,
            reason: `$${yValue}$ is the value of $y$, the length of the other part, not the value of $x$` },
          { value: m * yValue, isCorrect: false,
            reason: `$${m * yValue}$ is $${m}(${yValue})$, which is $${m}$ times the value of $y$ without ${more ? 'adding' : 'subtracting'} $${offset}$` },
          { value: wrongSign, isCorrect: false,
            reason: `$${wrongSign}$ comes from finding $y = ${yValue}$ correctly but then ${more ? 'subtracting' : 'adding'} $${offset}$ instead of ${more ? 'adding' : 'subtracting'} it, computing $${m}(${yValue}) ${more ? '-' : '+'} ${offset}$` }
        ];
      } else {
        // Moving the constant the wrong way gives (m + 1)y = L + sgn*offset.
        const wrongNum = L + sgn * offset;
        if (wrongNum % (m + 1) !== 0) continue;
        const wrongY = wrongNum / (m + 1);
        optionsData = [
          { value: yValue, isCorrect: true, reason: '' },
          { value: xValue, isCorrect: false,
            reason: `$${xValue}$ is the value of $x$, the length of the other part, not the value of $y$` },
          { value: step, isCorrect: false,
            reason: `$${step}$ is the value of $${m + 1}y$; both sides of $${m + 1}y = ${step}$ still need to be divided by $${m + 1}$` },
          { value: wrongY, isCorrect: false,
            reason: `$${wrongY}$ comes from ${more ? 'adding' : 'subtracting'} $${offset}$ ${more ? 'to' : 'from'} both sides instead of ${more ? 'subtracting' : 'adding'} it, which gives $${m + 1}y = ${wrongNum}$ and $y = ${wrongY}$` }
        ];
      }
      if (new Set(optionsData.map(o => o.value)).size < 4) continue;
      if (optionsData.some(o => o.value <= 0)) continue;

      // STEP 3: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const questionText = `A ${s.object} with a length of ${L} ${s.unit} is cut into two parts. One part has a length of $x$ ${s.unit}, and the other part has a length of $y$ ${s.unit}. The value of $x$ is ${offset} ${opWord} than ${m} times the value of $y$. What is the value of $${askX ? 'x' : 'y'}$?`;

      // STEP 4: Explanation with every step shown.
      const solveY =
        `The two parts make up the whole ${s.object}, so $x + y = ${L}$. The value of $x$ is $${offset}$ ${opWord} than $${m}$ times the value of $y$, so $x = ${m}y ${opSym} ${offset}$. ` +
        `Substituting $${m}y ${opSym} ${offset}$ for $x$ in the first equation gives $${m}y ${opSym} ${offset} + y = ${L}$, or $${m + 1}y ${opSym} ${offset} = ${L}$. ` +
        `${more ? 'Subtracting' : 'Adding'} $${offset}$ ${more ? 'from' : 'to'} both sides gives $${m + 1}y = ${step}$, and dividing both sides by $${m + 1}$ gives $y = ${yValue}$. `;
      const finish = askX
        ? `Then $x = ${m}(${yValue}) ${opSym} ${offset} = ${xValue}$. As a check, $${xValue} + ${yValue} = ${L}$. `
        : `As a check, $x = ${m}(${yValue}) ${opSym} ${offset} = ${xValue}$ and $${xValue} + ${yValue} = ${L}$. `;
      const explanation =
        `Choice ${correctOption.letter} is correct. ` + solveY + finish +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: `$${o.value}$` })),
        correctAnswer: `$${correctOption.value}$`,
        explanation
      };
    }
    throw new Error('generator_815: no valid draw');
  }
};

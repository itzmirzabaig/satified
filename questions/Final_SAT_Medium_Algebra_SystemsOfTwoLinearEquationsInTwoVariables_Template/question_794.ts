import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 794
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 1, 2, 1, -2, results: 6, 4]
 * - Difficulty factors: [Elimination by addition, solve for x]
 * - Distractor patterns: [2.5, 5, 6, 10]
 * - Constraints: [Clean elimination of y]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_794 = {
  metadata: {
    id: "794",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1265): no wrong choice had a reason (the explanation only said the others came
    // from "misreading a constant"), one wrong choice was just the first constant and the
    // fallback ones were answer plus or minus an offset, the choices were not typeset, the
    // explanation wrapped its math in stray parentheses such as $(2x = 18)$, the system was
    // oversized display math, and every draw was x + ky and x - ky asking for x. Now the x
    // coefficients vary, the draw asks for x or y, the equations sit on their own lines, and
    // each wrong choice is one real slip whose reason names its values; a redraw loop keeps the
    // four choices distinct, whole and nonzero.
    const co = (n: number) => (n === 1 ? '' : `${n}`);
    const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    let a = 1, b = 1, k = 2, X = 3, Y = 1, r1 = 0, r2 = 0, askX = true;
    let wrongs: { value: number; reason: string }[] = [];
    let correct = 0;
    for (let tries = 0; tries < 500; tries++) {
      askX = getRandomInt(0, 1) === 1;
      a = getRandomInt(1, 3);
      b = getRandomInt(1, 3);
      k = getRandomInt(2, 5);
      X = getRandomInt(2, 12) * (getRandomInt(0, 4) === 0 ? -1 : 1);
      Y = getRandomInt(1, 6) * (getRandomInt(0, 2) === 0 ? -1 : 1);
      r1 = a * X + k * Y;
      r2 = b * X - k * Y;
      const S = r1 + r2;           // = (a + b) X
      const D = r1 - r2;           // right sides subtracted while left sides added

      if (askX) {
        if (D % (a + b) !== 0) continue;
        const v = D / (a + b);
        correct = X;
        wrongs = [
          { value: S, reason: `$${S}$ is the value of $${a + b}x$; it comes from not dividing both sides of $${a + b}x = ${S}$ by $${a + b}$` },
          { value: Y, reason: `$${Y}$ is the value of $y$ in the solution, not the value of $x$` },
          { value: v, reason: `$${v}$ comes from adding the $x$ and $y$ terms but subtracting the constants, $${r1} - ${paren(r2)} = ${D}$, which gives $${a + b}x = ${D}$` }
        ];
      } else {
        correct = Y;
        wrongs = [
          { value: X, reason: `$${X}$ is the value of $x$ in the solution, not the value of $y$` },
          { value: k * Y, reason: `$${k * Y}$ is the value of $${k}y$; it comes from not dividing both sides of $${k}y = ${k * Y}$ by $${k}$` },
          { value: -Y, reason: `$${-Y}$ comes from substituting $x = ${X}$ into $${co(b)}x - ${k}y = ${r2}$ and treating $-${k}y$ as $${k}y$, which gives $${k}y = ${r2} - ${paren(b * X)} = ${r2 - b * X}$ and $y = ${-Y}$` }
        ];
      }
      const vals = [correct, ...wrongs.map(w => w.value)];
      // r1, r2 nonzero so no equation or sum shows "= 0" or "+ 0".
      if (new Set(vals).size === 4 && vals.every(v => v !== 0) && r1 !== 0 && r2 !== 0) break;
    }

    const S = r1 + r2;
    const eq1 = `${co(a)}x + ${k}y = ${r1}`;
    const eq2 = `${co(b)}x - ${k}y = ${r2}`;

    // STEP 2: Explanation steps. Adding the equations always eliminates y.
    const sumStep =
      `Adding the two equations eliminates the $y$ terms, because $${k}y$ and $-${k}y$ add to $0$: ` +
      `$(${co(a)}x + ${k}y) + (${co(b)}x - ${k}y) = ${r1} + ${paren(r2)}$, which simplifies to $${a + b}x = ${S}$. ` +
      `Dividing both sides by $${a + b}$ gives $x = ${X}$.`;
    const aX = a * X;
    const moveStep = aX > 0 ? `Subtracting $${aX}$ from both sides` : `Adding $${-aX}$ to both sides`;
    const body = askX
      ? sumStep
      : `${sumStep} Substituting $x = ${X}$ into $${eq1}$ gives $${aX} + ${k}y = ${r1}$. ${moveStep} gives $${k}y = ${k * Y}$, and dividing both sides by $${k}$ gives $y = ${Y}$.`;

    // STEP 3: Options, shuffled, with a reason on each wrong choice.
    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      ...wrongs.map(w => ({ text: `$${w.value}$`, isCorrect: false, reason: w.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation =
      `Choice ${correctOption.letter} is correct. ${body} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 4: Return question data. Each equation sits on its own line (newlines break in the stem).
    return {
      questionText: `$${eq1}$\n$${eq2}$\n\nThe solution to the given system of equations is $(x, y)$. What is the value of $${askX ? 'x' : 'y'}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

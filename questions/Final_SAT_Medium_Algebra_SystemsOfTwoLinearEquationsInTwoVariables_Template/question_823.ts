import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 823
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 1/2 (simple fractions), result: single digit]
 * - Difficulty factors: [Simple substitution, elimination method]
 * - Distractor patterns: [close to correct value]
 * - Constraints: [Ensure clean arithmetic with fractions]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * System (u is the asked variable, v the other):
 *   (1/d) v = k
 *   u -/+ (1/d) v = r2
 * Substituting k for (1/d)v gives u = r2 + k or u = r2 - k.
 * All quantities are integers by construction (v = d*k).
 */

export const generator_823 = {
  metadata: {
    id: "823",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1294 review): the stem said "the system of equations above"; there was no reason per
    // wrong choice in the Choice X is incorrect because format and numbers sat outside math; one wrong
    // choice ("added the first value twice") was not a real slip; and it always asked for x with the
    // same minus sign. Now the asked variable (x or y), the sign of the fraction term and the
    // equation order vary, and each wrong choice is a real slip whose reason names its value.
    let d = 2, k = 2, r2 = 2, plus = false, answer = 0, wrongSign = 0, dropFrac = 0, otherValue = 0;
    for (let guard = 0; guard < 200; guard++) {
      d = getRandomInt(2, 5);                 // denominator of the fractional coefficient
      k = getRandomInt(2, 7);                 // value of (1/d) times the other variable
      plus = getRandomInt(0, 1) === 1;        // u + (1/d)v = r2 instead of u - (1/d)v = r2
      r2 = plus ? getRandomInt(k + 1, k + 10) : getRandomInt(2, 12);
      const sgn = plus ? -1 : 1;              // u = r2 + sgn*k
      answer = r2 + sgn * k;
      wrongSign = r2 - sgn * k;               // moved k across with the wrong sign
      dropFrac = r2 + sgn * d * k;            // used v = dk in place of (1/d)v
      otherValue = d * k;                     // value of the other variable
      const vals = [answer, wrongSign, dropFrac, otherValue];
      if (new Set(vals).size === 4 && !vals.includes(0)) break;
    }

    const askX = getRandomInt(0, 1) === 1;
    const u = askX ? 'x' : 'y';               // asked variable
    const v = askX ? 'y' : 'x';               // variable with the fractional coefficient
    const frac = `\\frac{1}{${d}}`;
    const op = plus ? '+' : '-';
    const eqA = `${frac}${v} = ${k}`;
    // When y is asked, the other equation is written with the x term first so it reads naturally.
    const eqBNatural = askX
      ? `${u} ${op} ${frac}${v} = ${r2}`
      : (plus ? `${frac}${v} + ${u} = ${r2}` : `-${frac}${v} + ${u} = ${r2}`);
    const firstA = getRandomInt(0, 1) === 1;
    const sys = firstA ? `${eqA} \\\\ ${eqBNatural}` : `${eqBNatural} \\\\ ${eqA}`;

    const questionText = `$$\\begin{cases} ${sys} \\end{cases}$$\n\nThe solution to the system of equations shown is $(x, y)$. What is the value of $${u}$?`;

    // After substitution, keep the terms in the same order as the equation they came from.
    const afterSub = askX ? `${u} ${op} ${k} = ${r2}` : (plus ? `${k} + ${u} = ${r2}` : `-${k} + ${u} = ${r2}`);
    const afterDrop = askX ? `${u} ${op} ${otherValue} = ${r2}` : (plus ? `${otherValue} + ${u} = ${r2}` : `-${otherValue} + ${u} = ${r2}`);
    const solveStep = plus
      ? `Subtracting $${k}$ from both sides gives $${u} = ${answer}$.`
      : `Adding $${k}$ to both sides gives $${u} = ${answer}$.`;

    const optionsData = [
      { text: `$${answer}$`, isCorrect: true, reason: '' },
      { text: `$${wrongSign}$`, isCorrect: false,
        reason: plus
          ? `$${wrongSign}$ results from adding $${k}$ to both sides of $${afterSub}$ instead of subtracting it`
          : `$${wrongSign}$ results from subtracting $${k}$ from both sides of $${afterSub}$ instead of adding it` },
      { text: `$${dropFrac}$`, isCorrect: false,
        reason: `$${dropFrac}$ results from using $${v} = ${otherValue}$ in place of $${frac}${v}$, which gives $${afterDrop}$` },
      { text: `$${otherValue}$`, isCorrect: false,
        reason: `$${otherValue}$ is the value of $${v}$, not $${u}$` },
    ];

    // Choices are typeset so negative values show a true minus sign.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The equation $${eqA}$ shows that the term $${frac}${v}$ equals $${k}$. Substituting $${k}$ for $${frac}${v}$ in $${eqBNatural}$ gives $${afterSub}$. ${solveStep} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

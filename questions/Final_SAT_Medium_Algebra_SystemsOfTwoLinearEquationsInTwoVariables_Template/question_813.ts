import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 813
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [constants: 3, 5, -2, 5, 7 (single digit)]
 * - Difficulty factors: [Addition of equations method, asks for expression value]
 * - Distractor patterns: [-2, 6, 12, 24]
 * - Constraints: [Clean addition eliminates y]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REBUILD NOTES:
 * - Answer-first construction: pick integer x and y, then derive the right-hand
 *   sides so every draw is exact (no float artifacts) and 2x is a clean integer.
 * - Distractors (see the Q1284 fix note below) guarded by a redraw loop so all four differ.
 * - Signed formatting avoids "+ -" sign glitches in both question and explanation.
 */

export const generator_813 = {
  metadata: {
    id: "813",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1284): before, it always asked for 2x with the same layout, the right side of the
    // second equation could print as "+ 0", one wrong choice (4x, "double-counts the coefficient")
    // was no real slip, and the explanation used headings and dashed bullet lists instead of the
    // standard "Choice X is correct ... Choice Y is incorrect because ..." paragraph. Now the
    // variable asked for (2x or 2y) and which equation holds the negative term vary, no "+ 0"
    // can appear, and the wrong choices are real slips: the variable itself, the sum of the right
    // sides (the constants on the left are dropped), and moving the constant with the wrong sign.
    const withSign = (n: number): string => (n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`);

    const askX = getRandomInt(0, 1) === 1;
    const t = askX ? 'x' : 'y';   // variable whose double is asked for
    const o = askX ? 'y' : 'x';   // variable that cancels when the equations are added
    const negFirst = getRandomInt(0, 1) === 1; // which equation has the negative term

    let c1 = 0, c2 = 0, k = 0, tVal = 0, oVal = 0, r1 = 0, r2 = 0, d = 0;
    let wrongVals: number[] = [];
    let tries = 0;
    do {
      c1 = getRandomInt(2, 7);
      c2 = getRandomInt(1, 7);
      k = getRandomInt(2, 5);
      tVal = getRandomInt(2, 12);
      oVal = getRandomInt(-4, 6);
      const kSign1 = negFirst ? -1 : 1;
      // Equation 1: t + c1 = kSign1*k*o + r1 ; Equation 2: t - c2 = -kSign1*k*o + r2
      r1 = tVal + c1 - kSign1 * k * oVal;
      r2 = tVal - c2 + kSign1 * k * oVal;
      d = c1 - c2;
      wrongVals = [tVal, r1 + r2, r1 + r2 + d];
      tries++;
    } while (
      (oVal === 0 || r1 === 0 || r2 === 0 || d === 0 ||
        new Set([2 * tVal, ...wrongVals]).size < 4) && tries < 500
    );

    const answer = 2 * tVal;
    const sum = r1 + r2;
    const term1 = negFirst ? `-${k}${o}` : `${k}${o}`;
    const term2 = negFirst ? `${k}${o}` : `-${k}${o}`;
    const eq1L = `${t} + ${c1}`;
    const eq1R = `${term1} ${withSign(r1)}`;
    const eq2L = `${t} - ${c2}`;
    const eq2R = `${term2} ${withSign(r2)}`;

    const questionText = `The solution to the given system of equations is $(x, y)$. What is the value of $2${t}$?

$$\\begin{cases} ${eq1L} = ${eq1R} \\\\ ${eq2L} = ${eq2R} \\end{cases}$$`;

    // Step that isolates 2t: undo "+ d" on the left side.
    const combined = `2${t} ${withSign(d)} = ${sum}`;
    const undo = d > 0 ? `Subtracting $${d}$ from both sides` : `Adding $${-d}$ to both sides`;
    const wrongMove = d > 0
      ? `adding $${d}$ to both sides of $${combined}$ instead of subtracting it`
      : `subtracting $${-d}$ from both sides of $${combined}$ instead of adding it`;

    const optionsData = [
      { text: answer.toString(), isCorrect: true, reason: '' },
      { text: tVal.toString(), isCorrect: false,
        reason: `$${tVal}$ is the value of $${t}$, not the value of $2${t}$` },
      { text: sum.toString(), isCorrect: false,
        reason: `$${sum}$ is the sum of the right sides, $${r1} ${withSign(r2)}$, which leaves out the constants $${c1}$ and $-${c2}$ on the left sides` },
      { text: (sum + d).toString(), isCorrect: false,
        reason: `$${sum + d}$ comes from ${wrongMove}` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o2 => o2.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o2 => !o2.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The $${o}$ terms are $${term1}$ and $${term2}$, so adding the two equations eliminates $${o}$. Adding the left sides and the right sides gives $(${eq1L}) + (${eq2L}) = (${eq1R}) + (${eq2R})$, which simplifies to $${combined}$. ${undo} gives $2${t} = ${answer}$. (Then $${t} = ${tVal}$, and substituting into the second equation gives $${tVal} - ${c2} = ${term2} ${withSign(r2)}$, so $${o} = ${oVal}$.) ` +
      incorrectOptions.map(o2 => `Choice ${o2.letter} is incorrect because ${o2.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o2 => ({ text: o2.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

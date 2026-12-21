import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 773
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [max bushes: 164, ratio: 3]
 * - Difficulty factors: [System setup from word problem, constraint translation]
 * - Distractor patterns: [wrong inequality sign on total, reversed ratio]
 * - Constraints: [a + b <= maxTotal, a <= ratio*b]
 * - Question type: [Word Problem -> Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_773 = {
  metadata: {
    id: "773",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1244): it was always azaleas and boxwoods with "no more than" and "at most", so the
    // answer was always a + b <= N and a <= kb; numbers in the stem, reasons and explanation sat
    // outside math; and the reasons did not name the wrong inequality they described. Now the
    // pair of bushes, which bush is compared, and each direction (no more than or at least, at
    // most or at least) vary, values are typeset, and each reason names its wrong inequality.
    const pairs = [
      { p: 'azaleas', v: 'a', q: 'boxwoods', w: 'b' },
      { p: 'hydrangeas', v: 'h', q: 'junipers', w: 'j' },
      { p: 'camellias', v: 'c', q: 'gardenias', w: 'g' },
      { p: 'rhododendrons', v: 'r', q: 'spireas', w: 's' },
      { p: 'hollies', v: 'h', q: 'boxwoods', w: 'b' },
    ];
    const pair = pairs[getRandomInt(0, pairs.length - 1)];
    // Variables are always listed in the same order (first bush, second bush).
    const n1 = pair.p, x1 = pair.v, n2 = pair.q, x2 = pair.w;
    // Which bush is compared to the other.
    const firstIsSubject = getRandomInt(0, 1) === 1;
    const subj = firstIsSubject ? { n: n1, x: x1 } : { n: n2, x: x2 };
    const other = firstIsSubject ? { n: n2, x: x2 } : { n: n1, x: x1 };

    const total = getRandomInt(100, 200);
    const ratio = getRandomInt(2, 5);
    const totalAtMost = getRandomInt(0, 1) === 1;   // "no more than" vs "at least"
    const ratioAtMost = getRandomInt(0, 1) === 1;   // "at most" vs "at least"

    const totalWords = totalAtMost ? 'no more than' : 'at least';
    const totalWrongWords = totalAtMost ? 'at least' : 'no more than';
    const ratioWords = ratioAtMost ? 'at most' : 'at least';
    const tSym = totalAtMost ? '\\leq' : '\\geq';
    const tSymBad = totalAtMost ? '\\geq' : '\\leq';
    const rSym = ratioAtMost ? '\\leq' : '\\geq';

    const sumOK = `${x1} + ${x2} ${tSym} ${total}`;
    const sumBad = `${x1} + ${x2} ${tSymBad} ${total}`;
    const ratioOK = `${subj.x} ${rSym} ${ratio}${other.x}`;
    const ratioBad = `${other.x} ${rSym} ${ratio}${subj.x}`; // comparison reversed

    const sumBadWhy = `$${sumBad}$ means ${totalWrongWords} $${total}$ bushes in total, but there will be ${totalWords} $${total}$ bushes`;
    const ratioBadWhy = `$${ratioBad}$ says the number of ${other.n} is ${ratioWords} $${ratio}$ times the number of ${subj.n}, which reverses the comparison`;

    // Each option carries its own reason so the explanation stays right after shuffling.
    // Fixed (Q1244 browser check): a newline inside a choice does not break the line on the site,
    // so the two inequalities ran together. Each system is now one aligned block on two lines.
    const sys2 = (a: string, b: string) => `$\\begin{aligned} & ${a} \\\\ & ${b} \\end{aligned}$`;
    const optionsData = [
      { text: sys2(sumOK, ratioOK), isCorrect: true, reason: '' },
      { text: sys2(sumBad, ratioOK), isCorrect: false, reason: sumBadWhy },
      { text: sys2(sumOK, ratioBad), isCorrect: false, reason: ratioBadWhy },
      { text: sys2(sumBad, ratioBad), isCorrect: false,
        reason: `$${sumBad}$ means ${totalWrongWords} $${total}$ bushes in total instead of ${totalWords} $${total}$, and $${ratioBad}$ reverses the comparison by making the number of ${other.n} ${ratioWords} $${ratio}$ times the number of ${subj.n}` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The total number of bushes planted is $${x1} + ${x2}$, and there will be ${totalWords} $${total}$ bushes, so $${sumOK}$. The number of ${subj.n}, $${subj.x}$, will be ${ratioWords} $${ratio}$ times the number of ${other.n}, $${other.x}$, so $${ratioOK}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `A city employee will plant two types of bushes, ${n1} and ${n2}, in a park. There will be ${totalWords} $${total}$ bushes planted in all, and the number of ${subj.n} planted will be ${ratioWords} $${ratio}$ times the number of ${other.n} planted. Which of the following systems of inequalities best represents this situation, where $${x1}$ is the number of ${n1} that will be planted and $${x2}$ is the number of ${n2} that will be planted?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

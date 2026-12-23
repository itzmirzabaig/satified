import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 807
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [operations with x+7 and 2y]
 * - Difficulty factors: [Translating words to equations]
 * - Distractor patterns: [Various equation orderings]
 * - Constraints: [Correct phrase translation]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_807 = {
  metadata: {
    id: "807",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1278): each choice put two equations on separate lines with a newline, which does not
    // break a choice on the site, so they ran together; one wrong choice combined two slips; the
    // explanation was a markdown list that did not use the Choice ... is correct format and had
    // values outside math; and it was always x in the sum and y less than x. Now each system is an
    // aligned block, which variable is in the sum and which is smaller vary, each wrong choice is
    // one real slip with a reason naming its equation, and the explanation uses the standard format.
    const n1 = getRandomInt(3, 10);
    const n2 = getRandomInt(2, 8);
    const k = getRandomInt(2, 4);

    // First sentence: the sum of s and n1 is k times as large as o.
    const sumFirstIsX = getRandomInt(0, 1) === 1;
    const s = sumFirstIsX ? 'x' : 'y';
    const o = sumFirstIsX ? 'y' : 'x';
    // Second sentence: t is n2 less than u.
    const smallIsY = getRandomInt(0, 1) === 1;
    const t = smallIsY ? 'y' : 'x';
    const u = smallIsY ? 'x' : 'y';

    const eq1 = `${s} + ${n1} = ${k}${o}`;
    const eq1Bad = `${k}(${s} + ${n1}) = ${o}`;     // k put on the wrong side
    const eq2 = `${t} = ${u} - ${n2}`;
    const eq2Order = `${t} = ${n2} - ${u}`;          // subtraction written in the wrong order
    const eq2Swap = `${u} = ${t} - ${n2}`;           // wrong number made smaller

    const sys2 = (a: string, b: string) => `$\\begin{aligned} & ${a} \\\\ & ${b} \\end{aligned}$`;
    const optionsData = [
      { text: sys2(eq1, eq2), isCorrect: true, reason: '' },
      { text: sys2(eq1Bad, eq2), isCorrect: false,
        reason: `$${eq1Bad}$ says $${o}$ is $${k}$ times as large as the sum of $${s}$ and $${n1}$, which reverses the comparison in the first sentence` },
      { text: sys2(eq1, eq2Order), isCorrect: false,
        reason: `$${eq2Order}$ subtracts in the wrong order; $${n2} - ${u}$ is $${u}$ less than $${n2}$, not $${n2}$ less than $${u}$` },
      { text: sys2(eq1, eq2Swap), isCorrect: false,
        reason: `$${eq2Swap}$ says $${u}$ is $${n2}$ less than $${t}$, which makes the wrong number the smaller one` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o2 => o2.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o2 => !o2.isCorrect);

    const questionText = `The sum of a number $${s}$ and $${n1}$ is $${k}$ times as large as a number $${o}$. The number $${t}$ is $${n2}$ less than the number $${u}$. Which system of equations represents this situation?`;

    const explanation = `Choice ${correctOption.letter} is correct. The sum of $${s}$ and $${n1}$ is $${s} + ${n1}$, and $${k}$ times as large as $${o}$ is $${k}${o}$, so the first equation is $${eq1}$. The number $${t}$ is $${n2}$ less than $${u}$, so $${t}$ equals $${u}$ minus $${n2}$, and the second equation is $${eq2}$. ` +
      incorrectOptions.map(o2 => `Choice ${o2.letter} is incorrect because ${o2.reason}.`).join(' ');

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o2 => ({ text: o2.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

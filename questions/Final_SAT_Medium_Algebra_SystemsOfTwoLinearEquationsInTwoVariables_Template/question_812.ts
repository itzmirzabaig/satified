import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 812
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 1-3 (simple), results: 12 (double-digit)]
 * - Difficulty factors: [Substitution, asks for expression value not variable]
 * - Distractor patterns: [24, 15, 12, 5 - multiples and nearby values]
 * - Constraints: [Clean arithmetic, integer solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_812 = {
  metadata: {
    id: "812",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1283): two wrong choices were no real slips (double the answer, and the answer
    // plus 3 with the false reason that it "does not satisfy the system"), the explanation did
    // not open with "Choice X is correct." or use "incorrect because" reasons, it numbered the
    // equations as "1) 2)" in prose and used "we", and the second equation always had 2x while
    // the question always asked about x. Now the second coefficient (1 to 4), the term order,
    // and which variable is substituted (asking for a multiple of x or of y) vary; the wrong
    // choices are the value of the asked variable alone, the value of the other variable, and
    // the expression evaluated with the other variable's value, each reason naming its value.
    const c = getRandomInt(2, 6);      // first equation: u = c v
    const a = getRandomInt(1, 4);      // second equation: a v + u = S
    const v0 = getRandomInt(2, 9);     // value of the variable the question asks about
    const k = a + c;                   // asked expression is k v
    const S = k * v0;                  // answer
    const u0 = c * v0;                 // value of the other variable u
    const kU = k * u0;                 // k times the wrong variable

    // Which variable is given in terms of the other in the first equation.
    const yFirst = getRandomInt(0, 1) === 1;
    const u = yFirst ? 'y' : 'x';
    const v = yFirst ? 'x' : 'y';
    const aV = a === 1 ? v : `${a}${v}`;
    const aV0 = a === 1 ? `${v0}` : `${a}(${v0})`;
    const eq1 = `${u} = ${c}${v}`;
    // Term order in the second equation varies.
    const vFirst = getRandomInt(0, 1) === 1;
    const eq2 = vFirst ? `${aV} + ${u} = ${S}` : `${u} + ${aV} = ${S}`;
    const asked = `${k}${v}`;

    const optionsData = [
      { value: S, isCorrect: true, reason: '' },
      { value: v0, isCorrect: false, reason: `$${v0}$ is the value of $${v}$, not of $${asked}$` },
      { value: u0, isCorrect: false, reason: `$${u0}$ is the value of $${u}$, not of $${asked}$` },
      { value: kU, isCorrect: false, reason: `$${kU}$ is the value of $${k}${u}$; it uses the value of $${u}$, $${u0}$, in place of the value of $${v}$, $${v0}$` },
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `${opt.value}`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const substituted = vFirst ? `${aV} + ${c}${v} = ${S}` : `${c}${v} + ${aV} = ${S}`;
    const checkLine = vFirst ? `${aV0} + ${u0} = ${S}` : `${u0} + ${aV0} = ${S}`;
    const explanation = `Choice ${correctOption.letter} is correct. The first equation gives $${u}$ in terms of $${v}$, so substitute $${c}${v}$ for $${u}$ in the second equation: $${substituted}$. Combining like terms gives $${asked} = ${S}$, so the value of $${asked}$ is $${S}$. As a check, $${asked} = ${S}$ gives $${v} = ${v0}$, so $${u} = ${c}(${v0}) = ${u0}$, and $${checkLine}$ is true. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `The solution to the given system of equations is $(x, y)$. What is the value of $${asked}$?\n\n$${eq1}$\n$${eq2}$`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

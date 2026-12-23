import { getRandomInt, getRandomNonZeroInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 820
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients small integers]
 * - Difficulty factors: [Substitution, asks for x - y]
 * - Constraints: [Integer solution, negative x]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_820 = {
  metadata: {
    id: "820",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed: before, wrong choices had no reasons and two were answer + 2 and
    // answer - 2 (not real slips), the second equation could show "+ 0" and the
    // explanation could show "-1x", choices were untypeset, and every draw used
    // 3y, a negative x and asked for x - y. Now the coefficient of y, the signs,
    // and the asked expression (x - y, x + y or y - x) vary, every wrong choice
    // is a real slip with a reason naming its value, and all values are typeset.
    // Answer first construction: y = m1*x + b1 and k*y = m2*x + b2 with
    // (k*m1 - m2)x = b2 - k*b1 giving an exact integer x.
    const k = getRandomElement([2, 3, 4]);
    const askKind = getRandomElement(['x - y', 'x + y', 'y - x']);
    let m1 = 0, b1 = 0, x = 0, y = 0, m2 = 0, b2 = 0, coeffX = 0, guard = 0;
    do {
      m1 = getRandomInt(2, 5) * (Math.random() < 0.7 ? 1 : -1);
      b1 = getRandomNonZeroInt(-15, 15);
      x = getRandomNonZeroInt(-9, 9);
      y = m1 * x + b1;
      m2 = getRandomInt(2, 12);
      coeffX = k * m1 - m2;
      b2 = k * y - m2 * x;
      guard++;
    } while (
      guard < 500 &&
      (y === 0 || x === y || x === -y || x === 2 * y || y === 2 * x || // keep x, y, x - y, x + y, y - x all distinct and nonzero
        Math.abs(coeffX) < 2 || // unique solution with a real division step (no 0x, 1x or -1x)
        b2 === 0 || b2 - k * b1 === 0) // no "+ 0" and no "= 0" step
    );
    if (guard >= 500) { m1 = 4; b1 = 9; x = -8; y = -23; m2 = k * 4 - 5; coeffX = k * m1 - m2; b2 = k * y - m2 * x; }

    const val: Record<string, number> = { 'x - y': x - y, 'x + y': x + y, 'y - x': y - x };
    const answer = val[askKind];
    const yP = y < 0 ? `(${y})` : `${y}`;
    const xP = x < 0 ? `(${x})` : `${x}`;
    const evalText: Record<string, string> = {
      'x - y': `${x} - ${yP}`,
      'x + y': `${x} + ${yP}`,
      'y - x': `${y} - ${xP}`
    };

    // Wrong choices: real slips only. Values are distinct by the loop above.
    const pool: { value: number; reason: string }[] = [
      { value: x, reason: `$${x}$ is the value of $x$ alone, not the value of $${askKind}$` },
      { value: y, reason: `$${y}$ is the value of $y$ alone, not the value of $${askKind}$` }
    ];
    const slipText: Record<string, Record<string, string>> = {
      'x - y': {
        'y - x': 'which subtracts in the wrong order',
        'x + y': 'which adds $y$ instead of subtracting it'
      },
      'x + y': {
        'x - y': 'which subtracts $y$ instead of adding it',
        'y - x': 'which subtracts $x$ instead of adding it'
      },
      'y - x': {
        'x - y': 'which subtracts in the wrong order',
        'x + y': 'which adds $x$ instead of subtracting it'
      }
    };
    for (const other of Object.keys(slipText[askKind])) {
      pool.push({ value: val[other], reason: `$${val[other]}$ is the value of $${other}$, ${slipText[askKind][other]}` });
    }
    const wrong = shuffle(pool).slice(0, 3);

    const optionsData = [
      { text: `$${answer}$`, isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: `$${w.value}$`, isCorrect: false, reason: w.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
    const m1Term = m1 === -1 ? '-x' : `${m1}x`;
    const line1 = `${m1Term} ${signed(b1)}`;
    const line2 = `${m2}x ${signed(b2)}`;
    const kb1 = k * b1;
    const rhs = b2 - kb1;

    const questionText = `$\\begin{cases} y = ${line1} \\\\ ${k}y = ${line2} \\end{cases}$\n\nThe solution to the given system of equations is $(x, y)$. What is the value of $${askKind}$?`;

    const explanation = `Choice ${correctOption.letter} is correct. Substituting $${line1}$ for $y$ in the second equation gives $${k}(${line1}) = ${line2}$. Distributing $${k}$ gives $${k * m1}x ${signed(kb1)} = ${line2}$. Subtracting $${m2}x$ from both sides and then ${kb1 > 0 ? `subtracting $${kb1}$ from` : `adding $${-kb1}$ to`} both sides gives $${coeffX}x = ${rhs}$. Dividing both sides by $${coeffX}$ gives $x = ${x}$. Substituting $${x}$ for $x$ in the first equation gives $y = ${m1}(${x}) ${signed(b1)} = ${y}$. Therefore, $${askKind} = ${evalText[askKind]} = ${answer}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

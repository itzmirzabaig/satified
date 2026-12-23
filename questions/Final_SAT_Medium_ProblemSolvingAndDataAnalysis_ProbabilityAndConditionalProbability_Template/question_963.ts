import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 963
 *
 * Two way table (department x highest education level). Given the person works
 * in one department, find the probability of one education level.
 *
 * Fixed: the stem said "The table above", wrong choices had no reasons, the
 * explanation showed "2/5 = 2/5" when the fraction was already reduced, and it
 * always asked about Human Resources and master's degrees. Now the department
 * pair, the given department and the asked level vary, each wrong choice is a
 * real slip (wrong denominator, reversed condition, complement, department share)
 * with a reason naming its values, and all four choices are distinct by value.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

const frac = (n: number, d: number) => {
  const g = gcd(n, d);
  return `$\\frac{${n / g}}{${d / g}}$`;
};

const fracSteps = (n: number, d: number) => {
  const g = gcd(n, d);
  return g > 1 ? `$\\frac{${n}}{${d}} = \\frac{${n / g}}{${d / g}}$` : `$\\frac{${n}}{${d}}$`;
};

const DEPT_PAIRS: [string, string][] = [
  ['Human Resources', 'Accounting'],
  ['Marketing', 'Engineering'],
  ['Sales', 'Research'],
  ['Finance', 'Customer Service'],
  ['Legal', 'Information Technology']
];

const LEVELS = [
  { row: "Bachelor's degree", phrase: "a bachelor's degree" },
  { row: "Master's degree", phrase: "a master's degree" }
];

export const generator_963 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 200; attempt++) {
      const [deptA, deptB] = DEPT_PAIRS[getRandomInt(0, DEPT_PAIRS.length - 1)];
      // counts[level][dept]
      const counts = [
        [getRandomInt(3, 9), getRandomInt(3, 9)],
        [getRandomInt(2, 9), getRandomInt(2, 9)]
      ];
      const d = getRandomInt(0, 1); // given department
      const l = getRandomInt(0, 1); // asked level
      const deptName = d === 0 ? deptA : deptB;
      const level = LEVELS[l];
      const other = LEVELS[1 - l];

      const cell = counts[l][d];
      const otherCell = counts[1 - l][d];
      const deptTotal = cell + otherCell;
      const levelTotal = counts[l][0] + counts[l][1];
      const total = counts[0][0] + counts[0][1] + counts[1][0] + counts[1][1];

      const pool = [
        {
          n: cell, dd: total,
          reason: `${frac(cell, total)} is ${cell} divided by all ${total} people in both departments, which is the probability that a person chosen from the whole group works in ${deptName} and has ${level.phrase}, not the probability for a person already known to work in ${deptName}`
        },
        {
          n: cell, dd: levelTotal,
          reason: `${frac(cell, levelTotal)} is ${cell} divided by the ${levelTotal} people in both departments with ${level.phrase}, which reverses the condition and gives the probability that a person with ${level.phrase} works in ${deptName}`
        },
        {
          n: otherCell, dd: deptTotal,
          reason: `${frac(otherCell, deptTotal)} is the ${otherCell} people in ${deptName} with ${other.phrase} divided by the ${deptTotal} people in ${deptName}, which is the probability of the other level of education`
        },
        {
          n: deptTotal, dd: total,
          reason: `${frac(deptTotal, total)} is the ${deptTotal} people in ${deptName} divided by all ${total} people, which is the probability that the person works in ${deptName}, not the probability of the level of education`
        }
      ];

      const correctVal = cell / deptTotal;
      const chosen: typeof pool = [];
      const seen = [correctVal];
      for (const p of shuffle(pool)) {
        const v = p.n / p.dd;
        if (seen.some(s => Math.abs(s - v) < 1e-9)) continue;
        seen.push(v);
        chosen.push(p);
        if (chosen.length === 3) break;
      }
      if (chosen.length < 3) continue;

      const correctText = frac(cell, deptTotal);
      const optionsData = [
        { text: correctText, isCorrect: true, reason: '' },
        ...chosen.map(p => ({ text: frac(p.n, p.dd), isCorrect: false, reason: p.reason }))
      ];
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const td = 'border: 1px solid currentColor; padding: 8px;';
      const tableCode = `<table style="border-collapse: collapse; margin: 0 auto; text-align: center; background: transparent; width: 100%; max-width: 400px;">
  <thead>
    <tr>
      <th style="${td}">Level of Education</th>
      <th style="${td}">${deptA}</th>
      <th style="${td}">${deptB}</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="${td}">${LEVELS[0].row}</td>
      <td style="${td}">${counts[0][0]}</td>
      <td style="${td}">${counts[0][1]}</td>
    </tr>
    <tr>
      <td style="${td}">${LEVELS[1].row}</td>
      <td style="${td}">${counts[1][0]}</td>
      <td style="${td}">${counts[1][1]}</td>
    </tr>
  </tbody>
</table>`;

      return {
        questionText: `The table shows the number of people who work in the ${deptA} and ${deptB} departments of a company and the highest level of education they have completed. A person from one of these departments is to be chosen at random. If the person chosen works in the ${deptName} department, what is the probability that the highest level of education the person completed is ${level.phrase}?`,
        figureCode: tableCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctText,
        explanation: `Choice ${correctOption.letter} is correct. Since the person is known to work in ${deptName}, only the ${deptName} column matters. That column has $${cell} + ${otherCell} = ${deptTotal}$ people, and ${cell} of them have ${level.phrase} as their highest level of education. Therefore, the probability is ${fracSteps(cell, deptTotal)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('question_963: could not draw distinct choices');
  }
};

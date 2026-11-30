import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

export const generator_1217 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Before: the constant of h could be 0 (shown as +0), one choice was the answer
    // plus 2 with a reason that did not match, the table mixed a fraction with a
    // decimal, and the explanation was a stack of equations.
    const slope = getRandomInt(3, 8);
    const x1 = -getRandomInt(3, 6); // x-intercept, so f(x1) = 0
    const yIntercept = -slope * x1;

    // Shift constant for h(x) = f(x) - k. k differs from the y-intercept so that the
    // constant of h is never 0.
    let k = getRandomInt(10, 20);
    while (k === yIntercept) k = getRandomInt(10, 20);
    const newIntercept = yIntercept - k;

    // Middle point: x1 + 1/5, so f(x) = slope/5 exactly. Both are shown as fractions.
    const x2Display = `-\\frac{${Math.abs(x1) * 5 - 1}}{5}`;
    const y2Display = slope === 5 ? '1' : `\\frac{${slope}}{5}`;

    const cell = 'border: 1px solid currentColor; padding: 10px;';
    const row = (x: string, y: string) => `<tr><td style="${cell}">$${x}$</td><td style="${cell}">$${y}$</td></tr>`;
    const tableHTML = `
      <div style="width: 100%; display: flex; justify-content: center; margin-bottom: 20px;">
        <table style="border-collapse: collapse; text-align: center; background: transparent; color: inherit; font-variant-numeric: tabular-nums;">
          <thead>
            <tr>
              <th style="${cell} width: 80px;">$x$</th>
              <th style="${cell} width: 80px;">$f(x)$</th>
            </tr>
          </thead>
          <tbody>
            ${row(`${x1}`, '0')}
            ${row(x2Display, y2Display)}
            ${row('0', `${yIntercept}`)}
          </tbody>
        </table>
      </div>
    `;

    const line = (c: number) => `${slope}x ${c < 0 ? '-' : '+'} ${Math.abs(c)}`;

    // The four constants b - k, b + k, b and -k are always different, since b and k
    // are positive and b is not equal to k.
    const optionsData = [
      { text: `$h(x) = ${line(newIntercept)}$`, isCorrect: true, reason: '' },
      { text: `$h(x) = ${line(yIntercept + k)}$`, isCorrect: false, reason: `$${line(yIntercept + k)}$ is equal to $f(x) + ${k}$, which adds ${k} instead of subtracting it` },
      { text: `$h(x) = ${line(yIntercept)}$`, isCorrect: false, reason: `$${line(yIntercept)}$ is equal to $f(x)$, so ${k} has not been subtracted` },
      { text: `$h(x) = ${line(-k)}$`, isCorrect: false, reason: `$${line(-k)}$ subtracts ${k} from $${slope}x$ and leaves out the constant ${yIntercept} in $f(x)$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    return {
      questionText: `For the linear function $f$, the table shows three values of $x$ and their corresponding values of $f(x)$. If $h(x) = f(x) - ${k}$, which equation defines $h$?`,
      figureCode: tableHTML,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $f$ is a linear function, it can be written as $f(x) = mx + b$, where $m$ is the slope of the graph of $y = f(x)$ and $(0, b)$ is its y-intercept. The table shows that $f(0) = ${yIntercept}$, so $b = ${yIntercept}$. It also shows that $f(${x1}) = 0$. Substituting $${x1}$ for $x$, $0$ for $f(x)$, and $${yIntercept}$ for $b$ in $f(x) = mx + b$ gives $0 = ${x1}m + ${yIntercept}$. Adding $${-x1}m$ to both sides gives $${-x1}m = ${yIntercept}$, and dividing both sides by $${-x1}$ gives $m = ${slope}$. Therefore, $f(x) = ${line(yIntercept)}$. Substituting $${line(yIntercept)}$ for $f(x)$ in $h(x) = f(x) - ${k}$ gives $h(x) = ${line(yIntercept)} - ${k}$, or $h(x) = ${line(newIntercept)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

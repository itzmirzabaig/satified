import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 742
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [h=1,f(h)=155; h=3,f(h)=285, slope=65, intercept=90]
 * - Difficulty factors: [Finding equation from two points in table]
 * - Distractor patterns: [A = inverted, B = swapped slope/intercept, D = wrong values]
 * - Constraints: [Table data must be consistent]
 * - Question type: [Table in Question→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_742 = {
  metadata: {
    id: "742",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1213): the choices were plain text instead of $...$ math; no reason named a value;
  // when the two jobs were 1 hour apart the "total change as the slope" choice matched the
  // answer and was swapped for a made-up choice (slope + 5), and the same fallback was used
  // when the slope equaled the fixed fee; the table headers and values were not typeset; and
  // it was always a plumber. Now the jobs are 2 to 4 hours apart, a redraw loop keeps the four
  // choices distinct with no fallback, each wrong choice is a real slip whose reason names its
  // values, the table is typeset, and the worker varies.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
    const eqOf = (slope: number, c: number) => `$f(h) = ${slope}h${term(c)}$`;
    const workers = ['a plumber', 'an electrician', 'a mechanic', 'an appliance repair technician', 'a locksmith'];

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: f(h) = m h + b, the hourly rate m and a fixed fee b.
      const worker = workers[getRandomInt(0, workers.length - 1)];
      const h1 = getRandomInt(1, 3);
      const dh = getRandomInt(2, 4);
      const h2 = h1 + dh;
      const m = getRandomInt(50, 80);
      const b = getRandomInt(60, 120);
      const f1 = m * h1 + b;
      const f2 = m * h2 + b;
      const dF = f2 - f1;
      const bNoDivide = f1 - dF * h1;   // constant that fits slope dF through (h1, f1)
      if (m === b || bNoDivide === 0) continue;

      // STEP 2: options. Each wrong choice is a real slip.
      const optionsData = [
        { text: eqOf(m, b), isCorrect: true, reason: '' },
        { text: eqOf(b, m), isCorrect: false,
          reason: `it swaps the two values: it uses $${b}$, the charge when $h = 0$, as the slope and $${m}$, the charge per hour, as the constant term` },
        { text: eqOf(m, f1), isCorrect: false,
          reason: `it uses $${f1}$, the value of $f(h)$ when $h = ${h1}$, as the constant term, but the constant term is the value of $f(h)$ when $h = 0$` },
        { text: eqOf(dF, bNoDivide), isCorrect: false,
          reason: `its slope, $${dF}$, is the change in $f(h)$ from $h = ${h1}$ to $h = ${h2}$, which still has to be divided by the change in $h$, $${dh}$` }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 3: Build the table (typeset headers and values).
      const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
      const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">$h$</th><th style="${cell}">$f(h)$</th></tr></thead><tbody><tr><td style="${cell}">$${h1}$</td><td style="${cell}">$${f1}$</td></tr><tr><td style="${cell}">$${h2}$</td><td style="${cell}">$${f2}$</td></tr></tbody></table>`;

      // STEP 4: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 5: Return question data.
      return {
        questionText: `The table gives the number of hours, $h$, of labor and ${worker}'s total charge, $f(h)$, in dollars, for two different jobs. The total charge is a linear function of the number of hours of labor. Which equation defines $f$? ${tableCode}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. A linear function can be written as $f(h) = mh + b$, where $m$ is the slope and $b$ is the value of $f(h)$ when $h = 0$. Using the two rows of the table, the slope is $m = \\frac{${f2} - ${f1}}{${h2} - ${h1}} = \\frac{${dF}}{${dh}} = ${m}$. Substituting the point $(${h1}, ${f1})$ into $f(h) = ${m}h + b$ gives $${f1} = ${m}(${h1}) + b$, so $b = ${f1} - ${m * h1} = ${b}$. Therefore, ${eqOf(m, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_742: no valid draw');
  }
};

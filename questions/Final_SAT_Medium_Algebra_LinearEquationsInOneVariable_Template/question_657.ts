import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 657
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [regular hours: 8, overtime multiplier: 1.5, total hours: 10-14]
 * - Difficulty factors: [Piecewise pay calculation, setting up equation]
 * - Constraints: [Total = 8p + 1.5p*(total-8)]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - The wrong choices were the answer minus 0.75, plus 0.75 and plus 1.25, so no
 *   mistake led to them and only the answer ended in .00. They now come from real
 *   mistakes with the overtime pay, and wages are drawn so that every choice is
 *   an exact number of cents.
 * - No wrong choice had a reason; each one now has its own.
 * - "regular-hours earnings" lost its hyphen.
 */

export const generator_657 = {
  metadata: {
    id: "657",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const money = (c: number) => (c / 100).toFixed(2);

    // Everything is in cents. Total earnings = 8p + 1.5p(extra) = coeff * p.
    // Redraw until the earnings and three wrong choices are whole cents and all
    // four choices are different.
    let hours = 10, wage = 1250, earnings = 13750;
    let wrong = [
      { cents: 1375, reason: '$13.75$ is the result of dividing the total earnings by all $10$ hours, which ignores the higher overtime wage' },
      { cents: 1875, reason: '$18.75$ is the overtime wage, in dollars per hour, not the regular hourly wage' },
      { cents: 1345, reason: '$13.45$ is the result of adding $1.5$ dollars to the regular hourly wage for overtime hours instead of multiplying the regular hourly wage by $1.5$' }
    ];
    for (let tries = 0; tries < 3000; tries++) {
      const t = getRandomInt(10, 14);
      const p = 25 * getRandomInt(40, 120);        // 10.00 to 30.00 dollars
      const extra = t - 8;
      const e = (8 + 1.5 * extra) * p;
      if (!Number.isInteger(e)) continue;
      const pool = [
        { cents: e / t, slip: `the result of dividing the total earnings by all $${t}$ hours, which ignores the higher overtime wage` },
        { cents: 1.5 * p, slip: `the overtime wage, in dollars per hour, not the regular hourly wage` },
        { cents: (e - 150 * extra) / t, slip: `the result of adding $1.5$ dollars to the regular hourly wage for overtime hours instead of multiplying the regular hourly wage by $1.5$` },
        { cents: e / 8, slip: `the result of dividing the total earnings by only the first $8$ hours` },
        { cents: e / (1.5 * t), slip: `the result of using $1.5$ times the regular hourly wage for all $${t}$ hours instead of for only $${extra}$ hours` },
        { cents: e / (12 + extra), slip: `the result of using $1.5$ times the regular hourly wage for the first $8$ hours instead of for the other $${extra}$ hours` }
      ].filter(w => Math.abs(w.cents - Math.round(w.cents)) < 1e-6)
        .map(w => ({ cents: Math.round(w.cents), reason: `$${money(Math.round(w.cents))}$ is ${w.slip}` }));
      if (pool.length < 3) continue;
      const picked = shuffle(pool).slice(0, 3);
      if (new Set([p, ...picked.map(w => w.cents)]).size !== 4) continue;
      hours = t; wage = p; earnings = e; wrong = picked;
      break;
    }
    const overtime = hours - 8;
    const overtimeCoeff = 1.5 * overtime;
    const coeff = 8 + overtimeCoeff;

    const optionsData = [
      { text: `$${money(wage)}$`, isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: `$${money(w.cents)}$`, isCorrect: false, reason: w.reason }))
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. The employee worked $8$ hours at the regular wage and $${hours} - 8 = ${overtime}$ hours at the overtime wage. The regular hours pay $8p$ dollars. The overtime wage is $1.5p$ dollars per hour, so the overtime hours pay $${overtime}(1.5p) = ${overtimeCoeff}p$ dollars. The total earnings were \\$${money(earnings)}, so $8p + ${overtimeCoeff}p = ${money(earnings)}$, or $${coeff}p = ${money(earnings)}$. Dividing both sides by $${coeff}$ gives $p = ${money(wage)}$, so the regular hourly wage is \\$${money(wage)} per hour. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `An employee's regular wage is $p$ dollars per hour for the first $8$ hours of work in a day, plus $1.5$ times the regular hourly wage for any work in excess of $8$ hours that day. On a given day, the employee worked for $${hours}$ hours, and the total earnings for that day were \\$${money(earnings)}. What is the employee's regular hourly wage, in dollars per hour?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

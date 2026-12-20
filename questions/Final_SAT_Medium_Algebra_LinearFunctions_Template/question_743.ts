import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 743
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [points: (0,3) and (7,31), slope: 4, intercept: 3]
 * - Difficulty factors: [Finding slope from two points, identifying y-intercept]
 * - Distractor patterns: [A = wrong slope + wrong intercept, B = wrong slope + wrong intercept, D = x-coord as slope]
 * - Constraints: [Points must give integer slope]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_743 = {
  metadata: {
    id: "743",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: reasons named no values ("has the wrong slope and y-intercept"), two wrong choices were
  // made up (slope + 2 with intercept b + x2, slope - 1 with intercept b + y2) and could show "1x",
  // the explanation printed a plain "y-intercept is 4", choices were not typeset, and every draw had
  // a positive slope and intercept with the y-intercept point always listed first. Now the slope and
  // intercept can have either sign, the function name and point order vary, choices are typeset, and
  // each wrong choice is a real slip (run over rise, slope and intercept switched, the other point's
  // y-coordinate used as the intercept) with a reason naming its value. A redraw loop keeps the
  // choices distinct and avoids 1x, +0 and -1x.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    for (let attempt = 0; attempt < 500; attempt++) {
      const fn = getRandomElement(['f', 'g', 'h']);
      const m = getRandomElement([1, -1]) * getRandomInt(2, 6);
      const b = getRandomElement([1, -1]) * getRandomInt(2, 9);
      const x2 = getRandomInt(2, 9);
      const y2 = b + m * x2;
      const dy = y2 - b;
      if (b === m || y2 === 0) continue;

      const eq = (coef: string, c: number) => `${fn}(x) = ${coef}x${term(c)}`;
      const invTex = `${m < 0 ? '-' : ''}\\frac{1}{${Math.abs(m)}}`;
      // The run-over-rise fraction, with the sign in front instead of in the denominator.
      const invFrac = dy < 0 ? `-\\frac{${x2}}{${-dy}}` : `\\frac{${x2}}{${dy}}`;
      const correctEq = eq(`${m}`, b);
      const invEq = eq(invTex, b);
      const swapEq = eq(`${b}`, m);
      const y2Eq = eq(`${m}`, y2);

      type Opt = { text: string; isCorrect: boolean; reason: string };
      const optionsData: Opt[] = [
        { text: correctEq, isCorrect: true, reason: '' },
        {
          text: invEq,
          isCorrect: false,
          reason: `$${invEq}$ uses $${invFrac} = ${invTex}$ as the slope, which divides the change in $x$, $${x2}$, by the change in $y$, $${dy}$, instead of the change in $y$ by the change in $x$`
        },
        {
          text: swapEq,
          isCorrect: false,
          reason: `$${swapEq}$ switches the slope and the $y$-intercept; the slope is $${m}$ and the $y$-intercept is $${b}$, not the other way around`
        },
        {
          text: y2Eq,
          isCorrect: false,
          reason: `$${y2Eq}$ uses $${y2}$, the $y$-coordinate of $(${x2}, ${y2})$, as the $y$-intercept; the $y$-intercept is the $y$-coordinate of the point where $x = 0$, which is $${b}$`
        }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const p0 = `$(0, ${b})$`;
      const p2 = `$(${x2}, ${y2})$`;
      const points = getRandomElement([true, false]) ? `${p0} and ${p2}` : `${p2} and ${p0}`;

      return {
        questionText: `In the $xy$-plane, the graph of the linear function $${fn}$ contains the points ${points}. Which equation defines $${fn}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: `$${o.text}$` })),
        correctAnswer: `$${correctEq}$`,
        explanation: `Choice ${correctOption.letter} is correct. The point $(0, ${b})$ is on the $y$-axis, so the $y$-intercept of the graph is $${b}$. From $(0, ${b})$ to $(${x2}, ${y2})$, $y$ changes by $${y2} - ${par(b)} = ${dy}$ and $x$ changes by $${x2}$, so the slope is $m = \\frac{${dy}}{${x2}} = ${m}$. Therefore, $${correctEq}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_743: no valid draw');
  }
};

import { getRandomInt, getRandomNonZeroInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 805
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slope: 2, intercepts: 10 and -1]
 * - Difficulty factors: [Parallel lines recognition, no solution concept]
 * - Distractor patterns: [Zero, Exactly one, Exactly two, Infinitely many]
 * - Constraints: [Same slope, different intercepts = parallel = no solution]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_805 = {
  metadata: {
    id: "805",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1276): the answer was always Zero, the second line was always y = mx minus a number with
    // the same slope in plain view, the slope could print as 1x, the explanation used a "1) ... 2)" list
    // and said "Choice D (Zero) is correct", and the reasons were not in the "is incorrect because" form
    // and named no student slip. Now the answer can be Zero, Exactly one or Infinitely many, one equation
    // is a multiple (ky = ...) so the student must divide by k to compare slopes and y-intercepts, signs
    // and order vary, the question asks about intersection points or solutions, and each wrong choice is
    // a real slip (forgetting to divide by k, comparing only the slopes, counting the equations).
    const fmtX = (c: number): string => (c === 1 ? 'x' : c === -1 ? '-x' : `${c}x`);
    const fmtConst = (c: number): string => (c > 0 ? ` + ${c}` : ` - ${-c}`);
    const line = (k: number, m: number, b: number): string =>
      `${k === 1 ? 'y' : `${k}y`} = ${fmtX(k * m)}${fmtConst(k * b)}`;

    const kind = getRandomElement(['zero', 'one', 'infinite'] as const);
    const k = getRandomInt(2, 4);
    let m = 0, b = 0, m2 = 0, c = 0, x0 = 0;
    for (let tries = 0; tries < 1000; tries++) {
      b = getRandomNonZeroInt(-12, 12);
      if (kind === 'one') {
        // The scaled line has slope m / k, so a student who forgets to divide sees equal x coefficients.
        m2 = getRandomNonZeroInt(-3, 3);
        m = k * m2;
        x0 = getRandomNonZeroInt(-4, 4);
        c = b + (m - m2) * x0;
      } else {
        m = getRandomNonZeroInt(-6, 6);
        m2 = m;
        c = kind === 'infinite' ? b : getRandomNonZeroInt(-12, 12);
      }
      if (c === 0 || Math.abs(c) > 15) continue;
      if (kind === 'zero' && c === b) continue;
      break;
    }
    const y0 = m * x0 + b;

    const eqY = line(1, m, b);            // y = mx + b
    const eqK = line(k, m2, c);           // ky = (k m2)x + kc
    const eqKDivided = line(1, m2, c);    // y = m2 x + c
    const kFirst = Math.random() < 0.5;
    const first = kFirst ? eqK : eqY;
    const second = kFirst ? eqY : eqK;

    const asksSolutions = Math.random() < 0.5;
    const questionText = asksSolutions
      ? `$$\\begin{cases} ${first} \\\\ ${second} \\end{cases}$$\n\nHow many solutions does the given system of equations have?`
      : `At how many points do the graphs of the given equations intersect in the $xy$-plane?\n\n$$\\begin{cases} ${first} \\\\ ${second} \\end{cases}$$`;

    const correctText = kind === 'zero' ? 'Zero' : kind === 'one' ? 'Exactly one' : 'Infinitely many';
    const countWord = asksSolutions ? 'solutions' : 'points of intersection';

    const reasons: Record<string, string> = {};
    if (kind === 'zero') {
      reasons['Exactly one'] = `exactly one comes from comparing the $x$ coefficients $${m}$ and $${k * m}$ without first dividing $${eqK}$ by $${k}$; after dividing, both slopes are $${m}$, so the lines are parallel`;
      reasons['Infinitely many'] = `infinitely many comes from noticing that both slopes are $${m}$ and stopping there; the $y$-intercepts are $${b}$ and $${c}$, which are different, so the equations do not describe the same line`;
      reasons['Exactly two'] = `two is the number of equations in the system, not the number of ${countWord}; two different lines can meet at most once, and these parallel lines never meet`;
    } else if (kind === 'one') {
      reasons['Zero'] = `zero comes from reading the slope of $${eqK}$ as $${m}$ without dividing by $${k}$; after dividing, its slope is $${m2}$, which is different from $${m}$, so the lines are not parallel`;
      reasons['Infinitely many'] = `infinitely many would require the equations to describe the same line, with equal slopes and equal $y$-intercepts, but the slopes are $${m}$ and $${m2}$`;
      reasons['Exactly two'] = `two is the number of equations in the system, not the number of ${countWord}; two lines with different slopes meet at exactly one point`;
    } else {
      reasons['Zero'] = `zero comes from dividing only the $x$ term of $${eqK}$ by $${k}$, which leaves the constant as $${k * c}$ and makes the lines look parallel with different $y$-intercepts; dividing every term by $${k}$ gives the $y$-intercept $${c}$`;
      reasons['Exactly one'] = `exactly one comes from comparing the $x$ coefficients $${m}$ and $${k * m}$ without first dividing $${eqK}$ by $${k}$, which makes the slopes look different`;
      reasons['Exactly two'] = `two is the number of equations in the system, not the number of ${countWord}; both equations describe the same line, so the graphs share every point`;
    }

    const optionsData = ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'].map(t => ({
      text: t,
      isCorrect: t === correctText,
      reason: t === correctText ? '' : reasons[t]
    }));

    // Shuffle and assign letters (the letters are only known after shuffling).
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const setup =
      `Dividing each side of $${eqK}$ by $${k}$ gives $${eqKDivided}$. ` +
      `In slope-intercept form, $y = mx + b$, the slope is $m$ and the $y$-intercept is $b$. ` +
      `So the line $${eqY}$ has slope $${m}$ and $y$-intercept $${b}$, and the line $${eqKDivided}$ has slope $${m2}$ and $y$-intercept $${c}$. `;
    let reasoning: string;
    if (kind === 'zero') {
      reasoning =
        `The slopes are equal, but the $y$-intercepts are different ($${b} \\neq ${c}$), so the lines are parallel and distinct. ` +
        `Parallel lines never intersect, so the graphs have zero points of intersection, which means the system has zero solutions. `;
    } else if (kind === 'one') {
      reasoning =
        `The slopes are different ($${m} \\neq ${m2}$), so the lines are not parallel and intersect at exactly one point. ` +
        `To find it, set the two expressions for $y$ equal to each other: $${fmtX(m)}${fmtConst(b)} = ${fmtX(m2)}${fmtConst(c)}$, so $${fmtX(m - m2)} = ${c - b}$ and $x = ${x0}$. ` +
        `Then $y = ${m}(${x0})${fmtConst(b)} = ${y0}$, so the only point of intersection, and the only solution, is $(${x0}, ${y0})$. `;
    } else {
      reasoning =
        `The slopes are equal and the $y$-intercepts are equal, so both equations describe the same line. ` +
        `Every point on that line satisfies both equations, so the graphs intersect at infinitely many points, which means the system has infinitely many solutions. `;
    }

    const explanation =
      `Choice ${correctOption.letter} is correct. ` + setup + reasoning +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

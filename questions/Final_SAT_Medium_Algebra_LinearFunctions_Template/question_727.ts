import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 727
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(0)=8, f(1)=12, slope=4, intercept=8]
 * - Difficulty factors: [Finding equation from two function values]
 * - Distractor patterns: [A = wrong slope/intercept, B = intercept=0, C = wrong intercept]
 * - Constraints: [None - straightforward calculation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_727 = {
  metadata: {
    id: "727",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the choices were plain text instead of $...$ math, the wrong choice reasons named
  // no values and wrote f(1) outside math, one reason said "y-intercept of 0" (read as a +0
  // term), the stem began "In the linear function", and every draw gave f(0) and f(1) with a
  // positive slope and intercept. Now choices and reasons are typeset, each reason names its
  // value and slip, the second known input is x = 1, 2 or 3, and slope and intercept can be
  // negative. Values avoid 0 and slopes of 1 or -1, so no choice shows +0 or 1x and all four
  // choices differ.
  generate: (): QuestionData => {
    const term = (c: number) => (c < 0 ? ` - ${Math.abs(c)}` : ` + ${c}`);
    const par = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const line = (slope: number, c: number | null) =>
      `$f(x) = ${slope}x${c === null ? '' : term(c)}$`;

    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: f(x) = m x + b, known at x = 0 and x = k.
      const b = getRandomElement([1, -1]) * getRandomInt(2, 15);
      const m = getRandomElement([1, -1]) * getRandomInt(2, 9);
      const k = getRandomElement([1, 2, 3]);
      const fk = b + m * k;
      if (Math.abs(fk) < 2 || Math.abs(fk) > 40) continue;

      // STEP 2: options. Each wrong choice is a real slip.
      const optionsData = [
        { text: line(m, b), isCorrect: true, reason: '' },
        k === 1
          ? { text: line(fk, b), isCorrect: false,
              reason: `it uses $${fk}$, the value of $f(1)$, as the slope instead of the change from $f(0)$ to $f(1)$, which is $${m}$` }
          : { text: line(m * k, b), isCorrect: false,
              reason: `its slope, $${m * k}$, is the change in $f(x)$ from $x = 0$ to $x = ${k}$, which still has to be divided by the change in $x$, $${k}$` },
        { text: line(m, null), isCorrect: false,
          reason: `it leaves out the constant term $${b}$, so it would give $f(0) = 0$ instead of $f(0) = ${b}$` },
        { text: line(m, fk), isCorrect: false,
          reason: `it uses $${fk}$, the value of $f(${k})$, as the constant term instead of $f(0) = ${b}$` }
      ];
      if (new Set(optionsData.map(o => o.text)).size !== 4) continue;

      // STEP 3: Shuffle and assign letters
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const diff = fk - b;
      const slopeStep = `From $x = 0$ to $x = ${k}$, the value of $f(x)$ changes by $${fk} - ${par(b)} = ${diff}$ while $x$ changes by $${k}$, so the slope is ` +
        (k === 1 ? `$m = ${m}$` : `$m = \\frac{${diff}}{${k}} = ${m}$`);

      // STEP 4: Return question data
      return {
        questionText: `For the linear function $f$, $f(0) = ${b}$ and $f(${k}) = ${fk}$. Which equation defines $f$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. A linear function can be written as $f(x) = mx + b$, where $m$ is the slope and $b$ is the constant term. Since $f(0) = m(0) + b = b$, the constant term is $b = ${b}$. ${slopeStep}. Therefore, $f$ is defined by ${line(m, b)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_727: no valid draw');
  }
};

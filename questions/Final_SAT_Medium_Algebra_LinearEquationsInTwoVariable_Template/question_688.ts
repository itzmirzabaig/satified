import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 688
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x-intercept: -4, y-intercept: 86/3, slope: -3/2]
 * - Difficulty factors: [Calculating slope from intercepts with fraction]
 * - Distractor patterns: [A: small fraction, B: reciprocal, C: correct, D: multiplication error]
 * - Constraints: [Clean fraction result]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 *
 * Answer-first model: pick the slope p/q in lowest terms with p, q >= 2 (so no
 * choice is ever an integer), a random sign for the slope, and an integer
 * x-intercept a on either side of the origin. The y-intercept is -slope * a,
 * kept a genuine fraction. The three distractors (reciprocal, opposite sign,
 * y-intercept value) are distinct from the answer and from each other.
 */

export const generator_688 = {
  metadata: {
    id: "688",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    // Signed fraction as TeX, sign in front, never \frac{n}{1}.
    const fracTex = (n: number, d: number): string => {
      const s = n < 0 ? '-' : '';
      const an = Math.abs(n);
      return d === 1 ? `${s}${an}` : `${s}\\frac{${an}}{${d}}`;
    };

    // STEP 1: Answer-first parameters.
    // Before this fix the x-intercept was always negative, so the slope was
    // always positive; reducing p/q could leave p = 1 or q = 1 (an integer
    // reciprocal or an integer y-intercept after the retry loop ran out);
    // and the explanation could repeat the same fraction twice. Now the slope
    // p/q has p, q >= 2 in lowest terms, the slope sign and the side of the
    // x-intercept both vary, and the y-intercept is always a genuine fraction.
    let p = 0, q = 0, sign = 1, a = 0, absA = 0, bN = 0, bD = 0;
    let guard = 0;
    do {
      p = getRandomInt(2, 9);
      q = getRandomInt(2, 6);
      absA = getRandomInt(2, 8);
      sign = Math.random() < 0.5 ? 1 : -1;      // sign of the slope
      const aSign = Math.random() < 0.5 ? 1 : -1; // side of the x-intercept
      a = aSign * absA;
      // slope m = sign*p/q; line through (a, 0) has y-intercept b = -m*a
      const rawBN = -sign * p * a;               // b = rawBN / q
      const g = gcd(rawBN, q);
      bN = rawBN / g;
      bD = q / g;
    } while ((gcd(p, q) !== 1 || bD === 1) && guard++ < 200);
    if (gcd(p, q) !== 1 || bD === 1) { p = 3; q = 2; sign = 1; a = -5; absA = 5; bN = 15; bD = 2; }

    const mNum = sign * p;
    const ansTex = fracTex(mNum, q);
    const recTex = fracTex(sign * q, p);
    const negTex = fracTex(-mNum, q);
    const bTex = fracTex(bN, bD);

    // STEP 2: Distractors, each a real slip with a reason naming its value.
    // Before this fix the reasons named no values and the sign reason was vague.
    const runTex = a < 0 ? `0 - (${a}) = ${-a}` : `0 - ${a} = ${-a}`;
    const optionsData = [
      { text: `$${ansTex}$`, value: mNum / q, isCorrect: true, reason: '' },
      { text: `$${recTex}$`, value: (sign * q) / p, isCorrect: false,
        reason: `$${recTex}$ is the change in $x$ divided by the change in $y$, which is the reciprocal of the slope` },
      { text: `$${negTex}$`, value: -mNum / q, isCorrect: false,
        reason: `$${negTex}$ has the wrong sign, which comes from subtracting the $y$-values in one order and the $x$-values in the other order, so the change in $x$ is taken as $${a}$ instead of $${runTex}$` },
      { text: `$${bTex}$`, value: bN / bD, isCorrect: false,
        reason: `$${bTex}$ is the $y$-coordinate of the $y$-intercept, not the slope` }
    ];
    // All four values are distinct for these ranges; guard anyway.
    const vals = optionsData.map(o => o.value);
    if (new Set(vals.map(v => v.toFixed(9))).size !== 4) {
      throw new Error('question_688: duplicate choice values');
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // Explanation steps. Before this fix it wrote "\frac{y}{d} - 0" and, when
    // the unreduced quotient was already in lowest terms, showed the same
    // fraction twice. m = b / (-a) = bN / (bD * (-a)).
    const runVal = -a;
    const divisorTex = runVal < 0 ? `(${runVal})` : `${runVal}`;
    const unredNum = Math.abs(bN), unredDen = bD * absA;
    const quotientTex = (unredNum === p && unredDen === q)
      ? ansTex
      : `${sign < 0 ? '-' : ''}\\frac{${unredNum}}{${unredDen}} = ${ansTex}`;
    const changeY = bTex;

    return {
      questionText: `When line $n$ is graphed in the $xy$-plane, it has an $x$-intercept of $(${a}, 0)$ and a $y$-intercept of $\\left(0, ${bTex}\\right)$. What is the slope of line $n$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The slope of a line is the change in $y$ divided by the change in $x$ between two points on the line. Moving from the $x$-intercept $(${a}, 0)$ to the $y$-intercept $\\left(0, ${bTex}\\right)$, the change in $y$ is $${changeY}$ and the change in $x$ is $${runTex}$. So the slope is $${bTex} \\div ${divisorTex} = ${quotientTex}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

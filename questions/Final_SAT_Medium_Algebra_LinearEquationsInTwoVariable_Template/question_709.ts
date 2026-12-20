import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 709
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 4, -9, 3]
 * - Difficulty factors: [Finding slope in standard form, parallel lines concept]
 * - Distractor patterns: [A: reciprocal, B: correct, C: sign error, D: wrong coefficient]
 * - Constraints: [Clean fraction slope, A != B so options stay distinct]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 *
 * REVIEW FIX: before, slopes were shown unreduced (12/4, and an intercept of
 * 7/7), the slope was always positive, line s was always parallel, the wrong
 * choices -A and -B were not slips a student really makes, and no reason named
 * its value. Now the y-term can be + or -, the coefficients may share a factor
 * so the slope must be reduced, line s is parallel or perpendicular, and the
 * four choices are m, -m, 1/m and -1/m (all reduced), each wrong one a named slip.
 */

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

// Reduced fraction as TeX, sign in front, whole numbers shown plain.
const fracTex = (num: number, den: number): string => {
  const sign = num * den < 0 ? '-' : '';
  const n = Math.abs(num), d = Math.abs(den);
  const g = gcd(n, d);
  const rn = n / g, rd = d / g;
  return rd === 1 ? `${sign}${rn}` : `${sign}\\frac{${rn}}{${rd}}`;
};
// Unreduced fraction as TeX (used only to show the step before simplifying).
const rawTex = (num: number, den: number): string => {
  const sign = num * den < 0 ? '-' : '';
  return `${sign}\\frac{${Math.abs(num)}}{${Math.abs(den)}}`;
};

export const generator_709 = {
  metadata: {
    id: "709",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // STEP 1: Pick a reduced slope p/q with p, q coprime, both at least 2 and
    // unequal, so |m| != 1 and m, -m, 1/m, -1/m are four different values.
    let p = 2, q = 3;
    do {
      p = getRandomInt(2, 9);
      q = getRandomInt(2, 9);
    } while (p === q || gcd(p, q) !== 1);
    // Sometimes scale the equation so the slope has to be reduced.
    let k = getRandomElement([1, 1, 2, 3]);
    if (k * Math.max(p, q) > 15) k = 1;
    const A = k * p;
    const B = k * q;
    const s = getRandomElement([1, -1]); // equation is Ax + sBy = C
    const C = getRandomInt(1, 20);
    const perpendicular = getRandomElement([false, true]);

    // Slope of line r: y = (-A/(sB))x + C/(sB).
    const mNum = -A, mDen = s * B;
    const mTex = fracTex(mNum, mDen);
    const negM = fracTex(A, s * B);          // -m
    const recip = fracTex(mDen, mNum);       // 1/m
    const negRecip = fracTex(-mDen, mNum);   // -1/m

    const yTerm = s === 1 ? `+ ${B}y` : `- ${B}y`;
    const lhsB = s === 1 ? `${B}y` : `-${B}y`;
    const equation = `${A}x ${yTerm} = ${C}`;

    // STEP 2: Options. Each choice is one of m, -m, 1/m, -1/m.
    let optionsData;
    if (!perpendicular) {
      optionsData = [
        { text: `$${mTex}$`, isCorrect: true, reason: "" },
        { text: `$${negM}$`, isCorrect: false, reason: `$${negM}$ is the result of moving $${A}x$ to the other side of the equation without changing its sign` },
        { text: `$${recip}$`, isCorrect: false, reason: `$${recip}$ is the reciprocal of the slope of line $r$, found by dividing the coefficients in the wrong order` },
        { text: `$${negRecip}$`, isCorrect: false, reason: `$${negRecip}$ is the negative reciprocal of the slope of line $r$, which is the slope of a line perpendicular to line $r$, not parallel to it` }
      ];
    } else {
      optionsData = [
        { text: `$${negRecip}$`, isCorrect: true, reason: "" },
        { text: `$${mTex}$`, isCorrect: false, reason: `$${mTex}$ is the slope of line $r$ itself, which is the slope of a line parallel to line $r$, not perpendicular to it` },
        { text: `$${recip}$`, isCorrect: false, reason: `$${recip}$ is the reciprocal of the slope of line $r$ without the change of sign` },
        { text: `$${negM}$`, isCorrect: false, reason: `$${negM}$ changes the sign of the slope of line $r$ but does not take its reciprocal` }
      ];
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 3: Explanation. Solve for y, show the simplified form if it differs.
    const bTex = fracTex(C, s * B);
    const bAbs = bTex.startsWith('-') ? bTex.slice(1) : bTex;
    const bSign = bTex.startsWith('-') ? '-' : '+';
    const rawB = rawTex(C, s * B);
    const rawBAbs = rawB.startsWith('-') ? rawB.slice(1) : rawB;
    const rawSlope = rawTex(mNum, mDen);
    const rawForm = `y = ${rawSlope}x ${bSign} ${rawBAbs}`;
    const simpleForm = `y = ${mTex}x ${bSign} ${bAbs}`;
    const formText = rawForm === simpleForm
      ? `$${simpleForm}$`
      : `$${rawForm}$, which simplifies to $${simpleForm}$`;
    const divisor = s === 1 ? `${B}` : `-${B}`;

    const relation = perpendicular ? 'perpendicular' : 'parallel';
    const finish = perpendicular
      ? `The slopes of perpendicular lines are negative reciprocals of each other, so the slope of line $s$ is the negative reciprocal of $${mTex}$, which is $${negRecip}$.`
      : `Parallel lines have equal slopes, so the slope of line $s$ is also $${mTex}$.`;

    return {
      questionText: `Line $r$ is defined by the equation $${equation}$. Line $s$ is ${relation} to line $r$ in the $xy$-plane. What is the slope of line $s$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Solve the equation of line $r$ for $y$. Subtracting $${A}x$ from both sides gives $${lhsB} = -${A}x + ${C}$. Dividing both sides by $${divisor}$ gives ${formText}. So the slope of line $r$ is $${mTex}$. ${finish} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

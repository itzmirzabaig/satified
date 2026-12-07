import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1294
 * Skill: Trigonometry (Unit Circle)
 * Difficulty: Hard
 *
 * Description: Evaluate sine or cosine of a large angle (a multiple of pi/6 or pi/3)
 * by removing full rotations and using the unit circle.
 *
 * Before: the stem was always sin(n pi), so the answer was 0 on every draw, the wrong
 * choices 1/2, sqrt(2)/2 and 1 were arbitrary values with no reasons, and the
 * explanation talked about both (1, 0) and (-1, 0) though only one applied.
 * Now the angle is a large multiple of pi/6 or pi/3 that is not on an axis, the
 * function is sine or cosine, and the wrong choices are the real slips: the wrong
 * sign for the quadrant, the other coordinate (sine and cosine swapped), and both.
 */

// Exact (cos, sin) for each nonaxis angle r*pi/6, r = 0..11.
const UNIT: Record<number, { c: string; s: string; cNeg: boolean; sNeg: boolean }> = {
  1: { c: 'R3', s: 'H', cNeg: false, sNeg: false },
  2: { c: 'H', s: 'R3', cNeg: false, sNeg: false },
  4: { c: 'H', s: 'R3', cNeg: true, sNeg: false },
  5: { c: 'R3', s: 'H', cNeg: true, sNeg: false },
  7: { c: 'R3', s: 'H', cNeg: true, sNeg: true },
  8: { c: 'H', s: 'R3', cNeg: true, sNeg: true },
  10: { c: 'H', s: 'R3', cNeg: false, sNeg: true },
  11: { c: 'R3', s: 'H', cNeg: false, sNeg: true }
};

const mag = (k: string) => (k === 'R3' ? '\\frac{\\sqrt{3}}{2}' : '\\frac{1}{2}');
const val = (k: string, neg: boolean) => `${neg ? '-' : ''}${mag(k)}`;

export const generator_1294 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Angle m*pi/6 with at least 2 full rotations, never on an axis.
    let m = 0;
    do {
      m = getRandomInt(25, 149);
    } while (!(m % 12 in UNIT));
    const r = m % 12;            // coterminal angle r*pi/6 in [0, 2pi)
    const q = (m - r) / 12;      // full rotations removed

    // Show the angle in lowest terms: m*pi/6, or (m/2)*pi/3 when m is even.
    const d = m % 2 === 0 ? 3 : 6;
    const k = m % 2 === 0 ? m / 2 : m;
    const rk = m % 2 === 0 ? r / 2 : r;
    const turn = 2 * d; // 2pi written over d
    const frac = (num: number) => `\\frac{${num === 1 ? '' : num}\\pi}{${d}}`;
    const angle = frac(k);
    const coterm = frac(rk);

    const fn = getRandomElement(['sin', 'cos'] as const);
    const other = fn === 'sin' ? 'cos' : 'sin';
    const p = UNIT[r];
    const mine = fn === 'sin' ? { k: p.s, neg: p.sNeg } : { k: p.c, neg: p.cNeg };
    const theirs = fn === 'sin' ? { k: p.c, neg: p.cNeg } : { k: p.s, neg: p.sNeg };

    const quadrant = r < 3 ? 'I' : r < 6 ? 'II' : r < 9 ? 'III' : 'IV';
    const ref = [1, 5, 7, 11].includes(r) ? '\\frac{\\pi}{6}' : '\\frac{\\pi}{3}';
    const coordName = fn === 'sin' ? 'y-coordinate' : 'x-coordinate';
    const otherCoord = fn === 'sin' ? 'x-coordinate' : 'y-coordinate';
    const point = `\\left(${val(p.c, p.cNeg)}, ${val(p.s, p.sNeg)}\\right)`;

    const correct = val(mine.k, mine.neg);
    const flipped = val(mine.k, !mine.neg);
    const swapped = val(theirs.k, theirs.neg);
    const swappedFlipped = val(theirs.k, !theirs.neg);
    const signWord = mine.neg ? 'negative' : 'positive';

    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      { text: `$${flipped}$`, isCorrect: false, reason: `$${flipped}$ has the wrong sign; the angle $${coterm}$ is in Quadrant ${quadrant}, where the ${coordName} of a point on the unit circle is ${signWord}` },
      { text: `$${swapped}$`, isCorrect: false, reason: `$${swapped}$ is the ${otherCoord} of the point, which is $\\${other}\\left(${angle}\\right)$, not $\\${fn}\\left(${angle}\\right)$` },
      { text: `$${swappedFlipped}$`, isCorrect: false, reason: `$${swappedFlipped}$ uses the ${otherCoord} of the point instead of the ${coordName} and also has the wrong sign` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const rotationWord = q === 1 ? 'full rotation' : 'full rotations';

    return {
      questionText: `What is the value of $\\${fn}\\left(${angle}\\right)$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. One full rotation is $2\\pi = \\frac{${turn}\\pi}{${d}}$, and adding or removing full rotations does not change the value of sine or cosine. Since $${angle} = ${q}\\left(\\frac{${turn}\\pi}{${d}}\\right) + ${coterm}$, the angle is ${q} ${rotationWord} more than $${coterm}$, so $\\${fn}\\left(${angle}\\right) = \\${fn}\\left(${coterm}\\right)$. The angle $${coterm}$ is in Quadrant ${quadrant} and has a reference angle of $${ref}$, so it meets the unit circle at the point $${point}$. The ${fn === 'sin' ? 'sine' : 'cosine'} of an angle is the ${coordName} of this point, so $\\${fn}\\left(${angle}\\right) = ${correct}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

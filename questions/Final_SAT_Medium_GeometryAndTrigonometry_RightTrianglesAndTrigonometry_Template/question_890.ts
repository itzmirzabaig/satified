import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 890
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [numerator: √15, denominator: 4 (simple radical form)]
 * - Difficulty factors: [Complementary angles, cofunction identity sin(θ) = cos(90°-θ)]
 * - Distractor patterns: [Rationalized-form variant, reciprocal, value > 1 (impossible)]
 * - Constraints: [Must use valid trigonometric identity, answer must be ≤ 1]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None - conceptual question]
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// Simplify sqrt(n) to k*sqrt(m) with m squarefree.
const simplifySqrt = (n: number): { k: number; m: number } => {
  let k = 1;
  let m = n;
  for (let f = 2; f * f <= m; f++) {
    while (m % (f * f) === 0) { m /= f * f; k *= f; }
  }
  return { k, m };
};

// TeX (no $ wrapper) for k*sqrt(m), and for k*sqrt(m)/d with k reduced against d.
const radTex = (k: number, m: number): string =>
  m === 1 ? `${k}` : (k === 1 ? `\\sqrt{${m}}` : `${k}\\sqrt{${m}}`);
const radFrac = (kIn: number, m: number, dIn: number): string => {
  const g = gcd(kIn, dIn);
  const k = kIn / g;
  const d = dIn / g;
  const top = radTex(k, m);
  return d === 1 ? top : `\\frac{${top}}{${d}}`;
};

export const generator_890 = {
  metadata: {
    id: "890",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  // Fixed (Q1361): choices were raw TeX with no $...$, the wrong choices were not real slips
  // (sqrt(r)/r "puts the radicand in the denominator", a bare sqrt(r) "greater than 1") and no
  // reason named its value, and it always gave sin(R) and asked for cos(S). Now the given and
  // asked ratios vary (sin R to cos S, cos R to sin S, sin S to cos R, cos S to sin R), and the
  // three wrong choices are real slips with reasons naming values: the other ratio of the given
  // angle, 1 minus the given value (treating the two ratios as if they add to 1), and the
  // reciprocal of the given value.
  generate: (): QuestionData => {
    // STEP 1: Given value sqrt(r)/d with r squarefree and r < d^2, so the value is strictly
    // between 0 and 1. Redraw until all four choice values are distinct (for example
    // d = 2, r = 2 would make the other ratio equal to the given one).
    const radicandOptions = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 21, 22, 23];
    let d = 0;
    let r = 0;
    let distinct = false;
    do {
      d = getRandomInt(2, 5);
      r = getRandomElement(radicandOptions.filter(x => x < d * d));
      const vals = [Math.sqrt(r) / d, Math.sqrt(d * d - r) / d, (d - Math.sqrt(r)) / d, d / Math.sqrt(r)];
      distinct = vals.every((v, i) => vals.every((w, j) => i === j || Math.abs(v - w) > 1e-9));
    } while (!distinct);

    // STEP 2: Pick which ratio is given and which is asked. The asked ratio is the cofunction
    // of the given one at the other acute angle, so it has the same value.
    const configs = [
      { gF: 'sin', gA: 'R', aF: 'cos', aA: 'S' },
      { gF: 'cos', gA: 'R', aF: 'sin', aA: 'S' },
      { gF: 'sin', gA: 'S', aF: 'cos', aA: 'R' },
      { gF: 'cos', gA: 'S', aF: 'sin', aA: 'R' }
    ];
    const c = getRandomElement(configs);
    const otherF = c.gF === 'sin' ? 'cos' : 'sin'; // the other ratio of the given angle

    const givenTex = `\\frac{\\sqrt{${r}}}{${d}}`;
    const correctTex = givenTex;
    const comp = simplifySqrt(d * d - r);
    const otherTex = radFrac(comp.k, comp.m, d);
    // The square of the given value, r/d^2, in lowest terms (used in the Pythagorean identity).
    const gSq = gcd(r, d * d);
    const sqFrac = `\\frac{${r / gSq}}{${(d * d) / gSq}}`;
    const oneMinusTex =`\\frac{${d}-\\sqrt{${r}}}{${d}}`;
    const recipTex = `\\frac{${d}}{\\sqrt{${r}}}`;

    const given = `\\${c.gF}(${c.gA})`;
    const asked = `\\${c.aF}(${c.aA})`;
    const optionsData = [
      { text: `$${correctTex}$`, isCorrect: true, reason: '' },
      { text: `$${otherTex}$`, isCorrect: false, reason: `$${otherTex}$ is the value of $\\${otherF}(${c.gA})$, since $\\sqrt{1-${sqFrac}}=${otherTex}$; this is the other ratio of angle $${c.gA}$, not $${asked}$` },
      { text: `$${oneMinusTex}$`, isCorrect: false, reason: `$${oneMinusTex}$ is $1-${givenTex}$, which treats the two ratios as if they add to $1$; it is the measures of angles $${c.gA}$ and $${c.aA}$ that add to $90^\\circ$` },
      { text: `$${recipTex}$`, isCorrect: false, reason: `$${recipTex}$ is the reciprocal of $${given}=${givenTex}$, and it is greater than $1$, which is not possible for the ${c.aF === 'sin' ? 'sine' : 'cosine'} of an acute angle` }
    ];

    // STEP 3: Shuffle and assign letters (letters are meaningful only now).
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 4: Explanation from the shuffled letters and live values.
    const explanation = `Choice ${correctOption.letter} is correct. In right triangle $RST$, the acute angles $R$ and $S$ are complementary, since $m\\angle R+m\\angle S=90^\\circ$. The sine of an acute angle is equal to the cosine of its complement, so $${asked}=${given}$. Since $${given}=${givenTex}$, it follows that $${asked}=${correctTex}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    // STEP 5: Return question data.
    return {
      questionText: `In right triangle $RST$, the sum of the measures of angle $R$ and angle $S$ is $90^\\circ$. The value of $${given}$ is $${givenTex}$. What is the value of $${asked}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

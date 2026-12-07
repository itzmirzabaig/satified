import { getRandomInt, getRandomElement, shuffle, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1302
 *
 * A circle has center (h, k); line t is tangent to it at T = (x1, y1). The tangent
 * is perpendicular to the radius, so its slope is the negative reciprocal of the
 * radius slope. Which point also lies on line t?
 *
 * Before: the choices were plain text like (5, -4) instead of math; the radius
 * slope was stated without being computed; the reasons did not name their points;
 * two wrong choices were the same slip (both points on the line through the center
 * and T); and the radius slope was always positive. Now the radius can point in
 * any direction, the choices are in math, and the three wrong choices are distinct
 * real slips: the reciprocal without the sign change, the radius slope itself, and
 * the correct slope used through the center instead of through T.
 */

export const generator_1302 = {
  metadata: {
    id: "1302",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
    // Signed fraction num/den in lowest terms with a positive denominator.
    const frac = (num: number, den: number): string => {
      if (den < 0) { num = -num; den = -den; }
      const g = gcd(Math.abs(num), den);
      const n = num / g, d = den / g;
      const sign = n < 0 ? '-' : '';
      return d === 1 ? `${n}` : `${sign}\\frac{${Math.abs(n)}}{${d}}`;
    };
    const pt = (x: number, y: number) => `(${x}, ${y})`;
    const paren = (v: number) => (v < 0 ? `(${v})` : `${v}`);

    let h = 0, k = 0, ux = 0, uy = 0, s = 1;
    let x1 = 0, y1 = 0;
    let cor: [number, number] = [0, 0];
    let sgn: [number, number] = [0, 0];
    let rad: [number, number] = [0, 0];
    let ctr: [number, number] = [0, 0];
    do {
      // STEP 1: center and the vector (ux, uy) from the center to T, |ux| != |uy|.
      h = getRandomNonZeroInt(-5, 5);
      k = getRandomNonZeroInt(-5, 5);
      ux = getRandomElement([-1, 1]) * getRandomInt(3, 6);
      uy = getRandomElement([-1, 1]) * getRandomInt(2, 5);
      s = getRandomElement([-1, 1]); // which way along the tangent the answer lies
      x1 = h + ux;
      y1 = k + uy;
      // STEP 2: points. Tangent slope is -ux/uy, so a step of s*uy in x moves -s*ux in y.
      cor = [x1 + s * uy, y1 - s * ux];   // correct: on line t
      sgn = [x1 + s * uy, y1 + s * ux];   // slope ux/uy: reciprocal, sign not changed
      // slope uy/ux: the radius slope itself, stepping away from the center
      // (stepping toward it would land on the center, which is not a believable choice)
      rad = [x1 + ux, y1 + uy];
      ctr = [h + s * uy, k - s * ux];     // correct slope, but through the center
    } while (
      Math.abs(ux) === Math.abs(uy) ||
      x1 === 0 || y1 === 0 ||   // keeps the slope work free of "0 - (...)" terms
      new Set([cor, sgn, rad, ctr].map(p => p.join(','))).size !== 4
    );

    // Every wrong point is off line t: (P - T) . (ux, uy) must be nonzero.
    const onT = (p: [number, number]) => (p[0] - x1) * ux + (p[1] - y1) * uy === 0;
    if (!onT(cor) || onT(sgn) || onT(rad) || onT(ctr)) return generator_1302.generate();

    const mR = frac(uy, ux);    // radius slope
    const mT = frac(-ux, uy);   // tangent slope
    const mWrongSign = frac(ux, uy);

    const optionsData = [
      { text: `$${pt(...cor)}$`, isCorrect: true, reason: '' },
      { text: `$${pt(...sgn)}$`, isCorrect: false, reason: `$${pt(...sgn)}$ lies on the line through $${pt(x1, y1)}$ with slope $${mWrongSign}$, which is the reciprocal of the radius slope without the change of sign, so that line is not perpendicular to the radius` },
      { text: `$${pt(...rad)}$`, isCorrect: false, reason: `$${pt(...rad)}$ lies on the line through $${pt(x1, y1)}$ with slope $${mR}$, the slope of the radius itself; that line passes through the center, not along the tangent` },
      { text: `$${pt(...ctr)}$`, isCorrect: false, reason: `$${pt(...ctr)}$ lies on the line with slope $${mT}$ through the center, $${pt(h, k)}$, instead of through the point of tangency; that line is parallel to line $t$, not the same line` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const dxStep = cor[0] - x1; // = s * uy
    const dyStep = cor[1] - y1; // = -s * ux

    return {
      questionText: `A circle in the $xy$-plane has its center at $${pt(h, k)}$. Line $t$ is tangent to this circle at the point $${pt(x1, y1)}$. Which of the following points also lies on line $t$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The radius from the center $${pt(h, k)}$ to the point of tangency $${pt(x1, y1)}$ has slope $\\frac{${y1} - ${paren(k)}}{${x1} - ${paren(h)}} = ${mR}$. A line tangent to a circle is perpendicular to the radius at the point of tangency, so the slope of line $t$ is the negative reciprocal of $${mR}$, which is $${mT}$. An equation of line $t$ is therefore $y - ${paren(y1)} = ${mT}(x - ${paren(x1)})$. Substituting $x = ${cor[0]}$ gives $y - ${paren(y1)} = ${mT}(${dxStep}) = ${dyStep}$, so $y = ${cor[1]}$. Therefore, $${pt(...cor)}$ lies on line $t$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

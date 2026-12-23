import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 896
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [numerator: 308, denominator: 317 (double-digit magnitude, specific values forming Pythagorean-like triple)]
 * - Difficulty factors: [Similar triangles, trigonometric ratios, sine function]
 * - Distractor patterns: [cosine value (75/317), reciprocal (317/308), reciprocal of cosine (317/75)]
 * - Constraints: [Triangles must be similar with corresponding angles, use Pythagorean triple properties]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None - conceptual question]
 */

export const generator_896 = {
  metadata: {
    id: "896",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1367): the choices were untypeset slash fractions (104/130), the fractions were never
    // in lowest terms because the triple was always a multiple of 3, 4, 5, the reasons named no
    // values ("is the reciprocal (cosecant)"), and it always gave sin(F) and asked for sin(J).
    // Now a primitive Pythagorean triple gives reduced fractions like the original 308/317, the
    // given ratio of F and the asked ratio of J are each sine, cosine or tangent (a different one
    // needs the Pythagorean theorem for the third side), choices are typeset, and each wrong choice
    // is a real slip (another ratio, the reciprocal) whose reason names its value.
    type Fn = 'sin' | 'cos' | 'tan';
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const fr = (n: number, d: number) => `\\frac{${n}}{${d}}`;

    // Primitive triple from Euclid's formula: m^2 - n^2, 2mn, m^2 + n^2 (always in lowest terms).
    let m = 2, n = 1;
    do {
      m = getRandomInt(2, 10);
      n = getRandomInt(1, m - 1);
    } while (gcd(m, n) !== 1 || (m - n) % 2 === 0);
    const legA = m * m - n * n;
    const legB = 2 * m * n;
    const c = m * m + n * n;
    // p is the leg opposite angle F (and J), q the leg adjacent to it.
    const swap = getRandomInt(0, 1) === 1;
    const p = swap ? legB : legA;
    const q = swap ? legA : legB;

    const given: Fn = getRandomElement(['sin', 'cos', 'tan'] as Fn[]);
    const asked: Fn = getRandomElement(['sin', 'cos', 'tan'] as Fn[]);
    const ratio: Record<Fn, [number, number]> = { sin: [p, c], cos: [q, c], tan: [p, q] };
    const [gn, gd] = ratio[given];
    const [an, ad] = ratio[asked];

    const opp = 'the length of the leg opposite angle $J$';
    const adj = 'the length of the leg adjacent to angle $J$';
    const hyp = 'the length of the hypotenuse';
    const other = (nm: number, dn: number, what: string, fn: Fn) => ({
      text: `$${fr(nm, dn)}$`, isCorrect: false,
      reason: `$${fr(nm, dn)}$ is ${what}, which is $\\${fn}(J)$, not $\\${asked}(J)$`,
    });
    const recip = (nm: number, dn: number, top: string, bottom: string) => ({
      text: `$${fr(nm, dn)}$`, isCorrect: false,
      reason: `$${fr(nm, dn)}$ is ${top} divided by ${bottom}, the reciprocal of $\\${asked}(J)$ rather than its value`,
    });
    const correct = { text: `$${fr(an, ad)}$`, isCorrect: true, reason: '' };
    let optionsData;
    if (asked === 'sin') {
      optionsData = [correct,
        other(q, c, `${adj} divided by ${hyp}`, 'cos'),
        other(p, q, `${opp} divided by ${adj}`, 'tan'),
        recip(c, p, hyp, opp)];
    } else if (asked === 'cos') {
      optionsData = [correct,
        other(p, c, `${opp} divided by ${hyp}`, 'sin'),
        other(p, q, `${opp} divided by ${adj}`, 'tan'),
        recip(c, q, hyp, adj)];
    } else {
      optionsData = [correct,
        other(p, c, `${opp} divided by ${hyp}`, 'sin'),
        other(q, c, `${adj} divided by ${hyp}`, 'cos'),
        recip(q, p, adj, opp)];
    }

    // Solution. In triangle FGH the right angle is G, so FH is the hypotenuse, GH is opposite
    // angle F, and FG is adjacent to angle F.
    const sideName: Record<Fn, [string, string]> = { sin: ['GH', 'FH'], cos: ['FG', 'FH'], tan: ['GH', 'FG'] };
    const def: Record<Fn, string> = {
      sin: 'the length of the leg opposite the angle divided by the length of the hypotenuse',
      cos: 'the length of the leg adjacent to the angle divided by the length of the hypotenuse',
      tan: 'the length of the leg opposite the angle divided by the length of the leg adjacent to the angle',
    };
    let solution = `Since triangle $FGH$ is similar to triangle $JKL$ and angle $F$ corresponds to angle $J$, ` +
      `angles $F$ and $J$ are congruent, so every trigonometric ratio of angle $J$ equals the same ratio of angle $F$. `;
    if (given === asked) {
      solution += `Therefore, $\\${asked}(J) = \\${given}(F) = ${fr(an, ad)}$.`;
    } else {
      const [gTop, gBot] = sideName[given];
      solution += `In right triangle $FGH$, with the right angle at $G$, $\\${given}(F)$ is ${def[given]}, ` +
        `so $\\frac{${gTop}}{${gBot}} = ${fr(gn, gd)}$. Only the ratio matters, so let $${gTop} = ${gn}$ and $${gBot} = ${gd}$. `;
      if (given === 'tan') {
        solution += `By the Pythagorean theorem, $FH = \\sqrt{${p}^2 + ${q}^2} = \\sqrt{${fmt(p * p)} + ${fmt(q * q)}} = \\sqrt{${fmt(c * c)}} = ${c}$. `;
      } else if (given === 'sin') {
        solution += `By the Pythagorean theorem, $FG = \\sqrt{${c}^2 - ${p}^2} = \\sqrt{${fmt(c * c)} - ${fmt(p * p)}} = \\sqrt{${fmt(q * q)}} = ${q}$. `;
      } else {
        solution += `By the Pythagorean theorem, $GH = \\sqrt{${c}^2 - ${q}^2} = \\sqrt{${fmt(c * c)} - ${fmt(q * q)}} = \\sqrt{${fmt(p * p)}} = ${p}$. `;
      }
      const [aTop, aBot] = sideName[asked];
      solution += `So $\\${asked}(F) = \\frac{${aTop}}{${aBot}} = ${fr(an, ad)}$, and therefore $\\${asked}(J) = ${fr(an, ad)}$.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Triangle $FGH$ is similar to triangle $JKL$, where angle $F$ corresponds to angle $J$ and angles $G$ and $K$ are right angles. If $\\${given}(F) = ${fr(gn, gd)}$, what is the value of $\\${asked}(J)$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

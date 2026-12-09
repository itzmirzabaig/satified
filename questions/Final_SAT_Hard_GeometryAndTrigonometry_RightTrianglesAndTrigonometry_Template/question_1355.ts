import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1355
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [perimeter: 18 + 18√2 (isosceles right triangle with legs 9√2)]
 * - Difficulty factors: [Isosceles right triangle properties, algebraic manipulation with radicals, solving for hypotenuse]
 * - Constraints: [Perimeter must be in form a + a√2 where hypotenuse = a]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Isosceles right triangle with leg labels]
 *
 * FIXED (italicized, crambled-together text — same as Q1333/Q1337/Q1342/
 * Q1345/Q1350): the stem, explanation, and options wrote LaTeX commands with
 * FOUR backslashes (\\\\sqrt, \\\\dfrac, \\\\cdot) — two at runtime — so
 * inside $...$ segments the renderer treated \\ as a row break and printed
 * the command names as italic math text with spaces collapsed. The two
 * radical option strings ALSO had no $...$ delimiters, so they could never
 * render as math regardless. Now two-backslash form throughout and the
 * radical options wrapped in $...$. No question logic changed.
 */

export const generator_1355 = {
  metadata: {
    id: "1355",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Isosceles right triangle: legs = x, hypotenuse = h = x√2.
    // Perimeter P = 2x + x√2 = x(2 + √2).
    // We are given P = base + base√2 = base(1 + √2), with `base` an integer.
    // Solve x(2 + √2) = base(1 + √2):
    //   x = base(1 + √2)/(2 + √2)
    //     = base(1 + √2)(2 − √2)/((2 + √2)(2 − √2))
    //     = base(2 − √2 + 2√2 − 2)/(4 − 2)
    //     = base(√2)/2 = base/√2.
    // Hypotenuse h = x√2 = (base/√2)·√2 = base.
    // So the hypotenuse equals `base` exactly (an integer) for every draw.

    // Even base so the "divided the leg by sqrt 2" distractor base/2 is whole.
    const base = getRandomInt(3, 15) * 2;
    const hypotenuse = base;          // proven above
    const halfBase = base / 2;

    // ── Figure: proportional isosceles right triangle, right angle at B ──────
    // B bottom-left (right-angle vertex), C bottom-right (horizontal leg = x),
    // A above B (vertical leg = x). Both legs equal; hypotenuse AC labeled h.
    const W = 420, H = 300, P = 46;
    const spanX = W - 2 * P, spanY = H - 2 * P;
    const legPix = Math.min(spanX, spanY); // equal legs -> square-ish footprint
    const bx = P, by = H - P;             // B (right-angle vertex)
    const cx = P + legPix, cy = by;       // C
    const ax = P, ay = by - legPix;       // A
    const rm = 15;                        // right-angle square size
    const mafsCode = `<div style="width:100%;max-width:420px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${bx},${by} ${cx},${cy} ${ax},${ay}" fill="#3b82f6" fill-opacity="0.10" stroke="#3b82f6" stroke-width="2"/>` +
      `<path d="M ${bx + rm} ${by} L ${bx + rm} ${by - rm} L ${bx} ${by - rm}" fill="none" stroke="#3b82f6" stroke-width="1.5"/>` +
      `<circle cx="${bx}" cy="${by}" r="3.5" fill="#3b82f6"/>` +
      `<circle cx="${cx}" cy="${cy}" r="3.5" fill="#3b82f6"/>` +
      `<circle cx="${ax}" cy="${ay}" r="3.5" fill="#3b82f6"/>` +
      `<text x="${bx - 12}" y="${by + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${cx + 12}" y="${cy + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">C</text>` +
      `<text x="${ax - 12}" y="${ay - 6}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${ax - 16}" y="${(by + ay) / 2}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${(bx + cx) / 2}" y="${by + 20}" text-anchor="middle" font-size="13" font-style="italic" fill="currentColor">x</text>` +
      `<text x="${(cx + ax) / 2 + 10}" y="${(cy + ay) / 2 - 6}" text-anchor="middle" font-size="13" fill="currentColor">h</text>` +
      `</svg></div>`;

    // Options: correct hypotenuse = base; distractors are distinct as MATH for
    // every base in [5,15] (two rationals base vs 2·base, two irrationals
    // base√2 vs 2·base√2 — a rational never equals an irrational).
    // Radical options are wrapped in $...$ so the option renderer displays
    // them as math (bare strings render as literal text).
    // Old distractors 2b and 2b·sqrt2 were not real slips ("doubles the
    // hypotenuse", "both doubles and keeps a factor"). Now: the leg itself,
    // the leg divided by sqrt2, and treating b as a leg. Values b, b/2, b·sqrt2,
    // (b/2)·sqrt2 are always distinct.
    const optionsData = [
      { text: hypotenuse.toString(), isCorrect: true, reason: '' },
      { text: `$${halfBase}\\sqrt{2}$`, isCorrect: false, reason: `$${halfBase}\\sqrt{2}$ is the length of each leg, $x$, not the hypotenuse` },
      { text: halfBase.toString(), isCorrect: false, reason: `${halfBase} comes from dividing the leg $${halfBase}\\sqrt{2}$ by $\\sqrt{2}$ instead of multiplying by $\\sqrt{2}$` },
      { text: `$${base}\\sqrt{2}$`, isCorrect: false, reason: `$${base}\\sqrt{2}$ comes from treating ${base} as a leg, as if the perimeter were one leg plus the hypotenuse, $${base} + ${base}\\sqrt{2}$, which leaves out the second leg` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Let each leg be $x$; then the hypotenuse is $x\\sqrt{2}$ and the perimeter is $P = 2x + x\\sqrt{2} = x(2 + \\sqrt{2})$. We are given $P = ${base} + ${base}\\sqrt{2} = ${base}(1 + \\sqrt{2})$, so $x(2 + \\sqrt{2}) = ${base}(1 + \\sqrt{2})$. Solving, $x = \\dfrac{${base}(1 + \\sqrt{2})}{2 + \\sqrt{2}} = \\dfrac{${base}(1 + \\sqrt{2})(2 - \\sqrt{2})}{(2 + \\sqrt{2})(2 - \\sqrt{2})} = \\dfrac{${base}\\sqrt{2}}{2} = ${halfBase}\\sqrt{2}$. The hypotenuse is $x\\sqrt{2} = ${halfBase}\\sqrt{2} \\cdot \\sqrt{2} = ${halfBase} \\cdot 2 = ${hypotenuse}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The perimeter of an isosceles right triangle is $${base} + ${base}\\sqrt{2}$ inches. What is the length, in inches, of the hypotenuse of this triangle?`,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: hypotenuse.toString(),
      explanation: explanation
    };
  }
};
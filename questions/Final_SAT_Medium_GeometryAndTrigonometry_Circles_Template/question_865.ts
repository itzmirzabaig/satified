import { getRandomInt, getRandomNonZeroInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 865
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center coordinates: -8 and 6, radius: 5]
 * - Difficulty factors: [Circle equation standard form, sign handling]
 * - Distractor patterns: [A=wrong center signs, B=correct, C=wrong center signs and radius not squared, D=correct center but radius not squared]
 * - Constraints: [Equation form: (x-h)² + (y-k)² = r², radius must be squared]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_865 = {
  metadata: {
    id: "865",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1336): getRandomInt ignored the [0] exclusion, so a center coordinate could be 0,
  // showing "x-0" and making the sign-swapped choice equal the answer. Math used \( \) instead of
  // $...$, the explanation wrote (y-k) with a raw negative ("y--3") and "radius is r" outside math,
  // reasons were not in the "incorrect because" form, and every draw gave the radius. Now the
  // center is nonzero, the circle is given by its radius, its diameter, or a point on it, and
  // each wrong choice is a real slip (signs kept, radius not squared, diameter used as the
  // radius, or the point used as the center) with a reason naming its values.
  generate: (): QuestionData => {
    // STEP 1: Nonzero center coordinates.
    const h = getRandomNonZeroInt(-10, 10);
    const k = getRandomNonZeroInt(-10, 10);

    // STEP 2: How the circle is described.
    const mode = getRandomElement(['radius', 'diameter', 'point'] as const);
    let r: number;
    let a = 0;
    let b = 0;
    if (mode === 'point') {
      // Offsets from a Pythagorean triple keep the radius a whole number.
      const triple = getRandomElement([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]);
      // Redraw so the point has no zero coordinate (no "y-0") and is not the center with its
      // signs reversed (that would make two choices equal).
      do {
        a = triple[0] * (getRandomInt(0, 1) === 0 ? 1 : -1);
        b = triple[1] * (getRandomInt(0, 1) === 0 ? 1 : -1);
      } while (h + a === 0 || k + b === 0 || (h + a === -h && k + b === -k));
      r = triple[2];
    } else {
      r = getRandomInt(3, 9);
    }
    const r2 = r * r;
    const d = 2 * r;
    const d2 = d * d;
    const px = h + a;
    const py = k + b;

    // "x-3" for center 3, "x+3" for center -3.
    const term = (v: string, c: number) => (c >= 0 ? `(${v}-${c})^2` : `(${v}+${-c})^2`);
    const eq = (ch: number, ck: number, rhs: number) => `$${term('x', ch)}+${term('y', ck)}=${rhs}$`;
    const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const center = `$(${h}, ${k})$`;
    const swapped = `$(${-h}, ${-k})$`;

    const reasonSwap = `this equation has the signs of the center coordinates reversed, so it is a circle with center ${swapped}, not ${center}`;
    // A circle "= r" has radius sqrt(r); name it as a whole number when r is a perfect square.
    const sqrtR = Number.isInteger(Math.sqrt(r)) ? `${Math.sqrt(r)}` : `\\sqrt{${r}}`;
    const reasonNoSquare = `this equation uses the radius, $${r}$, in place of the square of the radius, $${r}^2=${r2}$, so it is a circle with radius $${sqrtR}$`;

    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let stem: string;
    let radiusStep: string;
    if (mode === 'radius') {
      stem = `In the $xy$-plane, a circle with radius $${r}$ has center ${center}. Which of the following is an equation of the circle?`;
      radiusStep = `The radius is $r=${r}$.`;
      optionsData = [
        { text: eq(h, k, r2), isCorrect: true, reason: '' },
        { text: eq(-h, -k, r2), isCorrect: false, reason: reasonSwap },
        { text: eq(h, k, r), isCorrect: false, reason: reasonNoSquare },
        { text: eq(-h, -k, r), isCorrect: false, reason: `this equation has the signs of the center coordinates reversed, giving center ${swapped}, and uses the radius $${r}$ instead of its square, $${r2}$` }
      ];
    } else if (mode === 'diameter') {
      stem = `In the $xy$-plane, a circle with diameter $${d}$ has center ${center}. Which of the following is an equation of the circle?`;
      radiusStep = `The radius is half the diameter, so $r=\\frac{${d}}{2}=${r}$.`;
      optionsData = [
        { text: eq(h, k, r2), isCorrect: true, reason: '' },
        { text: eq(h, k, d2), isCorrect: false, reason: `this equation uses the diameter, $${d}$, as the radius, giving $${d}^2=${d2}$ instead of $${r}^2=${r2}$` },
        { text: eq(-h, -k, r2), isCorrect: false, reason: reasonSwap },
        { text: eq(h, k, r), isCorrect: false, reason: reasonNoSquare }
      ];
    } else {
      stem = `In the $xy$-plane, a circle has center ${center} and passes through the point $(${px}, ${py})$. Which of the following is an equation of the circle?`;
      radiusStep = `The radius is the distance from the center to $(${px}, ${py})$, so $r^2=(${px}-${paren(h)})^2+(${py}-${paren(k)})^2=${paren(a)}^2+${paren(b)}^2=${r2}$.`;
      optionsData = [
        { text: eq(h, k, r2), isCorrect: true, reason: '' },
        { text: eq(px, py, r2), isCorrect: false, reason: `this equation uses the point $(${px}, ${py})$ on the circle as the center instead of the center ${center}` },
        { text: eq(-h, -k, r2), isCorrect: false, reason: reasonSwap },
        { text: eq(h, k, r), isCorrect: false, reason: `this equation uses the radius, $${r}$, in place of $r^2=${r2}$, so it is a circle with radius $\\sqrt{${r}}$` }
      ];
    }

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. An equation of a circle in the $xy$-plane is $(x-h)^2+(y-k)^2=r^2$, where $(h, k)$ is the center and $r$ is the radius. Here the center is ${center}. ${radiusStep} Substituting gives $(x-${paren(h)})^2+(y-${paren(k)})^2=${mode === 'point' ? r2 : `${r}^2`}$, which is ${eq(h, k, r2)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: stem,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1319
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (h, k), translation: shift units]
 * - Difficulty factors: [Translation of a circle]
 * - Distractor patterns: [Wrong direction, changing the other coordinate, sign slip]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED (earlier):
 * - Reasons were assigned by shuffled position; replaced malformed (y--7) signs.
 *
 * FIXED (review of site question 843):
 * - Before: the translation was always to the right, the center was always
 *   (positive, negative), "up" and "down" were both the same slip (changing y),
 *   the reasons named no values, and x-coordinate / y-coordinate were outside math.
 * - Now: random direction and center, wrong choices are real slips (opposite
 *   direction, shift applied to the other coordinate, signs of the new center
 *   not reversed in the equation), each reason names the center of that choice,
 *   and a redraw loop keeps all four choices distinct.
 */

export const generator_1319 = {
  metadata: {
    id: "1319",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    type Dir = 'up' | 'down' | 'left' | 'right';
    const opposite: Record<Dir, Dir> = { up: 'down', down: 'up', left: 'right', right: 'left' };
    const vec: Record<Dir, [number, number]> = { up: [0, 1], down: [0, -1], left: [-1, 0], right: [1, 0] };
    // Same signed amount on the other coordinate (right 5 -> add 5 to y, i.e. up).
    const swapped: Record<Dir, Dir> = { up: 'right', down: 'left', right: 'up', left: 'down' };

    const rSq = (r: number) => r * r;
    const eq = (a: number, b: number, rr: number) => `${axisTerm('x', a)}+${axisTerm('y', b)}=${rr}`;

    let h = 0, k = 0, r = 0, shift = 0;
    let dir: Dir = 'right';
    let nh = 0, nk = 0, oh = 0, ok = 0, wh = 0, wk = 0;
    for (let guard = 0; guard < 200; guard++) {
      h = getRandomInt(-10, 10);
      k = getRandomInt(-8, 8);
      r = getRandomInt(2, 6);
      shift = getRandomInt(2, 7);
      dir = getRandomElement<Dir>(['up', 'down', 'left', 'right']);
      const [dx, dy] = vec[dir];
      nh = h + dx * shift; nk = k + dy * shift;     // correct
      oh = h - dx * shift; ok = k - dy * shift;     // opposite direction
      wh = h + dy * shift; wk = k + dx * shift;     // other coordinate
      // B's center needs both coordinates nonzero so the sign slip changes both terms;
      // all four centers distinct (same radius, so distinct equations).
      const keys = new Set([`${nh},${nk}`, `${oh},${ok}`, `${wh},${wk}`, `${-nh},${-nk}`]);
      if (nh !== 0 && nk !== 0 && keys.size === 4) break;
    }
    const rr = rSq(r);
    const isHoriz = dir === 'left' || dir === 'right';
    const coordName = isHoriz ? '$x$-coordinate' : '$y$-coordinate';
    const otherName = isHoriz ? '$y$-coordinate' : '$x$-coordinate';
    const adds = dir === 'right' || dir === 'up';
    const p = (n: number) => (n < 0 ? `(${n})` : `${n}`);
    const base = isHoriz ? h : k;
    const newVal = isHoriz ? nh : nk;

    const correctText = eq(nh, nk, rr);
    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      {
        text: eq(oh, ok, rr), isCorrect: false,
        reason: `$${eq(oh, ok, rr)}$ has center $(${oh}, ${ok})$, which translates circle A ${opposite[dir]} ${shift} units instead of ${dir}`
      },
      {
        text: eq(wh, wk, rr), isCorrect: false,
        reason: `$${eq(wh, wk, rr)}$ has center $(${wh}, ${wk})$, which translates circle A ${swapped[dir]} ${shift} units: it changes the ${otherName} instead of the ${coordName}`
      },
      {
        text: eq(-nh, -nk, rr), isCorrect: false,
        reason: `$${eq(-nh, -nk, rr)}$ has center $(${-nh}, ${-nk})$: it uses the coordinates of the new center $(${nh}, ${nk})$ in the equation without reversing their signs`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Circle A has equation $${eq(h, k, rr)}$. In the $xy$-plane, circle B is obtained by translating circle A ${isHoriz ? `to the ${dir}` : dir} ${shift} units. Which equation represents circle B?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. A circle with equation $(x-h)^{2}+(y-k)^{2}=r^{2}$ has center $(h, k)$ and radius $r$, so circle A has center $(${h}, ${k})$ and radius $${r}$. Translating ${isHoriz ? `to the ${dir}` : dir} ${shift} units ${adds ? 'adds' : 'subtracts'} ${shift} ${adds ? 'to' : 'from'} the ${coordName}: $${p(base)} ${adds ? '+' : '-'} ${shift} = ${newVal}$. The ${otherName} and the radius do not change, so circle B has center $(${nh}, ${nk})$ and radius $${r}$, and its equation is $${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

// Render one squared axis term of a circle equation for center coordinate `c`.
//   c > 0  -> "(x-c)^{2}"
//   c < 0  -> "(x+|c|)^{2}"
//   c == 0 -> "x^{2}"
function axisTerm(varName: 'x' | 'y', c: number): string {
  if (c === 0) return `${varName}^{2}`;
  if (c > 0) return `(${varName}-${c})^{2}`;
  return `(${varName}+${Math.abs(c)})^{2}`;
}

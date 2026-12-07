import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1305
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center coordinates: double digit (-4, 19), radius: 11]
 * - Difficulty factors: [Understanding circle bounds, inequality solving]
 * - Distractor patterns: [Using diameter instead of radius, sign errors on center]
 * - Constraints: [Point must be within circle bounds]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 *
 * Review fix: the wrong choices were random values a few units past the ends of the interval
 * (no real slip), negatives in plain text used hyphens, h and r were used without being
 * defined, and h = 0 printed (x-0). Now each wrong choice comes from a real slip: going a full
 * diameter from the center, reading the center's x-coordinate with the wrong sign, or using the
 * y-coordinate of the center (a possible value of b, not a). h is never 0 and k can be negative.
 */

export const generator_1305 = {
  metadata: {
    id: "1305",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const m = (n: number) => (n < 0 ? `-${Math.abs(n)}` : `${n}`);
    const mm = (n: number) => `$${m(n)}$`; // numbers in plain text go in math so negatives get a real minus sign
    const shift = (v: string, c: number) => `(${v}${c > 0 ? '-' : '+'}${Math.abs(c)})^{2}`;

    for (let attempt = 0; attempt < 200; attempt++) {
      const hAbs = getRandomInt(3, 15);
      const h = Math.random() < 0.5 ? hAbs : -hAbs;
      const kAbs = getRandomInt(5, 30);
      const k = Math.random() < 0.3 ? -kAbs : kAbs;
      const r = getRandomInt(8, 20);
      if (Math.abs(k - h) < 3) continue;

      const xMin = h - r;
      const xMax = h + r;

      // Correct value: any x inside the interval other than the center's x itself.
      const correctA = getRandomInt(xMin + 1, xMax - 1);
      if (correctA === h) continue;

      // Slip 1: moves the diameter 2r from the center instead of the radius r.
      const diaSide = Math.random() < 0.5 ? 1 : -1;
      const dDiameter = h + diaSide * 2 * r;
      // Slip 2: reads the center's x-coordinate as -h; the end of that wrong interval that lies outside the true one.
      const dSign = h < 0 ? -h + r : -h - r;
      // Slip 3: uses the y-coordinate of the center, so k + r or k - r is a possible value of b, not of a.
      const dY = k > h ? k + r : k - r;

      const values = [correctA, dDiameter, dSign, dY];
      if (new Set(values).size !== 4) continue;
      if ([dDiameter, dSign, dY].some(v => v >= xMin && v <= xMax)) continue;

      const optionsData = [
        { value: correctA, isCorrect: true, reason: '' },
        {
          value: dDiameter,
          isCorrect: false,
          reason: `${mm(dDiameter)} is ${2 * r} units from ${mm(h)}, which uses the diameter, $${2 * r}$, as the greatest horizontal distance from the center instead of the radius, $${r}$, so it is outside the interval from ${mm(xMin)} to ${mm(xMax)}`
        },
        {
          value: dSign,
          isCorrect: false,
          reason: `${mm(dSign)} is $${m(-h)}${h < 0 ? '+' : '-'}${r}$, which uses ${mm(-h)} instead of ${mm(h)} as the $x$-coordinate of the center, so it is outside the interval from ${mm(xMin)} to ${mm(xMax)}`
        },
        {
          value: dY,
          isCorrect: false,
          reason: `${mm(dY)} is $${m(k)}${k > h ? '+' : '-'}${r}$, a possible value of $b$ (the $y$-coordinate), not of $a$, and it is outside the interval from ${mm(xMin)} to ${mm(xMax)}`
        }
      ];

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        text: mm(opt.value),
        letter: String.fromCharCode(65 + index)
      }));

      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `$$${shift('x', h)}+${shift('y', k)}=${r * r}$$\nThe graph of the given equation is a circle in the $xy$-plane. The point $(a, b)$ lies on the circle. Which of the following is a possible value for $a$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. The equation has the form $(x-h)^{2}+(y-k)^{2}=r^{2}$, so the circle has center $(${m(h)}, ${m(k)})$ and radius $\\sqrt{${r * r}}=${r}$. A point on the circle can be at most ${r} units to the left or right of the center, so its $x$-coordinate $a$ satisfies $${m(h)}-${r}\\le a\\le ${m(h)}+${r}$, that is, $${m(xMin)}\\le a\\le ${m(xMax)}$. Of the choices, only ${mm(correctA)} is in this interval, so it is a possible value for $a$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_1305: could not build distinct choices');
  }
};

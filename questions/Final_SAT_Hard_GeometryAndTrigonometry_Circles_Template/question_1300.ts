import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1300
 *
 * A circle is given in general form  x^2 + Bx + y^2 = Cy + D.  Moving Cy to the
 * left and completing the square gives (x - h)^2 + (y - k)^2 = D + h^2 + k^2,
 * so the radius is sqrt(D + h^2 + k^2).
 *
 * Before: the radius squared was always a perfect square, so the choices were
 * things like sqrt(196); a graph labeled the center and let students read the
 * radius off the axes (the stem never mentioned it); the explanation used h, k and
 * D without defining them; and two wrong choices were not real slips (adding
 * h^2 + k^2 "again", doubling r^2). Now there is no figure, as in the SAT item,
 * the radius squared is a squarefree number such as 167, and the wrong choices
 * are the real slips: forgetting the square root, forgetting to add the
 * completing-the-square constants to the right side, and adding half of each
 * coefficient instead of its square.
 */

// True when n has no square factor greater than 1, so sqrt(n) is already simplified.
const isSquarefree = (n: number) => {
  for (let f = 2; f * f <= n; f++) if (n % (f * f) === 0) return false;
  return true;
};

export const generator_1300 = {
  metadata: {
    id: "1300",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: center (h, k) with random signs and a positive constant D.
    let h = 0, k = 0, D = 0, R = 0, noSquares = 0, halves = 0;
    do {
      h = getRandomElement([-1, 1]) * getRandomInt(4, 10);
      k = getRandomElement([-1, 1]) * getRandomInt(2, 6);
      D = getRandomInt(20, 130);
      R = D + h * h + k * k;                     // radius squared
      noSquares = D;                             // slip: right side never got h^2 + k^2
      halves = D + Math.abs(h) + Math.abs(k);    // slip: added half coefficients, not squares
    } while (!(isSquarefree(R) && isSquarefree(noSquares) && isSquarefree(halves)));

    // Printed coefficients: x^2 + Bx + y^2 = Cy + D, with B = -2h and C = 2k.
    const B = -2 * h;
    const C = 2 * k;
    const signed = (c: number, v: string) => `${c < 0 ? '-' : '+'} ${Math.abs(c)}${v}`;
    const bin = (v: string, c: number) => `(${v} ${c < 0 ? '+' : '-'} ${Math.abs(c)})`;
    const xHalf = B / 2;   // = -h
    const yHalf = -C / 2;  // half of the y coefficient after moving Cy left, = -k

    // STEP 2: options. All four values differ: R > sqrt(R), and
    // D < D + |h| + |k| < D + h^2 + k^2 because |h| >= 4 and |k| >= 2.
    const optionsData = [
      { text: `$\\sqrt{${R}}$`, isCorrect: true, reason: '' },
      { text: `$${R}$`, isCorrect: false, reason: `$${R}$ is the square of the radius, $r^2$; the radius is the square root of this number` },
      { text: `$\\sqrt{${noSquares}}$`, isCorrect: false, reason: `$\\sqrt{${noSquares}}$ results from adding $${xHalf * xHalf}$ and $${yHalf * yHalf}$ to the left side to complete the squares but not adding them to the right side` },
      { text: `$\\sqrt{${halves}}$`, isCorrect: false, reason: `$\\sqrt{${halves}}$ results from adding $${Math.abs(xHalf)}$ and $${Math.abs(yHalf)}$, half of $${Math.abs(B)}$ and half of $${Math.abs(C)}$, to the right side instead of their squares, $${xHalf * xHalf}$ and $${yHalf * yHalf}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correct = shuffledOptions.find(o => o.isCorrect)!;
    const wrong = shuffledOptions.filter(o => !o.isCorrect);

    const moveWord = C > 0 ? `Subtracting $${C}y$ from` : `Adding $${-C}y$ to`;

    return {
      questionText: `$$x^2 ${signed(B, 'x')} + y^2 = ${C}y + ${D}$$ In the $xy$-plane, the graph of the given equation is a circle. What is the length of the circle's radius?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correct.text,
      explanation: `Choice ${correct.letter} is correct. ${moveWord} both sides of the equation gives $x^2 ${signed(B, 'x')} + y^2 ${signed(-C, 'y')} = ${D}$. To complete the square for $x$, take half of $${B}$, which is $${xHalf}$, and square it to get $${xHalf * xHalf}$. To complete the square for $y$, take half of $${-C}$, which is $${yHalf}$, and square it to get $${yHalf * yHalf}$. Adding $${xHalf * xHalf}$ and $${yHalf * yHalf}$ to both sides gives $${bin('x', h)}^2 + ${bin('y', k)}^2 = ${D} + ${xHalf * xHalf} + ${yHalf * yHalf}$, or $${bin('x', h)}^2 + ${bin('y', k)}^2 = ${R}$. A circle with equation $(x - h)^2 + (y - k)^2 = r^2$ has radius $r$, so $r^2 = ${R}$ and the radius is $\\sqrt{${R}}$. ${wrong.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

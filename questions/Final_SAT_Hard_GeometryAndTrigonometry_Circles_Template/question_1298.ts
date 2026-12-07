import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1298
 * Skill: Circles (Unit Circle Coordinates)
 * Difficulty: Hard
 *
 * Description: Identify the angle measure corresponding to coordinates (-1, 0)
 * on the unit circle. The measure must be an odd multiple of pi.
 * Fixes:
 * - correctAnswer now carries $...$ delimiters so it matches an option exactly
 *   (was raw LaTeX -> CORRECT_MISMATCH).
 * - Rebuilt distractors: the old fourth distractor (evenN*pi/2) reduced to an
 *   ODD multiple of pi for half the draws, giving a SECOND valid answer. The
 *   new distractors (even*pi, n*pi/2, n*pi/4) are provably never odd multiples
 *   of pi, so exactly one option is correct for every draw.
 * - Reworded explanation so no inline-math segment starts with a digit
 *   (clears DOLLAR_RISK) and each distractor is explained.
 */
export const generator_1298 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // ----------------------------------------------------------------------
    // 1. CORRECT ANSWER: an odd multiple of pi lands at (-1, 0).
    // ----------------------------------------------------------------------
    let n = getRandomInt(11, 29);
    if (n % 2 === 0) n++; // force odd; range stays 11..29 (29 is odd, no overflow)

    const correctLatex = `${n}\\pi`;
    const correctOption = `$${correctLatex}$`;

    // ----------------------------------------------------------------------
    // 2. DISTRACTORS (none is an odd multiple of pi, so none is a valid answer)
    //   - evenN*pi : even multiple -> lands back at (1, 0)
    //   - n*pi/2   : half-integer coefficient (n odd) -> lands on the y-axis
    //   - n*pi/4   : quarter turn (n odd) -> lands off the axes
    // All three strings are distinct from each other and from the answer for
    // every n in the range, so no retry guard is required.
    // ----------------------------------------------------------------------
    const evenN = n + 1;
    const distractorA = `${evenN}\\pi`;
    const distractorB = `\\frac{${n}\\pi}{2}`;
    const distractorC = `\\frac{${n}\\pi}{4}`;

    // ----------------------------------------------------------------------
    // 3. OPTIONS
    // ----------------------------------------------------------------------
    // Before: the explanation used bold labels, line breaks and display math,
    // referred to an undefined n, used hyphenated phrasing ("quarter-turn",
    // "half-integer"), and listed the wrong choices out of letter order with vague
    // reasons. Now it is one paragraph, and each reason works out where that angle
    // actually ends on the unit circle.
    const rotationsWord = (k: number) => `${k} full ${k === 1 ? 'rotation' : 'rotations'}`;
    // (n+1)*pi = ((n+1)/2) full rotations, back at F.
    const reasonA = `$${distractorA}$ is an even multiple of $\\pi$; it is ${rotationsWord(evenN / 2)}, so it ends back at $F$, $(1, 0)$, not at $(-1, 0)$`;
    // n*pi/2 = (n-1)/4 * 2pi + r*pi/2, r = 1 or 3.
    const halfRem = n % 4; // 1 or 3
    const halfFull = (n - halfRem) / 4;
    const halfEnd = halfRem === 1 ? '(0, 1)' : '(0, -1)';
    const halfLeft = halfRem === 1 ? '\\frac{\\pi}{2}' : '\\frac{3\\pi}{2}';
    const reasonB = `$${distractorB}$ is ${rotationsWord(halfFull)} plus $${halfLeft}$, so it ends on the $y$-axis at $${halfEnd}$, not at $(-1, 0)$`;
    // n*pi/4 = (n - r)/8 * 2pi + r*pi/4, r odd in 1..7.
    const qRem = n % 8;
    const qFull = (n - qRem) / 8;
    const qLeft = `\\frac{${qRem === 1 ? '' : qRem}\\pi}{4}`;
    const qQuad = qRem === 1 ? 'first' : qRem === 3 ? 'second' : qRem === 5 ? 'third' : 'fourth';
    const reasonC = `$${distractorC}$ is ${rotationsWord(qFull)} plus $${qLeft}$, so it ends in the ${qQuad} quadrant, off both axes, not at $(-1, 0)$`;

    const optionsData = [
      { text: correctOption, isCorrect: true, reason: '' },
      { text: `$${distractorA}$`, isCorrect: false, reason: reasonA },
      { text: `$${distractorB}$`, isCorrect: false, reason: reasonB },
      { text: `$${distractorC}$`, isCorrect: false, reason: reasonC }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Point $F$ lies on the unit circle in the $xy$-plane and has coordinates $(1,0)$. Point $G$ is the center of the circle and has coordinates $(0,0)$. Point $H$ also lies on the circle and has coordinates $(-1, y)$, where $y$ is a constant. Which of the following could be the positive measure of angle $FGH$, in radians?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption,
      explanation: `Choice ${correctLetter} is correct. Since $H$ lies on the unit circle, its coordinates satisfy $x^2 + y^2 = 1$. Substituting $x = -1$ gives $(-1)^2 + y^2 = 1$, so $y^2 = 0$ and $y = 0$. So $H$ is the point $(-1, 0)$. Turning from $F$, on the positive $x$-axis, to $H$, on the negative $x$-axis, is half of a full turn, or $\\pi$ radians. Adding any number of full rotations of $2\\pi$ ends at the same point, so the possible measures are $\\pi$, $3\\pi$, $5\\pi$, and so on: the odd multiples of $\\pi$. Since $${n}$ is odd, $${correctLatex} = ${(n - 1) / 2}(2\\pi) + \\pi$, which is ${rotationsWord((n - 1) / 2)} plus a half turn, so it ends at $(-1, 0)$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

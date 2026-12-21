import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 771
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [min width: 7.5, max width: 9.0, curb length: 135]
 * - Difficulty factors: [Inverse relationship, division with decimals, compound inequality]
 * - Distractor patterns: [A=wrong variable range, B=width range not count, C=equated curb length with max spaces]
 * - Constraints: [n must satisfy 135/maxWidth <= n <= 135/minWidth]
 * - Question type: [Word Problem -> Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_771 = {
  metadata: {
    id: "771",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1242): the stem claimed "in North America" the standard width was a random range
    // (as wide as 12.5 feet or as narrow as 6 feet), which is false; it never said the spaces
    // fill the whole curb, so the lower bound was not answerable; the quotients were rarely
    // whole numbers, so the explanation needed floor and ceiling; one wrong choice
    // ("swaps the lower bound") was no real slip, and no reason named the wrong value; numbers
    // in the explanation sat outside math. Now the width rule is a town's rule with realistic
    // widths, the spaces fill the curb exactly, both quotients are whole numbers by
    // construction, the business varies, and each wrong choice is a real slip naming its value.
    const fmtW = (w: number) => (Number.isInteger(w) ? `${w}` : w.toFixed(1));
    const fmtN = (v: number) => {
      const s = Number.isInteger(v) ? v.toLocaleString('en-US') : v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
      return s.replace(/,/g, '{,}');
    };

    let minWidth = 0, maxWidth = 0, curbLength = 0, minSpaces = 0, maxSpaces = 0;
    for (let tries = 0; tries < 500; tries++) {
      // Realistic widths of a parking space: 7.5 to 10 feet in half feet.
      const lo = getRandomInt(15, 18) / 2;           // 7.5, 8, 8.5, 9
      const hi = lo + getRandomInt(1, 5) / 2;        // 0.5 to 2.5 feet wider
      if (hi > 10) continue;
      // Pick the fewest spaces so that the curb length is a whole number of feet.
      const fewest = getRandomInt(12, 32); // well above any width, so no choice repeats another
      const L = fewest * hi;
      if (!Number.isInteger(L)) continue;
      const most = L / lo;
      if (!Number.isInteger(most) || most <= fewest) continue;
      if (L < 60 || L > 300) continue;
      // Keep the multiplied wrong choice in whole numbers.
      if (!Number.isInteger(L * lo) || !Number.isInteger(L * hi)) continue;
      minWidth = lo; maxWidth = hi; curbLength = L; minSpaces = fewest; maxSpaces = most;
      break;
    }
    if (curbLength === 0) { minWidth = 7.5; maxWidth = 9; curbLength = 135; minSpaces = 15; maxSpaces = 18; }

    const lowProd = curbLength * minWidth;
    const highProd = curbLength * maxWidth;

    const businesses = ['restaurant', 'grocery store', 'library', 'dental clinic', 'hardware store', 'bakery'];
    const business = businesses[getRandomInt(0, businesses.length - 1)];
    const article = /^[aeiou]/.test(business) ? 'an' : 'a';

    const minW = fmtW(minWidth), maxW = fmtW(maxWidth);

    // STEP 2: Options, each with its own reason so the explanation stays right after shuffling.
    const optionsData = [
      { text: `$${minSpaces} \\leq n \\leq ${maxSpaces}$`, isCorrect: true, reason: '' },
      { text: `$${minW} \\leq n \\leq ${maxW}$`, isCorrect: false,
        reason: `$${minW} \\leq n \\leq ${maxW}$ is the range of possible widths of one space, in feet, not the range of the number of spaces` },
      { text: `$${fmtN(lowProd)} \\leq n \\leq ${fmtN(highProd)}$`, isCorrect: false,
        reason: `$${fmtN(lowProd)} \\leq n \\leq ${fmtN(highProd)}$ comes from multiplying the curb length, $${curbLength}$ feet, by each width instead of dividing it by each width` },
      { text: `$${minSpaces} \\leq n \\leq ${curbLength}$`, isCorrect: false,
        reason: `$${curbLength}$ is the curb length in feet; using it as the greatest number of spaces would mean each space is only $1$ foot wide, not at least $${minW}$ feet wide` },
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation.
    const explanation = `Choice ${correctOption.letter} is correct. If each of the $n$ spaces is $w$ feet wide and together they fill the curb, then $nw = ${curbLength}$, so $w = \\frac{${curbLength}}{n}$. The width must satisfy $${minW} \\leq \\frac{${curbLength}}{n} \\leq ${maxW}$. Wider spaces mean fewer spaces: with the widest spaces, $n = \\frac{${curbLength}}{${maxW}} = ${minSpaces}$, and with the narrowest spaces, $n = \\frac{${curbLength}}{${minW}} = ${maxSpaces}$. Therefore $${minSpaces} \\leq n \\leq ${maxSpaces}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `A town's parking rules require each parking space to be at least $${minW}$ feet wide and no more than $${maxW}$ feet wide. The owner of ${article} ${business} is repainting the parking lot and wants to place $n$ parking spaces of equal width side by side, perpendicular to a curb that is $${curbLength}$ feet long, so that the spaces fill the entire length of the curb. Which of the following describes all the possible values of $n$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

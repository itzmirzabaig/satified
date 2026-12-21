import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 789
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [daily miles: 72-77, days: 16]
 * - Difficulty factors: [Range multiplication, compound inequality]
 * - Distractor patterns: [A=addition instead of multiplication, C=added to x, D=divided by days]
 * - Constraints: [72*16 <= x <= 77*16]
 * - Question type: [Word Problem -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - correctAnswer now equals the shuffled correct option's exact text (was the
 *   bare product form "minTotal <= x <= maxTotal", which matched no option
 *   whose text is written as "(min)(days) <= x <= (max)(days)" -> CORRECT_MISMATCH).
 * - Distractors tracked by kind so the explanation names each by its true
 *   post-shuffle letter (old code used positional incorrectOptions[i]).
 * - Per-day mileage and day count written as plain prose so no bare $<digit>
 *   collides with $x$ -> clears DOLLAR_RISK.
 * - All values are integers (products of integers), so no float artifacts; the
 *   four option strings are structurally distinct for every draw (no retry).
 */

export const generator_789 = {
  metadata: {
    id: "789",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1260): the wrong-choice reasons named no values and did not say what each
    // inequality claims, x and the per-day numbers in the explanation sat outside math, totals
    // of 1,000 or more had no comma, and every draw was the same whale with a daily range of up
    // to 115 miles. Now the setting varies (whale, hiker, delivery driver) with plausible
    // ranges, totals are typeset with {,} commas, and each reason names its inequality, the
    // slip and the range of totals it would give.
    const settings = [
      { stem: (lo: number, hi: number, d: number) => `A model estimates that whales from a certain species travel ${lo} to ${hi} miles in the ocean each day during their migration. Based on this model, which inequality represents the estimated total number of miles, $x$, a whale could travel in ${d} days of its migration?`,
        who: 'the whale', verb: 'travels', units: 'days', loMin: 60, loMax: 75, spreadMin: 5, spreadMax: 15, dMin: 10, dMax: 25 },
      { stem: (lo: number, hi: number, d: number) => `A hiker on a long trail plans to hike ${lo} to ${hi} miles each day. Based on this plan, which inequality represents the total number of miles, $x$, the hiker could hike in ${d} days?`,
        who: 'the hiker', verb: 'hikes', units: 'days', loMin: 14, loMax: 18, spreadMin: 3, spreadMax: 6, dMin: 5, dMax: 12 },
      { stem: (lo: number, hi: number, d: number) => `A delivery driver drives ${lo} to ${hi} miles each workday. Which inequality represents the total number of miles, $x$, the driver could drive in ${d} workdays?`,
        who: 'the driver', verb: 'drives', units: 'workdays', loMin: 110, loMax: 140, spreadMin: 10, spreadMax: 30, dMin: 5, dMax: 20 }
    ];
    const s = settings[getRandomInt(0, settings.length - 1)];

    // STEP 1: Random values. days < minDaily always, so minDaily - days stays positive.
    const minDaily = getRandomInt(s.loMin, s.loMax);
    const maxDaily = minDaily + getRandomInt(s.spreadMin, s.spreadMax); // strictly greater than min
    const days = getRandomInt(s.dMin, s.dMax);

    // STEP 2: Products (all integers).
    const minTotal = minDaily * days;
    const maxTotal = maxDaily * days;
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // STEP 3: Options, each wrong choice one slip with a reason naming its values.
    const addText = `$${minDaily} + ${days} \\leq x \\leq ${maxDaily} + ${days}$`;
    const correctText = `$(${minDaily})(${days}) \\leq x \\leq (${maxDaily})(${days})$`;
    const addXText = `$${minDaily} \\leq ${days} + x \\leq ${maxDaily}$`;
    const coeffXText = `$${minDaily} \\leq ${days}x \\leq ${maxDaily}$`;
    const optionsData = [
      { text: addText, isCorrect: false,
        reason: `${addText} adds the $${days}$ ${s.units} to each daily distance instead of multiplying, so it gives totals of only $${minDaily + days}$ to $${maxDaily + days}$ miles` },
      { text: correctText, isCorrect: true, reason: '' },
      { text: addXText, isCorrect: false,
        reason: `${addXText} adds the $${days}$ ${s.units} to the total $x$ instead of multiplying the daily distances by $${days}$, so it says $x$ is between $${minDaily - days}$ and $${maxDaily - days}$ miles` },
      { text: coeffXText, isCorrect: false,
        reason: `${coeffXText} multiplies $x$ by $${days}$ as if $x$ were the distance for one day, but $x$ is already the total, so it says $${days}x$ is at most $${maxDaily}$ miles, which would make the total smaller than the distance for a single day` }
    ];

    // STEP 4: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Explanation (values typeset, totals with {,} commas).
    const explanation =
      `Choice ${correctOption.letter} is correct. Each ${s.units.slice(0, -1)} ${s.who} ${s.verb} at least $${minDaily}$ miles and at most $${maxDaily}$ miles, so in $${days}$ ${s.units} the total distance is at least $(${minDaily})(${days}) = ${fm(minTotal)}$ miles and at most $(${maxDaily})(${days}) = ${fm(maxTotal)}$ miles. ` +
      `The total distance $x$ must lie between these values, so $(${minDaily})(${days}) \\leq x \\leq (${maxDaily})(${days})$, which is $${fm(minTotal)} \\leq x \\leq ${fm(maxTotal)}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 6: Return question data.
    return {
      questionText: s.stem(minDaily, maxDaily, days),
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1445
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [acceleration: 7.3 (single decimal), conversion: 1 mile = 1609m]
 * - Difficulty factors: [Complex unit conversion with squared time units, dimensional analysis]
 * - Distractor patterns: [0.3: dividing by 60 instead of 60², 195.8/220.4: calculation errors]
 * - Constraints: [Must convert m/s² to mi/min² using squared conversion factor]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 *
 * FIXED (literal "**" showing in the stem):
 * - The stem contained Markdown emphasis ("**miles per minute squared**"),
 *   but the question pipeline injects text as HTML and does not process
 *   Markdown, so the asterisks passed through literally. Replaced with the
 *   pipeline's native emphasis: <b>...</b>. No question logic changed.
 */

export const generator_1445 = {
  metadata: {
    id: "1445",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // FIX: before, the explanation wrote "8.3 × (3600/1609) = 8.3 × 2.2374 = 18.6"
    // although 2.2374 and 18.6 are rounded; one wrong choice used "an approximate
    // conversion factor of 2", which is not a real slip; the reasons named no values;
    // "mile-meter" was hyphenated; and the stem had a raw comma inside math.
    // Now the explanation uses ≈ for rounded values, the third wrong choice is the
    // student who flips the mile factor AND uses 60 instead of 60², every reason
    // shows its computation, and the stem writes 1{,}609.
    const acceleration = getRandomInt(15, 100) / 10; // 1.5 to 10.0, one decimal

    const metersPerMile = 1609;
    const secondsPerMinute = 60;
    const secondsSq = secondsPerMinute * secondsPerMinute; // 3,600

    const r1 = (x: number) => Math.round(x * 10) / 10; // nearest tenth, as the stem asks
    const fmt = (n: number) => n.toLocaleString('en-US');

    // Correct: a m/s² × (1 mi / 1,609 m) × (60 s / 1 min)² = a × 3,600 / 1,609 mi/min².
    const exact = acceleration * secondsSq / metersPerMile;
    const correct = r1(exact);

    // Wrong choices, each one real slip (values sit near 0.037a, 0.447a and 26.8a,
    // far from the answer near 2.24a, so they never collide for a in [1.5, 10]).
    const dForgetSquare = r1(acceleration * secondsPerMinute / metersPerMile);  // 60, not 60²
    const dInvertMile = r1(acceleration * metersPerMile / secondsSq);           // 1,609 on top
    const dBoth = r1(acceleration * metersPerMile / secondsPerMinute);          // 1,609 on top, divides by 60 (like the original's 195.8 choice)

    const optionsData = [
      { text: correct.toFixed(1), isCorrect: true, reason: '' },
      {
        text: dForgetSquare.toFixed(1),
        isCorrect: false,
        reason: `${dForgetSquare.toFixed(1)} comes from ${acceleration} × 60 ÷ ${fmt(metersPerMile)}, which multiplies by 60 instead of 60² = ${fmt(secondsSq)}, so only one of the two factors of seconds is changed to minutes`
      },
      {
        text: dInvertMile.toFixed(1),
        isCorrect: false,
        reason: `${dInvertMile.toFixed(1)} comes from ${acceleration} × ${fmt(metersPerMile)} ÷ ${fmt(secondsSq)}, which multiplies by ${fmt(metersPerMile)} instead of dividing by it and divides by ${fmt(secondsSq)} instead of multiplying, so both conversion factors are upside down`
      },
      {
        text: dBoth.toFixed(1),
        isCorrect: false,
        reason: `${dBoth.toFixed(1)} comes from ${acceleration} × ${fmt(metersPerMile)} ÷ 60, which multiplies by ${fmt(metersPerMile)} instead of dividing by it and divides by 60 instead of multiplying by 60²`
      }
    ];

    if (new Set(optionsData.map(o => o.text)).size !== 4) {
      throw new Error('question_1445: duplicate option values');
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since 1 mile = ${fmt(metersPerMile)} meters, multiply by 1 mile per ${fmt(metersPerMile)} meters to change meters to miles. Since the time unit is squared (seconds times seconds), multiply by 60 seconds per minute twice, which is 60² = ${fmt(secondsSq)}. This gives ${acceleration} × ${fmt(secondsSq)} ÷ ${fmt(metersPerMile)} ≈ ${exact.toFixed(3)}, which is ${correct.toFixed(1)} miles per minute squared to the nearest tenth. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `The speed of a vehicle is increasing at a rate of $${acceleration}$ meters per second squared. What is this rate, in <b>miles per minute squared</b>, rounded to the nearest tenth? (Use $1 \\text{ mile} = 1{,}609 \\text{ meters}$.)`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correct.toFixed(1),
      explanation: explanation
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 731
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = 55.20 - 0.16x, evaluate at x = 326]
 * - Difficulty factors: [Decimal arithmetic, function evaluation]
 * - Distractor patterns: [A = initial value, C = rate only, D = wrong calculation]
 * - Constraints: [None - straightforward evaluation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_731 = {
  metadata: {
    id: "731",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the model started at 50 to 60 degrees Celsius and was evaluated on day 300 to 350,
    // so many draws gave hot water near 50 C or temperatures far below freezing (such as
    // -18.58 C), which is false for surface water; ordinals printed as "323th" and "342th";
    // one wrong choice was "using wrong x value or calculation error" (no real slip) and no
    // reason named its value; the explanation used a colon list; and it always asked for f(x).
    // Now the model is in degrees Fahrenheit for 0 to 90 days after September 1 (about 68 to 76 F
    // falling 0.20 to 0.35 F per day, as a lake cools in fall), every value is exact in
    // hundredths, each wrong choice is a real slip whose reason names its value, and it asks
    // either for the temperature on one day or for the drop in temperature between two days.
    const f2 = (h: number) => (h / 100).toFixed(2); // exact: h is an integer number of hundredths
    const water = getRandomElement(['a lake', 'a pond', 'a reservoir']);
    const place = water.slice(2);

    let questionText = '';
    let solution = '';
    let optionsData: { h: number; isCorrect: boolean; reason: string }[] = [];
    const askTemp = Math.random() < 0.5;

    for (let tries = 0; tries < 100; tries++) {
      const B = getRandomInt(6800, 7600); // initial temperature in hundredths of a degree
      const R = getRandomInt(20, 35);     // drop per day in hundredths of a degree
      const bT = f2(B);
      const rT = f2(R);
      const f = (x: number) => B - R * x;
      const intro = `The function $f(x) = ${bT} - ${rT}x$ gives the estimated surface water temperature $f(x)$, in degrees Fahrenheit, of ${water} $x$ days after September 1, where $0 \\le x \\le 90$.`;

      if (askTemp) {
        // Variant A: temperature on one day.
        const x = getRandomInt(30, 90);
        const drop = R * x;
        questionText = `${intro} Based on the model, what is the estimated surface water temperature, in degrees Fahrenheit, of the ${place} ${x} days after September 1?`;
        solution = `Substitute $${x}$ for $x$ in the function: $f(${x}) = ${bT} - ${rT}(${x}) = ${bT} - ${f2(drop)} = ${f2(f(x))}$. So the estimated temperature is $${f2(f(x))}$ degrees Fahrenheit.`;
        optionsData = [
          { h: f(x), isCorrect: true, reason: '' },
          { h: B + drop, isCorrect: false,
            reason: `$${f2(B + drop)}$ is $${bT} + ${f2(drop)}$, which adds the drop of $${rT}(${x})$ instead of subtracting it` },
          { h: drop, isCorrect: false,
            reason: `$${f2(drop)}$ is $${rT}(${x})$, the amount the temperature drops in ${x} days, not the temperature itself` },
          { h: B, isCorrect: false,
            reason: `$${bT}$ is $f(0)$, the estimated temperature on September 1, which leaves out the drop over ${x} days` }
        ];
      } else {
        // Variant B: drop in temperature between two days.
        const x1 = getRandomInt(10, 45);
        const x2 = x1 + getRandomInt(15, 90 - x1 < 45 ? 90 - x1 : 45);
        const d = x2 - x1;
        const diff = R * d;
        questionText = `${intro} Based on the model, by how many degrees Fahrenheit does the estimated surface water temperature of the ${place} decrease from ${x1} days after September 1 to ${x2} days after September 1?`;
        solution = `The estimated temperatures are $f(${x1}) = ${bT} - ${rT}(${x1}) = ${f2(f(x1))}$ and $f(${x2}) = ${bT} - ${rT}(${x2}) = ${f2(f(x2))}$. The decrease is $${f2(f(x1))} - ${f2(f(x2))} = ${f2(diff)}$ degrees. This matches $${rT}(${x2} - ${x1}) = ${rT}(${d}) = ${f2(diff)}$, since the temperature drops $${rT}$ degrees each day.`;
        optionsData = [
          { h: diff, isCorrect: true, reason: '' },
          { h: R * x2, isCorrect: false,
            reason: `$${f2(R * x2)}$ is $${rT}(${x2})$, the drop from September 1 to day $${x2}$ rather than from day $${x1}$` },
          { h: f(x2), isCorrect: false,
            reason: `$${f2(f(x2))}$ is $f(${x2})$, the estimated temperature ${x2} days after September 1, not the decrease` },
          { h: R, isCorrect: false,
            reason: `$${rT}$ is the decrease for only $1$ day, not for the $${d}$ days from day $${x1}$ to day $${x2}$` }
        ];
      }
      if (new Set(optionsData.map(o => o.h)).size === 4) break;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      text: f2(opt.h),
      isCorrect: opt.isCorrect,
      reason: opt.reason,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 725
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 14.70, rate: 0.44, depth: 105]
 * - Difficulty factors: [Decimal arithmetic, rate application]
 * - Distractor patterns: [B = just water pressure, C = initial only, D = rate only]
 * - Constraints: [None - straightforward calculation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_725 = {
  metadata: {
    id: "725",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed: the sea level pressure (13 to 15 psi) and the rate (0.30 to 0.60 psi per foot)
    // were random, which states false facts (air pressure at sea level is about 14.70 psi and
    // pressure in seawater rises about 0.44 psi per foot); the answers came from Math.round on
    // floats; two wrong choices (the sea level pressure alone, the rate alone) were no real slip
    // and no reason named its value; the explanation had no math typesetting; and it always asked
    // for the total pressure at one depth. Now the facts are true, every value is computed exactly
    // in hundredths, each wrong choice is a real slip with a reason naming its value, and the
    // question asks either for the total pressure at one depth or for how much greater the
    // pressure is at one depth than at another.
    const SEA = 1470; // sea level pressure in hundredths of a psi (14.70)
    const RATE = 44;  // increase per foot in hundredths of a psi (0.44)
    const f2 = (h: number) => (h / 100).toFixed(2); // exact: h is an integer number of hundredths
    const seaT = f2(SEA);
    const rateT = f2(RATE);

    const intro = `The pressure exerted on a scuba diver at sea level is ${seaT} pounds per square inch (psi). For each foot the scuba diver descends below sea level, the pressure exerted on the scuba diver increases by ${rateT} psi.`;

    let questionText: string;
    let solution: string;
    let optionsData: { h: number; isCorrect: boolean; reason: string }[];

    if (Math.random() < 0.5) {
      // Variant A: total pressure at one depth.
      const depth = getRandomInt(80, 120);
      const water = RATE * depth;
      const total = SEA + water;
      questionText = `${intro} What is the total pressure, in psi, exerted on the scuba diver at ${depth} feet below sea level?`;
      solution = `The total pressure is the pressure at sea level plus the increase per foot multiplied by the number of feet, so it is $${seaT} + ${rateT}(${depth}) = ${seaT} + ${f2(water)} = ${f2(total)}$ psi.`;
      optionsData = [
        { h: total, isCorrect: true, reason: '' },
        { h: water, isCorrect: false,
          reason: `$${f2(water)}$ is only the increase in pressure, $${rateT}(${depth})$, and leaves out the pressure of $${seaT}$ psi at sea level` },
        { h: SEA + RATE, isCorrect: false,
          reason: `$${f2(SEA + RATE)}$ is $${seaT} + ${rateT}$, which adds the increase for only $1$ foot instead of multiplying it by $${depth}$` },
        { h: water - SEA, isCorrect: false,
          reason: `$${f2(water - SEA)}$ is $${f2(water)} - ${seaT}$, which subtracts the pressure at sea level instead of adding it` }
      ];
    } else {
      // Variant B: how much greater the pressure is at a deeper depth than at a shallower one.
      const d1 = getRandomInt(20, 60);
      const d2 = d1 + getRandomInt(20, 70);
      const diff = RATE * (d2 - d1);
      const p1 = SEA + RATE * d1;
      const p2 = SEA + RATE * d2;
      questionText = `${intro} How much greater, in psi, is the pressure exerted on the scuba diver at ${d2} feet below sea level than at ${d1} feet below sea level?`;
      solution = `At ${d1} feet the pressure is $${seaT} + ${rateT}(${d1}) = ${f2(p1)}$ psi, and at ${d2} feet it is $${seaT} + ${rateT}(${d2}) = ${f2(p2)}$ psi. The difference is $${f2(p2)} - ${f2(p1)} = ${f2(diff)}$ psi. This is the same as $${rateT}(${d2} - ${d1}) = ${rateT}(${d2 - d1}) = ${f2(diff)}$, because the pressure at sea level is part of both totals.`;
      optionsData = [
        { h: diff, isCorrect: true, reason: '' },
        { h: p2, isCorrect: false,
          reason: `$${f2(p2)}$ is the total pressure at ${d2} feet, and the pressure at ${d1} feet is never subtracted` },
        { h: RATE * (d2 + d1), isCorrect: false,
          reason: `$${f2(RATE * (d2 + d1))}$ is $${rateT}(${d2} + ${d1})$, which adds the two depths instead of subtracting them` },
        { h: diff + SEA, isCorrect: false,
          reason: `$${f2(diff + SEA)}$ adds the pressure at sea level, $${seaT}$ psi, to the difference, but that pressure is part of both totals and cancels` }
      ];
    }

    // Guard: all four choices must differ by value (true by construction; checked anyway).
    if (new Set(optionsData.map(o => o.h)).size !== 4) throw new Error('duplicate choices');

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

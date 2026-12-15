import { shuffle } from '../../utils/math';
import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1435
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [object R: 4x inches in y seconds, object S: 24x inches, speed R = 0.5 × speed S]
 * - Difficulty factors: [Abstract variables, ratio reasoning, relative speed]
 * - Distractor patterns: [4x correct: R twice as fast, 2x correct: time for R not S, wrong distance]
 * - Constraints: [Must track which object is faster, algebraic manipulation with x and y]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None - conceptual]
 *
 * REVIEW FIX: before, coefficients were printed as decimals in plain text
 * ("7.5y"), the wrong distance choice could show "1y", the speed of S was an
 * unreduced fraction ("6x/4y"), the reasons named no values, and a random
 * filler could replace a colliding choice. Now every choice is in math with
 * half values written as fractions, fractions are reduced, each reason states
 * its value and the slip, and the four values are distinct by construction
 * (k/2, 2k, k and 1/2 times timeR with k >= 4), so no filler is needed.
 */

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// Coefficient num/den of y, reduced: "y", "6y" or "\frac{15}{2}y".
const coefY = (num: number, den: number): string => {
  const g = gcd(num, den);
  const n = num / g, d = den / g;
  if (d === 1) return n === 1 ? 'y' : `${n}y`;
  return `\\frac{${n}}{${d}}y`;
};

// Speed num x / (den y), reduced: "\frac{3x}{2y}", "\frac{x}{4y}", "\frac{3x}{y}".
const speedXY = (num: number, den: number): string => {
  const g = gcd(num, den);
  const n = num / g, d = den / g;
  return `\\frac{${n === 1 ? '' : n}x}{${d === 1 ? '' : d}y}`;
};

export const generator_1435 = {
  metadata: {
    id: "1435",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // STEP 1: Generate coefficients (4 and 24 in original, ratio is 6)
    const distR = getRandomInt(2, 6); // coefficient for R distance
    const timeR = getRandomInt(2, 5); // coefficient for R time
    const k = getRandomInt(4, 8); // S travels 4 to 8 times farther
    const distS = distR * k;

    // STEP 2: Time for S to travel distS x at speed 2 distR x / (timeR y)
    //   = distS timeR / (2 distR) y = k timeR / 2 y
    const correct = coefY(k * timeR, 2);
    const speedR = speedXY(distR, timeR);
    const speedS = speedXY(2 * distR, timeR);
    const speedSWrong = speedXY(distR, 2 * timeR); // if R were twice as fast as S

    // STEP 3: Distractors, each a specific slip.
    const twiceAsFast = coefY(2 * k * timeR, 1);  // S taken as half as fast as R
    const timeForR = coefY(k * timeR, 1);          // R's speed used for the trip
    const wrongDistance = coefY(timeR, 2);         // R's distance used for S

    const optionsData = [
      { text: `$${correct}$`, isCorrect: true, reason: '' },
      {
        text: `$${twiceAsFast}$`,
        isCorrect: false,
        reason: `$${twiceAsFast}$ treats object R as twice as fast as object S, which gives S a speed of $${speedSWrong}$ instead of $${speedS}$`
      },
      {
        text: `$${timeForR}$`,
        isCorrect: false,
        reason: `$${timeForR}$ is the time for object R, at its speed of $${speedR}$, to travel $${distS}x$ inches, not the time for object S`
      },
      {
        text: `$${wrongDistance}$`,
        isCorrect: false,
        reason: `$${wrongDistance}$ is the time for object S to travel only $${distR}x$ inches, the distance given for object R, instead of $${distS}x$ inches`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    const speedRRaw = `\\frac{${distR}x}{${timeR}y}`;
    const speedREq = speedRRaw === speedR ? speedR : `${speedRRaw} = ${speedR}`;
    // Reciprocal of the speed of S, timeR y / (2 distR x), reduced.
    const gi = gcd(timeR, 2 * distR);
    const iN = timeR / gi, iD = (2 * distR) / gi;
    const speedSInv = `\\frac{${iN === 1 ? '' : iN}y}{${iD === 1 ? '' : iD}x}`;
    const explanation = `Choice ${correctLetter} is correct. Object R travels $${distR}x$ inches in $${timeR}y$ seconds, so its speed is $${speedREq}$ inches per second. Since the speed of object R is half the speed of object S, the speed of object S is $2 \\times ${speedR} = ${speedS}$ inches per second. Time equals distance divided by speed, so object S takes $${distS}x \\div ${speedS} = ${distS}x \\times ${speedSInv} = ${correct}$ seconds to travel $${distS}x$ inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `Objects R and S each travel at a constant speed. The speed of object R is half the speed of object S. Object R travels a distance of $${distR}x$ inches in $${timeR}y$ seconds. Which expression represents the time, in seconds, it takes object S to travel a distance of $${distS}x$ inches?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

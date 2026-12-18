import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 601
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [h(x) = -16x² + 20x + 5, h(1.4) = 1.64 interpretation]
 * - Difficulty factors: [Function notation in physics context, time vs height]
 * - Distractor patterns: [B/C: swapped time and height, D: confuses height with speed]
 * - Constraints: [h(t) gives height at time t]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - function interpretation]
 */

export const generator_601 = {
  metadata: {
    id: "601",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: every draw was the same question, h(x) = -16x^2 + 20x + 5 with h(1.4) = 1.64, and
    // one wrong choice ("1.4 times as great as its initial height") had the vague reason "misidentifies
    // both values". Now the launch speed, starting height and time are drawn each time, h(t) is
    // computed exactly, and that choice is replaced by reading h(t) as the maximum height.
    let v = 0, h0 = 0, k = 0, hundredths = 0;
    do {
      v = getRandomInt(16, 40);          // feet per second
      h0 = getRandomInt(3, 10);          // starting height in feet
      k = getRandomInt(3, 30);           // time t = k/10 seconds
      hundredths = -16 * k * k + 10 * v * k + 100 * h0; // 100 * h(t), exact
    } while (
      hundredths < 100 ||                // object still at least 1 foot up
      Math.abs(k / 10 - v / 32) < 0.15 || // t is clearly not the time of the peak
      hundredths === 10 * k              // h(t) differs from t
    );
    const fmt = (n: number) => String(Number(n.toFixed(2)));
    const t = fmt(k / 10);
    const ht = fmt(hundredths / 100);
    const peakT = fmt(v / 32);
    const peakExact = Number.isInteger((v * 100) / 32); // v/32 has at most 2 decimal places

    const questionText = `The height, in feet, of an object $x$ seconds after it is thrown straight up in the air can be modeled by the function $h(x) = -16x^{2} + ${v}x + ${h0}$. Based on the model, which of the following statements best interprets the equation $h(${t}) = ${ht}$?`;

    const optionsData = [
      { text: `The height of the object ${t} seconds after being thrown straight up in the air is ${ht} feet.`, isCorrect: true, reason: '' },
      { text: `The height of the object ${ht} seconds after being thrown straight up in the air is ${t} feet.`, isCorrect: false, reason: `${ht} is the output of $h$, a height in feet, and ${t} is the input, a time in seconds, but this choice switches them` },
      { text: `The maximum height the object reaches after being thrown straight up in the air is ${ht} feet.`, isCorrect: false, reason: `${ht} feet is the height at one time, ${t} seconds, not the greatest height, which the model reaches at $x = \\frac{${v}}{2(16)}$, ${peakExact ? '' : 'about '}${peakT} seconds` },
      { text: `The speed of the object ${t} seconds after being thrown straight up in the air is ${ht} feet per second.`, isCorrect: false, reason: `${ht} is a value of $h$, which gives height in feet, not speed in feet per second` }
    ];
    
    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    // STEP 5: Build explanation with dynamic letters
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. In the model, the input $x$ is the time in seconds after the object is thrown, and the output $h(x)$ is the object's height in feet. In the equation $h(${t}) = ${ht}$, the input is ${t} and the output is ${ht}. Check: $-16(${t})^{2} + ${v}(${t}) + ${h0} = ${ht}$. So ${t} seconds after the object is thrown, its height is ${ht} feet. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    // STEP 6: Return question data
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

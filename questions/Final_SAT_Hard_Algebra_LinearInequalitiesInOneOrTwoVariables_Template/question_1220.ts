import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1220
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [walk time: 20 (double-digit), bus ride: 5 (single-digit), wait time: 0-30 (0 to double-digit)]
 * - Difficulty factors: [Word problem interpretation, inequality setup, "faster" comparison logic]
 * - Distractor patterns: [A/B use subtraction instead of addition for bus time, C reverses the inequality direction]
 * - Constraints: [Wait time must be 0-30, bus total time = wait + ride]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1220 = {
  metadata: {
    id: "1220",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: walk=20min, bus ride=5min, wait=0-30min
    // Generate similar magnitudes: walk time 15-25 min, bus ride 3-8 min, wait range 0-30 or similar
    const walkTime = getRandomInt(15, 25);
    const busRideTime = getRandomInt(3, 8);
    const maxWaitTime = getRandomInt(25, 35); // Bus runs once every maxWaitTime minutes
    
    // STEP 2: Calculate the threshold where walking is faster
    // Walking is faster when: walkTime < waitTime + busRideTime
    // Therefore: waitTime > walkTime - busRideTime
    const thresholdWait = walkTime - busRideTime;
    
    // STEP 3: Create options with tracking
    // Correct: w + busRideTime > walkTime  →  w > walkTime - busRideTime
    // Distractor A: w - busRideTime < walkTime (subtracts ride time, wrong operation)
    // Distractor B: w - busRideTime > walkTime (subtracts ride time, wrong operation)
    // Distractor C: w + busRideTime < walkTime (reversed inequality - means bus is faster)
    // The four option strings differ by operator (+/-) and direction (</>) for
    // every draw, so no two can ever collide.

    // Before: "a 18-minute walk" (wrong article and hyphenated), and two of the reasons
    // said the same thing without naming the choice or what it describes.
    const correctText = `$w + ${busRideTime} > ${walkTime}$`;

    const optionsData = [
      { text: `$w - ${busRideTime} < ${walkTime}$`, isCorrect: false, reason: `$w - ${busRideTime}$ subtracts the ${busRideTime} minutes of riding from the waiting time instead of adding them, and the sign $<$ requires the bus to take less time than the walk` },
      { text: `$w - ${busRideTime} > ${walkTime}$`, isCorrect: false, reason: `$w - ${busRideTime}$ subtracts the ${busRideTime} minutes of riding from the waiting time instead of adding them to get the total time by bus` },
      { text: `$w + ${busRideTime} < ${walkTime}$`, isCorrect: false, reason: `$w + ${busRideTime} < ${walkTime}$ gives the values of $w$ for which it would be faster to take the bus` },
      { text: correctText, isCorrect: true, reason: '' }
    ];

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

    // STEP 5: Return question data
    return {
      questionText: `A student can get from home to school by walking for $${walkTime}$ minutes or by riding a bus for $${busRideTime}$ minutes. The bus runs once every $${maxWaitTime}$ minutes, and the number of minutes, $w$, that the student waits for the bus varies between $0$ and $${maxWaitTime}$. Which of the following inequalities gives the values of $w$ for which it would be faster for the student to walk to school?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. Walking to school takes $${walkTime}$ minutes. Taking the bus means waiting $w$ minutes and then riding for $${busRideTime}$ minutes, for a total of $w + ${busRideTime}$ minutes. It would be faster to walk when the total time by bus is greater than the time it takes to walk, so $w + ${busRideTime} > ${walkTime}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

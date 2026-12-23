import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 991
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [distance: 11 miles, time: 26 minutes]
 * - Difficulty factors: [Speed calculation, minutes to hours conversion]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Round to nearest tenth]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_991 = {
  metadata: {
    id: "991",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Draw a distance and time.
    // Before: 5 to 20 miles in 15 to 45 minutes allowed speeds up to 80 mph (the live
    // draw was 11 miles in 15 minutes = 44 mph), far faster than any horse can run.
    // It also allowed exact speeds like 44, shown as "\approx 44.00" with answer 44.0.
    // Now the speed stays between 15 and 26 mph (the original SAT item is 11 miles in
    // 26 minutes, about 25.4 mph), always needs rounding, and the hundredths shown in
    // the explanation never end in 5 (25.35 would suggest 25.4 when the answer is 25.3).
    let distance = 0;
    let minutes = 0;
    let hundredths = 0; // speed in hundredths of a mile per hour, rounded
    let tries = 0;
    do {
      distance = getRandomInt(4, 14); // miles
      minutes = getRandomInt(12, 45); // minutes
      hundredths = Math.round((6000 * distance) / minutes);
      const mphRaw = (60 * distance) / minutes;
      const okSpeed = mphRaw >= 15 && mphRaw <= 26;
      const needsRounding = (600 * distance) % minutes !== 0;
      if (okSpeed && needsRounding && hundredths % 10 !== 5) break;
    } while (tries++ < 500);

    // STEP 2: Speed in miles per hour, rounded to the nearest tenth with integers.
    const tenths = Math.round((600 * distance) / minutes);
    const answer = (tenths / 10).toFixed(1);
    const approx = (hundredths / 100).toFixed(2);

    return {
      questionText: `A messenger rode a horse from one town to another. Riding straight to the destination without stopping, the messenger traveled $${distance}$ miles in $${minutes}$ minutes. What was the average speed of the horse, to the nearest tenth of a mile per hour?`,
      figureCode: null,
      options: [],
      correctAnswer: answer,
      explanation: `The correct answer is ${answer}. The average speed is the total distance divided by the total time. The messenger traveled $${distance}$ miles in $${minutes}$ minutes, so the average speed is $\\frac{${distance}}{${minutes}}$ miles per minute. There are $60$ minutes in an hour, so multiplying by $60$ converts this rate to miles per hour: $\\frac{${distance}}{${minutes}} \\times 60 = \\frac{${distance * 60}}{${minutes}} \\approx ${approx}$ miles per hour. Rounded to the nearest tenth, the average speed of the horse was ${answer} miles per hour.`
    };
  }
};

import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 721
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [equation context: speed y, time x after brakes]
 * - Difficulty factors: [Interpreting x-intercept in context]
 * - Distractor patterns: [A = y-intercept interpretation, B = slope interpretation, D = distance confusion]
 * - Constraints: [None - conceptual interpretation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_721 = {
  metadata: {
    id: "721",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the stop time was speed / rate shown with toFixed(1) as if exact ("x = 6.1" for
  // 67/11), starting speeds of 40 to 70 feet per second (27 to 48 mph) are not realistic for a
  // bicycle, it always asked about the x-intercept, reasons named no values, and the explanation
  // wrote "xy-plane" without math. Now the stop time is a whole number by construction, speeds
  // are 12 to 30 feet per second, it asks about the x-intercept, the y-intercept or the rate in
  // one of two stories, and each reason names the value the wrong choice describes.
  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 500; attempt++) {
      // STEP 1: speed y = v0 - k x reaches 0 at x = t, a whole number of seconds.
      const k = getRandomInt(2, 5);
      const t = getRandomInt(3, 8);
      const v0 = k * t;
      if (v0 < 12 || v0 > 30 || k === t) continue;

      const story = getRandomElement([
        { who: 'cyclist', ride: 'bicycle', whose: "a cyclist's bicycle", end: ' at the end of a ride' },
        { who: 'rider', ride: 'electric scooter', whose: 'an electric scooter', end: '' }
      ]);
      const asked = getRandomElement(['xint', 'yint', 'slope'] as const);
      const eq = `$y = ${v0} - ${k}x$`;

      const targetNoun = { xint: 'the $x$-intercept', yint: 'the $y$-intercept', slope: 'the slope' }[asked];
      const distanceReason = {
        xint: `it describes a distance in feet, but the $x$-coordinate of the $x$-intercept, $${t}$, is a time in seconds`,
        yint: `it describes a distance in feet, but the $y$-coordinate of the $y$-intercept, $${v0}$, is a speed in feet per second`,
        slope: `it describes a distance in feet, but $${k}$ is a change in speed, in feet per second each second`
      }[asked];

      // STEP 2: The same four interpretations every draw; which one is correct depends on what is asked.
      const optionsData = [
        { key: 'yint', text: `The speed of the ${story.ride}, in feet per second, when the ${story.who} began applying the brakes`,
          reason: `$${v0}$ feet per second is the speed of the ${story.ride} when $x = 0$, so this choice describes the $y$-intercept, not ${targetNoun}` },
        { key: 'slope', text: `The number of feet per second the speed of the ${story.ride} decreased each second after the ${story.who} applied the brakes`,
          reason: `the speed decreasing by $${k}$ feet per second each second is described by the slope, $-${k}$, not ${targetNoun}` },
        { key: 'xint', text: `The number of seconds it took from the time the ${story.who} began applying the brakes until the ${story.ride} came to a complete stop`,
          reason: `the ${story.ride} stops after $${t}$ seconds, so this choice describes the $x$-intercept, $(${t}, 0)$, not ${targetNoun}` },
        { key: 'distance', text: `The number of feet the ${story.ride} traveled from the time the ${story.who} began applying the brakes until the ${story.ride} came to a complete stop`,
          reason: distanceReason }
      ].map(o => ({ ...o, isCorrect: o.key === asked }));

      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      const intro = `The equation ${eq} represents the speed $y$, in feet per second, of ${story.whose} $x$ seconds after the ${story.who} applied the brakes${story.end}.`;
      const question = {
        xint: `If the equation is graphed in the $xy$-plane, which of the following is the best interpretation of the $x$-coordinate of the line's $x$-intercept in the context of the problem?`,
        yint: `If the equation is graphed in the $xy$-plane, which of the following is the best interpretation of the $y$-coordinate of the line's $y$-intercept in the context of the problem?`,
        slope: `Which of the following is the best interpretation of the number $${k}$ in the context of the problem?`
      }[asked];

      const solution = {
        xint: `The $x$-intercept of the graph is the point where $y = 0$, that is, where the speed is $0$ feet per second and the ${story.ride} has come to a complete stop. Substituting $0$ for $y$ gives $0 = ${v0} - ${k}x$, so $${k}x = ${v0}$ and $x = ${t}$. So the $x$-coordinate of the $x$-intercept, $${t}$, is the number of seconds it took from the time the ${story.who} began applying the brakes until the ${story.ride} came to a complete stop.`,
        yint: `The $y$-intercept of the graph is the point where $x = 0$, that is, the moment the ${story.who} began applying the brakes. Substituting $0$ for $x$ gives $y = ${v0} - ${k}(0) = ${v0}$. So the $y$-coordinate of the $y$-intercept, $${v0}$, is the speed of the ${story.ride}, in feet per second, when the ${story.who} began applying the brakes.`,
        slope: `In ${eq}, the coefficient of $x$ is $-${k}$, which is the slope of the line. Each time $x$ increases by $1$, $y$ changes by $-${k}$, so the speed of the ${story.ride} goes down by $${k}$ feet per second each second. So $${k}$ is the number of feet per second the speed of the ${story.ride} decreased each second after the ${story.who} applied the brakes.`
      }[asked];

      return {
        questionText: `${intro} ${question}`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
    throw new Error('generator_721: no valid draw');
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 810
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [speed: 55, 25 (double-digit), distance: 160 (triple-digit), time: 4 (single)]
 * - Difficulty factors: [Word problem, system setup with rate equation]
 * - Distractor patterns: [Various equation combinations]
 * - Constraints: [Rate * time = distance formula]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_810 = {
  metadata: {
    id: "810",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1281): the explanation used markdown (bold headings, bullets, literal line breaks)
    // and did not start with "Choice X is correct", no wrong choice had a reason in the
    // required form, one wrong choice combined two slips (swapped speeds and swapped totals),
    // each choice put its two equations on one line (a newline does not break a choice), and
    // every draw was the same bus with x as the highway time. Now each system is one aligned
    // block, the traveler varies (bus, delivery truck, cyclist) with realistic speeds, x can be
    // the time on either part, and each wrong choice is one real slip (speeds swapped, totals
    // swapped, or time divided by speed for distance) whose reason names its equation.
    const settings = [
      { who: 'A bus', it: 'the bus', fastPart: 'on the highway', slowPart: 'on local roads', fastMin: 50, fastMax: 70, slowMin: 20, slowMax: 40 },
      { who: 'A delivery truck', it: 'the truck', fastPart: 'on the highway', slowPart: 'on city streets', fastMin: 50, fastMax: 65, slowMin: 15, slowMax: 35 },
      { who: 'A cyclist', it: 'the cyclist', fastPart: 'on a paved road', slowPart: 'on a gravel trail', fastMin: 13, fastMax: 20, slowMin: 6, slowMax: 11 }
    ];
    const s = settings[getRandomInt(0, settings.length - 1)];
    const sys2 = (a: string, b: string) => `$\\begin{aligned} & ${a} \\\\ & ${b} \\end{aligned}$`;

    // STEP 1: Values. fast > slow always, so swapping the speeds always changes the system.
    const fastSpeed = getRandomInt(s.fastMin, s.fastMax);
    const slowSpeed = getRandomInt(s.slowMin, s.slowMax);
    const totalTime = getRandomInt(3, 6);
    const fastTime = getRandomInt(1, totalTime - 1);
    const slowTime = totalTime - fastTime;
    const totalDistance = fastSpeed * fastTime + slowSpeed * slowTime;

    // x is the time on the first named part, y the time on the second; the order varies.
    const xIsFast = getRandomInt(0, 1) === 1;
    const xPart = xIsFast ? s.fastPart : s.slowPart;
    const yPart = xIsFast ? s.slowPart : s.fastPart;
    const xSpeed = xIsFast ? fastSpeed : slowSpeed;
    const ySpeed = xIsFast ? slowSpeed : fastSpeed;

    // STEP 2: Build question text.
    const questionText = `${s.who} traveled ${s.fastPart} and ${s.slowPart} to complete a trip of $${totalDistance}$ miles. The trip took $${totalTime}$ hours. ${s.it.charAt(0).toUpperCase() + s.it.slice(1)} traveled at an average speed of $${fastSpeed}$ miles per hour ${s.fastPart} and an average speed of $${slowSpeed}$ miles per hour ${s.slowPart}. If $x$ is the time, in hours, ${s.it} traveled ${xPart} and $y$ is the time, in hours, ${s.it} traveled ${yPart}, which system of equations represents this situation?`;

    // STEP 3: Options, one slip each.
    const correctDist = `${xSpeed}x + ${ySpeed}y = ${totalDistance}`;
    const swappedDist = `${ySpeed}x + ${xSpeed}y = ${totalDistance}`;
    const timeEq = `x + y = ${totalTime}`;
    const optionsData = [
      { text: sys2(correctDist, timeEq), isCorrect: true, reason: '' },
      { text: sys2(swappedDist, timeEq), isCorrect: false,
        reason: `$${swappedDist}$ pairs each time with the wrong speed: $x$ hours ${xPart} should be multiplied by $${xSpeed}$, not $${ySpeed}$, and $y$ hours ${yPart} should be multiplied by $${ySpeed}$, not $${xSpeed}$` },
      { text: sys2(`${xSpeed}x + ${ySpeed}y = ${totalTime}`, `x + y = ${totalDistance}`), isCorrect: false,
        reason: `this system swaps the totals: $${xSpeed}x + ${ySpeed}y$ is a distance in miles, so it should equal $${totalDistance}$, not $${totalTime}$, and $x + y$ is a time in hours, so it should equal $${totalTime}$, not $${totalDistance}$` },
      { text: sys2(`\\frac{x}{${xSpeed}} + \\frac{y}{${ySpeed}} = ${totalDistance}`, timeEq), isCorrect: false,
        reason: `$\\frac{x}{${xSpeed}} + \\frac{y}{${ySpeed}} = ${totalDistance}$ divides each time by its speed, but distance equals speed multiplied by time, so the distance ${xPart} is $${xSpeed}x$, not $\\frac{x}{${xSpeed}}$` }
    ];

    // STEP 4: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Explanation in the required format, with plain sentences.
    const explanation =
      `Choice ${correctOption.letter} is correct. The trip took $${totalTime}$ hours in all, and $x$ and $y$ are the times, in hours, ${s.it} traveled ${xPart} and ${yPart}, so $${timeEq}$. ` +
      `Distance equals speed multiplied by time. Traveling at $${xSpeed}$ miles per hour for $x$ hours ${xPart} covers $${xSpeed}x$ miles, and traveling at $${ySpeed}$ miles per hour for $y$ hours ${yPart} covers $${ySpeed}y$ miles. ` +
      `The whole trip was $${totalDistance}$ miles, so $${correctDist}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 6: Return question data.
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

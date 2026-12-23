import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 931
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [initial: 1,250 (mid-large), first filter: 72%, second filter: 36%]
 * - Difficulty factors: [Sequential percentage application, multi-step calculation]
 * - Distractor patterns: [N/A - fill in blank, but common: stop at first step, add instead of multiply]
 * - Constraints: [Must apply percentages sequentially, not add them]
 * - Question type: [Text→Fill-in-the-blank]
 * - Figure generation: [No figure]
 */

export const generator_931 = {
  metadata: {
    id: "931",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },

  // Review fix: before, the counts were rounded with Math.round, so some draws
  // were wrong (1,300 people, 75% then 45%, gave 438.75 people, shown as 439);
  // the percents and the products such as "1,300(75/100)" were plain text, and
  // a sentence began with a numeral. Now the first count and both percents
  // are drawn so that every count is a whole number, all math is typeset,
  // and the setting varies.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');
    const settings = [
      { org: 'An insurance company', event: 'information session', events: 'information sessions' },
      { org: 'A public library', event: 'writing workshop', events: 'writing workshops' },
      { org: 'A community center', event: 'cooking class', events: 'cooking classes' }
    ];
    const s = getRandomElement(settings);

    let n0 = 0, p1 = 0, p2 = 0, n1 = 0, n2 = 0;
    for (let attempt = 0; attempt < 2000; attempt++) {
      n0 = getRandomInt(16, 32) * 50; // 800 to 1,600
      p1 = getRandomInt(55, 90);
      p2 = getRandomInt(25, 60);
      if ((n0 * p1) % 100 !== 0) continue;
      n1 = (n0 * p1) / 100;
      if ((n1 * p2) % 100 !== 0) continue;
      n2 = (n1 * p2) / 100;
      break;
    }
    const correctAnswer = n2.toString();

    return {
      questionText: `${s.org} offers a series of three ${s.events}. A total of ${fmt(n0)} people attended the first ${s.event}. Of the people who attended the first ${s.event}, $${p1}\\%$ attended the second ${s.event}, and of the people who attended both the first and second ${s.events}, $${p2}\\%$ attended the third ${s.event}. How many people attended all three ${s.events}?`,
      figureCode: null,
      options: [],
      correctAnswer,
      explanation: `The correct answer is ${fmt(n2)}. Of the ${fmt(n0)} people who attended the first ${s.event}, $${p1}\\%$ attended the second, so the number who attended both the first and second ${s.events} is $${tex(n0)} \\times ${p1 / 100} = ${tex(n1)}$. Of these ${fmt(n1)} people, $${p2}\\%$ attended the third ${s.event}, so the number who attended all three ${s.events} is $${tex(n1)} \\times ${p2 / 100} = ${tex(n2)}$. Therefore, ${fmt(n2)} people attended all three ${s.events}.`
    };
  }
};

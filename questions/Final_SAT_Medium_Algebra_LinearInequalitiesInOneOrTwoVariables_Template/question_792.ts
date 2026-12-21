import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 792
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [package weights: 100, 120 (specific), total weight: 1100, min packages: 10]
 * - Difficulty factors: [System of inequalities, optimization problem, constraint satisfaction]
 * - Distractor patterns: [A=2 (too low, not maximum), B=4 (close but not max), D=6 (violates weight constraint)]
 * - Constraints: [Must satisfy both x+y≥10 and 100x+120y≤1100, maximize y]
 * - Question type: [Word Problem→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_792 = {
  metadata: {
    id: "792",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1263): the wrong choices were the answer minus 3, minus 1 and plus 1 with reasons
    // that named no values ("it is possible but well below the maximum"), the choices were not
    // typeset, the answer was clamped so it was 8 in most draws, weights of 1,000 or more had
    // no commas, the stem used hyphenated compounds ("109-pound packages"), the explanation
    // jumped to "simplifies to y \le 8" without the steps or a reason for using exactly the
    // minimum number of packages, and every draw was the same helicopter. Now the answer
    // varies freely, the setting varies (helicopter, small plane, supply boat), the bound is a
    // fraction that is never whole and the whole numbers around it are checked, numbers are
    // typeset with {,} commas, and each wrong choice is one real slip (rounding up, giving the
    // number of lighter packages, or ignoring the minimum number of packages) whose reason
    // names its values.
    const settings = [
      { vehicle: 'cargo helicopter', short: 'helicopter', trip: 'delivery trip' },
      { vehicle: 'small cargo plane', short: 'plane', trip: 'flight' },
      { vehicle: 'supply boat', short: 'boat', trip: 'trip' }
    ];

    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');

    for (let attempt = 0; attempt < 500; attempt++) {
      const s = settings[getRandomInt(0, settings.length - 1)];

      // STEP 1: Values. light < heavy; diff = heavy - light. The answer y leaves at least two
      // lighter packages, and the leftover r is between 1 and diff - 1, so the bound
      // (W - light*m)/diff = y + r/diff is never a whole number.
      const light = getRandomInt(60, 120);
      const diff = getRandomInt(10, 40);
      const heavy = light + diff;
      const minPackages = getRandomInt(8, 15);
      const answer = getRandomInt(2, minPackages - 2);
      const r = getRandomInt(1, diff - 1);
      const maxWeight = light * minPackages + answer * diff + r;
      const room = maxWeight - light * minPackages; // = answer * diff + r

      // STEP 2: Slips.
      const roundedUp = answer + 1;                        // rounds the bound up
      const lightCount = minPackages - answer;             // gives x instead of y
      const allHeavy = Math.floor(maxWeight / heavy);      // ignores "at least m packages"
      if (new Set([answer, roundedUp, lightCount, allHeavy]).size < 4) continue;

      const overWeight = light * (minPackages - roundedUp) + heavy * roundedUp;

      const optionsData = [
        { text: `$${answer}$`, isCorrect: true, reason: '' },
        { text: `$${roundedUp}$`, isCorrect: false,
          reason: `$${roundedUp}$ comes from rounding $\\frac{${room}}{${diff}}$ up instead of down, and $${roundedUp}$ packages that weigh $${heavy}$ pounds each with $${minPackages - roundedUp}$ packages that weigh $${light}$ pounds each would weigh $${fm(overWeight)}$ pounds, which is more than $${fm(maxWeight)}$` },
        { text: `$${lightCount}$`, isCorrect: false,
          reason: `$${lightCount}$ is $${minPackages} - ${answer}$, the number of packages that weigh $${light}$ pounds each that go with the $${answer}$ packages that weigh $${heavy}$ pounds each, not the number of packages that weigh $${heavy}$ pounds each` },
        { text: `$${allHeavy}$`, isCorrect: false,
          reason: `$${allHeavy}$ is the greatest number of packages that weigh $${heavy}$ pounds each whose total weight is at most $${fm(maxWeight)}$ pounds, but a ${s.trip} with only $${allHeavy}$ packages breaks the rule of at least $${minPackages}$ packages` }
      ];

      // STEP 3: Shuffle and assign letters.
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 4: Explanation with every step shown.
      const explanation =
        `Choice ${correctOption.letter} is correct. Let $x$ be the number of packages that weigh $${light}$ pounds each and $y$ be the number of packages that weigh $${heavy}$ pounds each. ` +
        `The ${s.short} must carry at least $${minPackages}$ packages, so $x + y \\ge ${minPackages}$, and the total weight can be at most $${fm(maxWeight)}$ pounds, so $${light}x + ${heavy}y \\le ${fm(maxWeight)}$. ` +
        `Each extra package only adds weight, so $y$ is greatest when the ${s.short} carries exactly $${minPackages}$ packages, which means $x = ${minPackages} - y$. ` +
        `Substituting gives $${light}(${minPackages} - y) + ${heavy}y \\le ${fm(maxWeight)}$, or $${fm(light * minPackages)} + ${diff}y \\le ${fm(maxWeight)}$. ` +
        `Subtracting $${fm(light * minPackages)}$ from both sides gives $${diff}y \\le ${room}$, so $y \\le \\frac{${room}}{${diff}}$. ` +
        `Since $${diff}(${answer}) = ${answer * diff}$, which is not more than $${room}$, and $${diff}(${roundedUp}) = ${roundedUp * diff}$, which is more than $${room}$, the maximum number of packages that weigh $${heavy}$ pounds each is $${answer}$. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText: `A ${s.vehicle} carries only two kinds of packages: packages that weigh ${light} pounds each and packages that weigh ${heavy} pounds each. On each ${s.trip}, the ${s.short} must carry at least ${minPackages} packages, and the total weight of the packages can be at most ${fmt(maxWeight)} pounds. What is the maximum number of packages that weigh ${heavy} pounds each that the ${s.short} can carry on one ${s.trip}?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
    throw new Error('generator_792: no valid draw');
  }
};

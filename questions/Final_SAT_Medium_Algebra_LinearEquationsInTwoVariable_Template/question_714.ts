import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 714
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficients: 4, 6, total: 36]
 * - Difficulty factors: [Interpreting term in context]
 * - Distractor patterns: [Confusing variable with term value]
 * - Constraints: [Clear interpretation of largeCap*y]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_714 = {
  metadata: {
    id: "714",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Medium"
  },

  // Fixed: no wrong choice had a reason, it always asked about the large containers' term,
  // and the total was random, so often no whole numbers of containers could use all of it
  // (e.g. 4x + 6y = 37). Now the total is built from real container counts, either term
  // can be asked about, there are two stories, and each wrong choice has a reason naming
  // its value and slip.
  generate: (): QuestionData => {
    const stories = [
      { intro: (t: string) => `A baker made ${t} cups of jam and used all of it to fill $x$ small containers and $y$ large containers.`,
        unit: 'cups', thing: 'jam', small: 'small containers', large: 'large containers',
        smallOne: 'small container', largeOne: 'large container', smallMin: 2, smallMax: 4, largeMax: 8 },
      { intro: (t: string) => `A farmer picked ${t} pounds of apples and packed all of them into $x$ small crates and $y$ large crates.`,
        unit: 'pounds', thing: 'apples', small: 'small crates', large: 'large crates',
        smallOne: 'small crate', largeOne: 'large crate', smallMin: 10, smallMax: 20, largeMax: 40 }
    ];
    const s = getRandomElement(stories);

    // STEP 1: Capacities with the large one strictly bigger, and a total built from
    // actual counts so the situation has a whole number solution.
    const smallCap = getRandomInt(s.smallMin, s.smallMax);
    const largeCap = getRandomInt(Math.max(smallCap + 2, Math.ceil(smallCap * 1.25)), s.largeMax);
    const x0 = getRandomInt(3, 12);
    const y0 = getRandomInt(3, 12);
    const total = smallCap * x0 + largeCap * y0;
    const totalText = total.toLocaleString('en-US');

    // STEP 2: Ask about either term.
    const askLarge = getRandomElement([true, false]);
    const cap = askLarge ? largeCap : smallCap;
    const v = askLarge ? 'y' : 'x';
    const otherCap = askLarge ? smallCap : largeCap;
    const otherV = askLarge ? 'x' : 'y';
    const these = askLarge ? s.large : s.small;
    const others = askLarge ? s.small : s.large;
    const one = askLarge ? s.largeOne : s.smallOne;

    const optionsData = [
      { text: `The total number of ${s.unit} of ${s.thing} in the ${these}`, isCorrect: true, reason: '' },
      { text: `The number of ${these}`, isCorrect: false,
        reason: `the number of ${these} is $${v}$ alone, while $${cap}${v}$ multiplies that number by $${cap}$, the number of ${s.unit} each ${one} holds` },
      { text: `The number of ${others}`, isCorrect: false,
        reason: `the number of ${others} is $${otherV}$, which does not appear in $${cap}${v}$` },
      { text: `The total number of ${s.unit} of ${s.thing} in the ${others}`, isCorrect: false,
        reason: `the total number of ${s.unit} of ${s.thing} in the ${others} is $${otherCap}${otherV}$, the other term on the left side` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const eq = `$${smallCap}x + ${largeCap}y = ${String(total).replace(/\B(?=(\d{3})+(?!\d))/g, '{,}')}$`;

    return {
      questionText: `${s.intro(totalText)} The equation ${eq} represents this situation. Which is the best interpretation of $${cap}${v}$ in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. In the equation ${eq}, $${v}$ is the number of ${these}, and the right side is the total number of ${s.unit} of ${s.thing}. The two terms on the left side add up to that total, so each term is an amount measured in ${s.unit}. Since each ${one} holds $${cap}$ ${s.unit}, the product $${cap}${v}$ is the total number of ${s.unit} of ${s.thing} in the ${these}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

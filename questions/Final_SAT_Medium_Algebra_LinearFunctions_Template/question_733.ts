import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 733
 *
 * Interpret the y-intercept or the slope of a decreasing linear model
 * f(x) = -r x + I, where I is the starting amount of a supply and r is the
 * amount used for each item made.
 *
 * The four choices are the 2 x 2 grid {value r or I} x {meaning "used for each
 * item" or "had at the start"}; exactly one pairing is right for the feature
 * asked about. r <= 6 < 20 <= I, so the two values never match.
 */
export const generator_733 = {
  metadata: {
    id: "733",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },

  // Fixed: one wrong choice was the starting amount plus 10 (no real slip), the reasons named
  // no values, the explanation used "i.e." and plain "y-intercept"/"xy-plane" outside math, and
  // every draw asked about the y-intercept of the same popsicle model. Now the context varies,
  // it asks about the y-intercept or the slope, each wrong choice pairs a value from the model
  // with the wrong meaning (a real slip) and its reason names that value, and the explanation is
  // full sentences in the site format.
  generate: (): QuestionData => {
    const contexts = [
      { who: 'A student', the: 'the student', supply: 'juice', unit: 'fluid ounces',
        madeVerb: 'making', itemOne: 'popsicle', itemMany: 'popsicles', began: 'began to make the popsicles',
        intro: 'A student used juice to make popsicles.', qty: 'volume, in fluid ounces,',
        rate: [3, 6], start: [20, 50] },
      { who: 'A baker', the: 'the baker', supply: 'flour', unit: 'cups',
        madeVerb: 'baking', itemOne: 'loaf of bread', itemMany: 'loaves of bread', began: 'began to bake the bread',
        intro: 'A baker used flour to bake loaves of bread.', qty: 'amount, in cups,',
        rate: [2, 4], start: [20, 40] },
      { who: 'A gardener', the: 'the gardener', supply: 'potting soil', unit: 'quarts',
        madeVerb: 'filling', itemOne: 'pot', itemMany: 'pots', began: 'began to fill the pots',
        intro: 'A gardener used potting soil to fill flower pots.', qty: 'volume, in quarts,',
        rate: [2, 5], start: [30, 60] }
    ];
    const c = getRandomElement(contexts);
    const r = getRandomInt(c.rate[0], c.rate[1]);       // amount used per item
    const I = getRandomInt(c.start[0], c.start[1]);     // amount at the start
    const askSlope = getRandomElement([true, false]);

    const Cap = c.the.charAt(0).toUpperCase() + c.the.slice(1);
    const perItem = (v: number) => `${Cap} used approximately ${v} ${c.unit} of ${c.supply} for each ${c.itemOne}.`;
    const atStart = (v: number) => `${Cap} had approximately ${v} ${c.unit} of ${c.supply} when they ${c.began}.`;

    const slopeMeaning = `the change in the amount of ${c.supply} remaining for each additional ${c.itemOne}`;
    const optionsData = [
      { text: atStart(I), isCorrect: !askSlope,
        reason: `$${I}$ is the constant term of $f(x)$, so it describes the $y$-intercept, which is the amount of ${c.supply} at the start, not the slope` },
      { text: perItem(r), isCorrect: askSlope,
        reason: `$${r}$ comes from the slope, $-${r}$, which describes the amount of ${c.supply} used for each ${c.itemOne}, not the $y$-intercept` },
      { text: perItem(I), isCorrect: false,
        reason: `$${I}$ is the amount of ${c.supply} ${c.the} had at the start, when $x = 0$, not the amount used for each ${c.itemOne}` },
      { text: atStart(r), isCorrect: false,
        reason: `$${r}$ comes from the slope, $-${r}$, which is the amount used for each ${c.itemOne}, not the amount ${c.the} had at the start` }
    ].map(o => ({ ...o, reason: o.isCorrect ? '' : o.reason }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const feature = askSlope ? 'slope' : '$y$-intercept';
    const solution = askSlope
      ? `The function $f(x) = -${r}x + ${I}$ is linear with slope $-${r}$. The slope is ${slopeMeaning}, so the amount remaining drops by $${r}$ ${c.unit} for each ${c.itemOne}. Therefore, ${c.the} used approximately $${r}$ ${c.unit} of ${c.supply} for each ${c.itemOne}.`
      : `The $y$-intercept of the graph of $y = f(x)$ is the point where $x = 0$. Since $f(0) = -${r}(0) + ${I} = ${I}$, the $y$-intercept is $(0, ${I})$. This means that after ${c.madeVerb} $0$ ${c.itemMany}, ${c.the} had approximately $${I}$ ${c.unit} of ${c.supply}, which is the amount ${c.the} had when they ${c.began}.`;

    return {
      questionText: `${c.intro} The function $f(x) = -${r}x + ${I}$ approximates the ${c.qty} of ${c.supply} ${c.the} had remaining after ${c.madeVerb} $x$ ${c.itemMany}. Which statement is the best interpretation of the ${feature} of the graph of $y = f(x)$ in the $xy$-plane in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

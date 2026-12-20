import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 746
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [8 items: $220, 10 items: $320, slope=50, intercept=-180]
 * - Difficulty factors: [Finding linear profit function from two points]
 * - Distractor patterns: [A = wrong slope/intercept, B = wrong calculation, C = wrong formula]
 * - Constraints: [None - straightforward modeling]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_746 = {
  metadata: {
    id: "746",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: one wrong choice was the slope plus 100 and the intercept plus 100 (not a real
  // slip), another used Math.floor of p1/x1 (a rounded value), reasons named no values,
  // profits of 1,000 or more had no commas, and every draw asked for the equation of the
  // same items. Now each wrong choice is a real slip (sign of b dropped, change in profit
  // used as the slope, m times x1 added instead of subtracted) whose reason names its value,
  // the items vary, values of 1,000+ show commas, and it asks for the equation of f or for
  // the profit at a third number of items. Choices are redrawn until distinct by value.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');
    const signed = (n: number) => (n < 0 ? `- ${fm(-n)}` : `+ ${fm(n)}`);
    const item = getRandomElement(['candles', 'mugs', 'bracelets', 'notebooks', 'plants', 'posters']);
    const askProfit = getRandomElement([true, false]);

    // STEP 1: Generate random values
    let x1 = 0, x2 = 0, x3 = 0, m = 0, F = 0, p1 = 0, p2 = 0, dy = 0, bC = 0, bD = 0;
    let vals: number[] = [];
    let pairs: string[] = [];
    do {
      // Items sold at the two data points; a gap of at least 2 keeps the "forgot to divide"
      // slip different from the correct slope.
      x1 = getRandomInt(5, 12);
      x2 = x1 + getRandomInt(2, 5);
      x3 = x2 + getRandomInt(3, 10);
      // Profit per item (the slope) and fixed cost (b = -F), with both profits positive.
      m = getRandomInt(40, 70);
      F = getRandomInt(100, Math.min(250, m * x1 - 10));
      p1 = m * x1 - F;
      p2 = m * x2 - F;
      dy = p2 - p1;
      bC = p1 - dy * x1;     // slope taken as dy (no division by x2 - x1)
      bD = p1 + m * x1;      // m*x1 added to p1 instead of subtracted
      pairs = [`${m},${-F}`, `${m},${F}`, `${dy},${bC}`, `${m},${bD}`];
      vals = [m * x3 - F, m * x3 + F, dy * x3 + bC, m * x3 + bD];
    } while (bC === 0 || new Set(pairs).size < 4 || new Set(vals).size < 4);

    // STEP 2: Shared solution steps
    const dx = x2 - x1;
    const steps = `The slope of $f$ is the change in profit divided by the change in the number of ${item}: $\\frac{${fm(p2)} - ${fm(p1)}}{${x2} - ${x1}} = \\frac{${fm(dy)}}{${dx}} = ${m}$. Substituting $${x1}$ for $x$ and $${fm(p1)}$ for $f(x)$ in $f(x) = ${m}x + b$ gives $${fm(p1)} = ${m}(${x1}) + b$, or $${fm(p1)} = ${fm(m * x1)} + b$. Subtracting $${fm(m * x1)}$ from both sides gives $b = ${fm(p1)} - ${fm(m * x1)} = -${F}$, so $f(x) = ${m}x - ${F}$.`;

    const base = `A linear function $f$ gives a company's profit, in dollars, for selling $x$ ${item}. The company's profit is \\$${fmt(p1)} when it sells ${x1} ${item}, and its profit is \\$${fmt(p2)} when it sells ${x2} ${item}.`;

    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let questionText: string;
    let finish = '';
    if (askProfit) {
      questionText = `${base} What is the company's profit, in dollars, when it sells ${x3} ${item}?`;
      optionsData = [
        { text: `$${fm(vals[0])}$`, isCorrect: true, reason: '' },
        { text: `$${fm(vals[1])}$`, isCorrect: false, reason: `$${fm(vals[1])}$ is the value of $${m}(${x3}) + ${F}$, which uses $+${F}$ instead of $-${F}$ for the constant term` },
        { text: `$${fm(vals[2])}$`, isCorrect: false, reason: `$${fm(vals[2])}$ comes from using the change in profit, $${fm(dy)}$, as the slope without dividing it by the change in the number of ${item}, $${dx}$` },
        { text: `$${fm(vals[3])}$`, isCorrect: false, reason: `$${fm(vals[3])}$ comes from adding $${fm(m * x1)}$ to $${fm(p1)}$ instead of subtracting it when solving for $b$, which gives $b = ${fm(bD)}$` }
      ];
      finish = ` Therefore, the profit when the company sells ${x3} ${item} is $f(${x3}) = ${m}(${x3}) - ${F} = ${fm(m * x3)} - ${F} = ${fm(vals[0])}$ dollars.`;
    } else {
      questionText = `${base} Which equation defines $f$?`;
      optionsData = [
        { text: `$f(x) = ${m}x - ${F}$`, isCorrect: true, reason: '' },
        { text: `$f(x) = ${m}x + ${F}$`, isCorrect: false, reason: `$f(x) = ${m}x + ${F}$ has the correct slope but the wrong sign on the constant term, since $b = -${F}$, not $${F}$` },
        { text: `$f(x) = ${fm(dy)}x ${signed(bC)}$`, isCorrect: false, reason: `$f(x) = ${fm(dy)}x ${signed(bC)}$ uses the change in profit, $${fm(dy)}$, as the slope without dividing it by the change in the number of ${item}, $${dx}$` },
        { text: `$f(x) = ${m}x + ${fm(bD)}$`, isCorrect: false, reason: `$f(x) = ${m}x + ${fm(bD)}$ comes from adding $${fm(m * x1)}$ to $${fm(p1)}$ instead of subtracting it when solving for $b$` }
      ];
    }

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Return question data
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${steps}${finish} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

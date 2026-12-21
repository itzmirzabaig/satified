import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 787
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [max weight: 5630, equipment: 190, crate weights: 25, 62]
 * - Difficulty factors: [Multi-step inequality setup, fixed weight subtraction]
 * - Distractor patterns: [B=wrong inequality sign, C/D=swapped coefficients or no equipment subtraction]
 * - Constraints: [190 + 25x + 62y <= 5630, simplified to 25x + 62y <= 5440]
 * - Question type: [Word Problem -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED:
 * - correctAnswer now equals the shuffled correct option's exact text (was a
 *   bare, undollared string that matched no option -> CORRECT_MISMATCH).
 * - Light (20-40) and heavy (50-80) weights never overlap, and the fixed item
 *   weighs at least 100 pounds, so all four options are distinct every draw.
 */

export const generator_787 = {
  metadata: {
    id: "787",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Fixed (Q1258): weights of 1,000 or more had no commas, the text used hyphenated
    // compounds ("255-pound piece", "37-pound crates", "6764-pound limit"), numbers in the
    // explanation sat outside math, two wrong choices combined several slips at once (swapped
    // coefficients plus a missing subtraction, and that plus a reversed symbol), the last
    // reason did not use the "incorrect because" form, and every draw was the same truck with
    // x always the lighter crate. Now the setting varies (truck, freight elevator, cargo van),
    // x may count the lighter or the heavier items, numbers are typeset with {,} commas, and
    // each wrong choice is one real slip (reversed symbol, swapped weights, or leaving out the
    // fixed item) whose reason names its inequality and values.
    const settings = [
      { vehicle: 'truck', can: 'can haul a maximum weight of', minMax: 5000, maxMax: 7000,
        tripIntro: 'During one trip, the truck will haul', fixed: 'piece of equipment', fixedMin: 100, fixedMax: 300,
        items: 'crates', verb: 'haul', verbs: 'hauls' },
      { vehicle: 'freight elevator', can: 'can carry a maximum weight of', minMax: 2500, maxMax: 4000,
        tripIntro: 'On one trip, the elevator will carry', fixed: 'pallet jack', fixedMin: 140, fixedMax: 200,
        items: 'boxes', verb: 'carry', verbs: 'carries' },
      { vehicle: 'cargo van', can: 'can carry a maximum load of', minMax: 3000, maxMax: 4000,
        tripIntro: 'On one trip, the van will carry', fixed: 'tool chest', fixedMin: 100, fixedMax: 250,
        items: 'packages', verb: 'carry', verbs: 'carries' }
    ];
    const s = settings[getRandomInt(0, settings.length - 1)];

    // STEP 1: Values. Light and heavy weights come from disjoint ranges, so they always
    // differ, and the fixed item is positive, so the remaining capacity is below the maximum.
    const maxWeight = getRandomInt(s.minMax, s.maxMax);
    const fixedWeight = getRandomInt(s.fixedMin, s.fixedMax);
    const light = getRandomInt(20, 40);
    const heavy = getRandomInt(50, 80);
    const xIsLight = getRandomInt(0, 1) === 1;
    const wx = xIsLight ? light : heavy; // weight of each item counted by x
    const wy = xIsLight ? heavy : light; // weight of each item counted by y
    const remaining = maxWeight - fixedWeight;

    // Plain text keeps commas; math writes {,} so the comma is not read as a separator.
    const fmt = (n: number) => n.toLocaleString('en-US');
    const fm = (n: number) => fmt(n).replace(/,/g, '{,}');
    const lhs = `${wx}x + ${wy}y`;

    // STEP 2: Options. Each wrong choice is one slip.
    const optionsData = [
      { text: `$${lhs} \\le ${fm(remaining)}$`, isCorrect: true, reason: '' },
      { text: `$${lhs} \\ge ${fm(remaining)}$`, isCorrect: false,
        reason: `$${lhs} \\ge ${fm(remaining)}$ uses $\\ge$, which says the ${s.items} must weigh at least $${fm(remaining)}$ pounds, but the total load can be at most $${fm(maxWeight)}$ pounds, so the symbol should be $\\le$` },
      { text: `$${wy}x + ${wx}y \\le ${fm(remaining)}$`, isCorrect: false,
        reason: `$${wy}x + ${wx}y \\le ${fm(remaining)}$ swaps the weights: it gives each of the $x$ ${s.items} a weight of $${wy}$ pounds, but $x$ counts the ${s.items} that weigh $${wx}$ pounds each` },
      { text: `$${lhs} \\le ${fm(maxWeight)}$`, isCorrect: false,
        reason: `$${lhs} \\le ${fm(maxWeight)}$ uses the full limit of $${fm(maxWeight)}$ pounds for the ${s.items} alone and leaves out the $${fixedWeight}$ pounds of the ${s.fixed}, which also count toward the limit` }
    ];

    // STEP 3: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Explanation.
    const explanation =
      `Choice ${correctOption.letter} is correct. The $x$ ${s.items} that weigh $${wx}$ pounds each weigh $${wx}x$ pounds in all, and the $y$ ${s.items} that weigh $${wy}$ pounds each weigh $${wy}y$ pounds in all. ` +
      `Adding the ${s.fixed}, the total load is $${fixedWeight} + ${lhs}$ pounds. This total can be at most $${fm(maxWeight)}$ pounds, so $${fixedWeight} + ${lhs} \\le ${fm(maxWeight)}$. ` +
      `Subtracting $${fixedWeight}$ from both sides gives $${lhs} \\le ${fm(remaining)}$. ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    // STEP 5: Return question data.
    return {
      questionText: `A ${s.vehicle} ${s.can} ${fmt(maxWeight)} pounds. ${s.tripIntro} a ${s.fixed} that weighs ${fixedWeight} pounds as well as several ${s.items}. Some of these ${s.items} weigh ${light} pounds each, and the others weigh ${heavy} pounds each. Which inequality represents the possible combinations of the number of ${s.items} that weigh ${wx} pounds each, $x$, and the number of ${s.items} that weigh ${wy} pounds each, $y$, that the ${s.vehicle} can ${s.verb} on that trip if it ${s.verbs} only the ${s.fixed} and the ${s.items}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

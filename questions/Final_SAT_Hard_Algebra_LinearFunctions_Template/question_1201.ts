import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1201
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [prices: double-digit, demands: 5-digit]
 * - Difficulty factors: [Linear modeling from two points, interpolation, real-world context]
 * - Constraints: [Negative slope (demand decreases as price increases), linear relationship]
 * - Question type: [Word problem -> Multiple Choice Text]
 * - Figure generation: [None]
 *
 * REVIEW FIX: one wrong choice was the answer plus a random number ("could come
 * from an interpolation or rounding error"), the "wrong sign" choice did not
 * match its reason (it doubled the drop instead of changing the sign), reasons
 * did not name their values, and large numbers inside the math had no commas.
 * If 50 draws in a row were rejected the question came out blank; there is now
 * a valid starting draw.
 */

export const generator_1201 = {
  metadata: {
    id: "1201",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    // Valid starting draw, replaced by the first random draw that qualifies.
    let p1 = 40, p2 = 60, d1 = 20000, m = 250, target = 55;
    for (let t = 0; t < 500; t++) {
      const a = getRandomInt(20, 45);
      const gap = getRandomInt(15, 35);
      const D = getRandomInt(15, 25) * 1000;
      const drop = 10 * getRandomInt(10, Math.min(40, Math.floor((D - 4000) / gap / 10)));
      const T = a + getRandomInt(2, gap - 2);
      const vals = [
        D - drop * (T - a),                        // correct
        D + drop * (T - a),                        // wrong sign
        D - drop * gap - drop * (a + gap - T),     // wrong direction from point 2
        D - drop * (a + gap - T)                   // drop for p2 - T taken from point 1
      ];
      if (vals.some(v => v <= 0) || new Set(vals).size !== 4) continue;
      p1 = a; p2 = a + gap; d1 = D; m = drop; target = T;
      break;
    }

    const d2 = d1 - m * (p2 - p1);
    const up = target - p1;    // dollars above the first price
    const down = p2 - target;  // dollars below the second price
    const answer = d1 - m * up;
    const b = d1 + m * p1;

    const wrongSign = d1 + m * up;
    const wrongWay = d2 - m * down;
    const wrongGap = d1 - m * down;
    const optionsData = [
      { value: answer, isCorrect: true, reason: '' },
      { value: wrongSign, isCorrect: false, reason: `${fmt(wrongSign)} is the result of adding $${m}(${up})$ to the demand of ${fmt(d1)} units instead of subtracting it, as if the demand increased when the price increased` },
      { value: wrongWay, isCorrect: false, reason: `${fmt(wrongWay)} is the result of subtracting $${m}(${down})$ from the demand of ${fmt(d2)} units, but \\$${target} is less than \\$${p2}, so the demand should be greater than ${fmt(d2)} units` },
      { value: wrongGap, isCorrect: false, reason: `${fmt(wrongGap)} is the result of subtracting $${m}(${down})$ from the demand of ${fmt(d1)} units, which uses the difference between \\$${p2} and \\$${target} instead of the difference between \\$${target} and \\$${p1}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: fmt(opt.value),
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `An economist modeled the demand $Q$ for a certain product as a linear function of the selling price $P$, in dollars. The demand was ${fmt(d1)} units when the selling price was \\$${p1} per unit, and the demand was ${fmt(d2)} units when the selling price was \\$${p2} per unit. Based on the model, what is the demand, in units, when the selling price is \\$${target} per unit?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Since $Q$ is a linear function of $P$, the model can be written as $Q = mP + b$, where $m$ is the slope and $b$ is a constant. The slope is $m = \\frac{${tex(d2)} - ${tex(d1)}}{${p2} - ${p1}} = \\frac{${tex(d2 - d1)}}{${p2 - p1}} = -${m}$. Substituting $${p1}$ for $P$ and $${tex(d1)}$ for $Q$ in $Q = -${m}P + b$ gives $${tex(d1)} = -${m}(${p1}) + b$, or $${tex(d1)} = -${tex(m * p1)} + b$. Adding $${tex(m * p1)}$ to both sides gives $b = ${tex(b)}$, so the model is $Q = -${m}P + ${tex(b)}$. Substituting $${target}$ for $P$ gives $Q = -${m}(${target}) + ${tex(b)} = -${tex(m * target)} + ${tex(b)} = ${tex(answer)}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

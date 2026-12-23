import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 969
 *
 * If x/y = k and (m x)/(n y) = c, find n. Rewriting gives (m/n)(k) = c, so
 * n = m k / c.
 *
 * Fixed: the second equation always had the same right side as the first, so
 * the answer was always the visible coefficient m and could be read off without
 * solving; numbers in the explanation sat outside math. Now about a third of
 * draws keep the original form (c = k) and the rest use a different right side
 * c that divides m k, so n must be solved for; all numbers are typeset.
 */

export const generator_969 = {
  metadata: {
    id: "969",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    for (let attempt = 0; attempt < 200; attempt++) {
      const k = getRandomInt(2, 9);   // value of x/y
      const m = getRandomInt(10, 40); // coefficient of x
      const product = m * k;

      let c = k;
      if (Math.random() >= 1 / 3) {
        const choices: number[] = [];
        for (let d = 2; d <= 60; d++) {
          // d = m would make n = k, another answer readable without solving.
          if (d === k || d === m || product % d !== 0) continue;
          const nn = product / d;
          if (nn >= 2 && nn <= 200) choices.push(d);
        }
        if (choices.length === 0) continue;
        c = getRandomElement(choices);
      }
      const n = product / c;

      return {
        questionText: `If $\\frac{x}{y}=${k}$ and $\\frac{${m}x}{ny}=${c}$, what is the value of $n$?`,
        figureCode: null,
        options: [],
        correctAnswer: n.toString(),
        explanation: `The correct answer is ${n}. The equation $\\frac{${m}x}{ny} = ${c}$ can be rewritten as $\\left(\\frac{${m}}{n}\\right)\\left(\\frac{x}{y}\\right) = ${c}$. It's given that $\\frac{x}{y} = ${k}$. Substituting $${k}$ for $\\frac{x}{y}$ in this equation yields $\\left(\\frac{${m}}{n}\\right)(${k}) = ${c}$. Multiplying both sides of this equation by $n$ yields $(${m})(${k}) = ${c}n$, or $${product} = ${c}n$. Dividing both sides of this equation by $${c}$ yields $n = ${n}$.`
      };
    }
    throw new Error('question_969: could not draw values');
  }
};

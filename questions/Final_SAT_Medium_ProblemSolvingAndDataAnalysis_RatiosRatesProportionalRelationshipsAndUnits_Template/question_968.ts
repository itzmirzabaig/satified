import { getRandomInt, getRandomElement } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 968
 *
 * Unit conversion (student produced response): a number of quarts or pints to
 * fluid ounces using the given facts 1 cup = 8 fluid ounces, 1 quart = 4 cups,
 * 1 pint = 2 cups.
 *
 * Fixed: the conversion facts were random ("7 fluid ounces = 1 cup and 7 cups =
 * 1 quart"), which are false. They are now the real US customary values, the
 * amount and the starting unit (quarts or pints) vary instead, numbers of
 * 1,000+ inside math use {,}, and the explanation uses typeset fractions.
 */

const fmt = (n: number) => n.toLocaleString('en-US');
const fmtMath = (n: number) => fmt(n).replace(/,/g, '{,}');

const UNITS = [
  { single: 'quart', plural: 'quarts', cups: 4, min: 10, max: 150 },
  { single: 'pint', plural: 'pints', cups: 2, min: 20, max: 300 }
];

export const generator_968 = {
  metadata: {
    id: "968",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const ozPerCup = 8;
    const unit = getRandomElement(UNITS);
    const amount = getRandomInt(unit.min, unit.max);
    const totalCups = amount * unit.cups;
    const totalOunces = totalCups * ozPerCup;

    return {
      questionText: `How many fluid ounces are equivalent to $${amount}$ ${unit.plural}? ($${ozPerCup}$ fluid ounces $=$ $1$ cup and $${unit.cups}$ cups $=$ $1$ ${unit.single})`,
      figureCode: null,
      options: [],
      correctAnswer: totalOunces.toString(),
      explanation: `The correct answer is ${fmt(totalOunces)}. It's given that $${unit.cups}$ cups $=$ $1$ ${unit.single}. It follows that $${amount}$ ${unit.plural} is equivalent to $${amount} \\text{ ${unit.plural}} \\cdot \\frac{${unit.cups} \\text{ cups}}{1 \\text{ ${unit.single}}} = ${fmtMath(totalCups)}$ cups. It's also given that $${ozPerCup}$ fluid ounces $=$ $1$ cup. It follows that $${fmtMath(totalCups)}$ cups is equivalent to $${fmtMath(totalCups)} \\text{ cups} \\cdot \\frac{${ozPerCup} \\text{ fluid ounces}}{1 \\text{ cup}} = ${fmtMath(totalOunces)}$ fluid ounces.`
    };
  }
};

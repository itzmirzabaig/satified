import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 845
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [base: 10, height: 70]
 * - Difficulty factors: [Triangle area, larger numbers]
 * - Distractor patterns: [A: forgot 1/2, C: quartered, D: added]
 * - Constraints: [Base × height should be even for clean area]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_845 = {
  metadata: {
    id: "845",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },
  
  // Fixed (Q1316): the explanation wrote \\frac with a doubled backslash, so the fraction broke on
  // the page; reasons used "incorrect;" instead of "incorrect because" and named no values; the
  // "divides by 2 twice" choice could be a decimal and had no real slip behind it; values of 1,000+
  // had no comma; and every draw asked for the area in centimeters. Now it asks for the area, the
  // height or the base (units vary), every wrong choice is a real slip whose reason names its value,
  // and every value is typeset with commas.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const unit = getRandomElement([
      { plural: 'centimeters' },
      { plural: 'inches' },
      { plural: 'feet' },
      { plural: 'meters' }
    ]);
    const mode = getRandomElement(['area', 'height', 'base'] as const);

    // STEP 1: Values (MATCH ORIGINAL RANGES: base near 10 to 30, height near 60 to 80).
    // The unknown length is a multiple of 4 so every choice below is a whole number.
    let base: number;
    let height: number;
    if (mode === 'base') {
      base = getRandomInt(4, 7) * 4;        // 16..28
      height = getRandomInt(60, 80);
    } else if (mode === 'height') {
      base = getRandomInt(8, 15) * 2;       // 16..30
      height = getRandomInt(15, 20) * 4;    // 60..80
    } else {
      base = getRandomInt(8, 15) * 2;       // 16..30
      height = getRandomInt(30, 40) * 2;    // 60..80, even so bh/4 is whole
    }
    const area = (base * height) / 2;

    let questionText: string;
    let steps: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];

    if (mode === 'area') {
      // Choices in increasing order: b + h < bh/4 < bh/2 < bh (b >= 16, h >= 60), so all distinct.
      const sum = base + height;
      const quarter = (base * height) / 4;
      const full = base * height;
      questionText = `A triangle has a base length of $${base}$ ${unit.plural} and a height of $${height}$ ${unit.plural}. What is the area, in square ${unit.plural}, of the triangle?`;
      steps = `The area of a triangle is $A = \\frac{1}{2}bh$, where $b$ is the length of the base and $h$ is the height. Substituting $b = ${base}$ and $h = ${height}$ gives $A = \\frac{1}{2}(${base})(${height}) = ${fmt(area)}$, so the area is $${fmt(area)}$ square ${unit.plural}.`;
      optionsData = [
        { text: `$${fmt(area)}$`, isCorrect: true, reason: '' },
        { text: `$${fmt(full)}$`, isCorrect: false, reason: `$${fmt(full)}$ is $(${base})(${height})$, the product of the base and height without the factor $\\frac{1}{2}$, which is the area of a rectangle with these dimensions` },
        { text: `$${fmt(quarter)}$`, isCorrect: false, reason: `$${fmt(quarter)}$ is $(${base / 2})(${height / 2})$, which takes half of the base and also half of the height, so the product is divided by $4$ instead of $2$` },
        { text: `$${sum}$`, isCorrect: false, reason: `$${sum}$ is $${base} + ${height}$, the sum of the base and height instead of half their product` }
      ];
    } else {
      // Solve A = (1/2)(known)(unknown) for the unknown length u = 2A / known.
      // Choices in increasing order: u/4 < u/2 < u < 2A (known >= 16), so all distinct.
      const isHeight = mode === 'height';
      const known = isHeight ? base : height;
      const u = isHeight ? height : base;
      const knownName = isHeight ? 'base' : 'height';
      const uName = isHeight ? 'height' : 'length of the base';
      const kv = isHeight ? 'b' : 'h';
      const uv = isHeight ? 'h' : 'b';
      const knownPhrase = isHeight ? `a base length of $${known}$ ${unit.plural}` : `a height of $${known}$ ${unit.plural}`;
      questionText = `A triangle has an area of $${fmt(area)}$ square ${unit.plural} and ${knownPhrase}. What is the ${isHeight ? 'height' : 'length of the base'}, in ${unit.plural}, of the triangle?`;
      steps = `The area of a triangle is $A = \\frac{1}{2}bh$, where $b$ is the length of the base and $h$ is the height. Substituting $A = ${fmt(area)}$ and $${kv} = ${known}$ gives $${fmt(area)} = \\frac{1}{2}(${known})${uv}$. Multiplying both sides by $2$ gives $${fmt(2 * area)} = ${known}${uv}$, and dividing both sides by $${known}$ gives $${uv} = ${u}$, so the ${uName} is $${u}$ ${unit.plural}.`;
      optionsData = [
        { text: `$${u}$`, isCorrect: true, reason: '' },
        { text: `$${u / 2}$`, isCorrect: false, reason: `$${u / 2}$ is $\\frac{${fmt(area)}}{${known}}$, which uses the rectangle formula $A = bh$ and leaves out the factor $\\frac{1}{2}$` },
        { text: `$${u / 4}$`, isCorrect: false, reason: `$${u / 4}$ is $\\frac{${fmt(area)}}{${known}}$ divided by $2$, which undoes the factor $\\frac{1}{2}$ by dividing by $2$ instead of multiplying by $2$` },
        { text: `$${fmt(2 * area)}$`, isCorrect: false, reason: `$${fmt(2 * area)}$ is $2(${fmt(area)})$, which doubles the area but never divides by the ${knownName}, $${known}$` }
      ];
    }

    // STEP 4: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Build explanation
    const explanation = `Choice ${correctOption.letter} is correct. ${steps} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

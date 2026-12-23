import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 856
 *
 * ANALYSIS:
 * - Skill: Volume of a Square Prism (V = s²h)
 * - Issue Fixed: "sqrt" was rendering as text. Fixed by using `\\sqrt` and wrapping in `$`.
 * - Logic Update: Replaced hardcoded static distractors with dynamic ones based on the random inputs.
 */

// Fixed (Q1327): no wrong choice had a reason; the explanation was a multiline block with
// "Given:" lines and display math ($$) instead of plain sentences, and wrote the volume with no
// {,} comma in its math; 2h ("off by a factor") was no real slip; every draw asked for the height.
// Now it asks for the height (given the base edge and volume) or the volume (given the base edge
// and height), the unit varies, the explanation is plain typeset sentences in the standard format,
// and each wrong choice is a real slip whose reason names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

const UNITS = ['units', 'inches', 'centimeters', 'feet', 'meters'];

export const generator_856 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const unit = getRandomElement(UNITS);
    const askHeight = Math.random() < 0.5;

    let edge = getRandomInt(4, 8);    // s
    let height = getRandomInt(15, 30); // h
    // Height case: options h, s^2, s*h, 3h. s*h never equals h or 3h (s >= 4) and never s^2
    // (s < h); only s^2 can collide with h or 3h, so redraw until all four are distinct.
    // Volume case: options s^2 h, s h, s h^2, 2 s h are always distinct for 4 <= s < h.
    let tries = 0;
    while (askHeight && (edge * edge === height || edge * edge === 3 * height) && tries++ < 100) {
      edge = getRandomInt(4, 8);
      height = getRandomInt(15, 30);
    }

    const baseArea = edge * edge;
    const volume = baseArea * height;

    const optionsData = askHeight
      ? [
          { text: `$${height}$`, isCorrect: true, reason: '' },
          { text: `$${fmt(baseArea)}$`, isCorrect: false,
            reason: `$${fmt(baseArea)}$ is $${edge}^2$, the area of the base of the prism, not its height` },
          { text: `$${fmt(edge * height)}$`, isCorrect: false,
            reason: `$${fmt(edge * height)}$ is $\\frac{${fmt(volume)}}{${edge}}$, which divides the volume by the edge length $${edge}$ instead of by the base area $${edge}^2 = ${baseArea}$` },
          { text: `$${fmt(3 * height)}$`, isCorrect: false,
            reason: `$${fmt(3 * height)}$ comes from using the pyramid formula $V = \\frac{1}{3}s^2h$, which gives $h = \\frac{3 \\cdot ${fmt(volume)}}{${baseArea}}$, but a prism has volume $V = s^2h$` }
        ]
      : [
          { text: `$${fmt(volume)}$`, isCorrect: true, reason: '' },
          { text: `$${fmt(edge * height)}$`, isCorrect: false,
            reason: `$${fmt(edge * height)}$ is $${edge} \\cdot ${height}$, which uses the edge length $${edge}$ in place of the base area $${edge}^2 = ${baseArea}$` },
          { text: `$${fmt(2 * edge * height)}$`, isCorrect: false,
            reason: `$${fmt(2 * edge * height)}$ is $2 \\cdot ${edge} \\cdot ${height}$, which multiplies the edge length by $2$ instead of squaring it` },
          { text: `$${fmt(edge * height * height)}$`, isCorrect: false,
            reason: `$${fmt(edge * height * height)}$ is $${edge} \\cdot ${height}^2$, which squares the height instead of the edge length of the base` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const formula = `The volume $V$ of a right square prism is $V = s^2h$, where $s$ is the length of an edge of the base and $h$ is the height.`;
    const solution = askHeight
      ? `${formula} Substituting $s = ${edge}$ and $V = ${fmt(volume)}$ gives $${fmt(volume)} = ${edge}^2h$, or $${fmt(volume)} = ${baseArea}h$. Dividing both sides by $${baseArea}$ gives $h = \\frac{${fmt(volume)}}{${baseArea}} = ${height}$. So the height of the prism is $${height}$ ${unit}.`
      : `${formula} Substituting $s = ${edge}$ and $h = ${height}$ gives $V = ${edge}^2 \\cdot ${height} = ${baseArea} \\cdot ${height} = ${fmt(volume)}$. So the volume of the prism is $${fmt(volume)}$ cubic ${unit}.`;

    const explanation =
      `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    const questionText = askHeight
      ? `The length of the edge of the base of a right square prism is $${edge}$ ${unit}. The volume of the prism is $${fmt(volume)}$ cubic ${unit}. What is the height, in ${unit}, of the prism?`
      : `The length of the edge of the base of a right square prism is $${edge}$ ${unit}, and the height of the prism is $${height}$ ${unit}. What is the volume, in cubic ${unit}, of the prism?`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

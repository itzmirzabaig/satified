import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 852
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 432, base area: 24]
 * - Difficulty factors: [Cylinder volume V = Bh, solving for height]
 * - Distractor patterns: [B: base area, C: volume/2, D: volume×base]
 * - Constraints: [Volume divisible by base area for integer height]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

// Fixed (Q1323): reasons used "incorrect;" instead of "incorrect because" and named no values;
// two wrong choices were no real slips (the base area itself, and floor(volume / 2), whose reason
// was false for an odd volume); values were not typeset and large ones had no comma; every draw
// was a cylinder in centimeters asking for the height. Now the solid (cylinder or a right prism)
// and the units vary, it asks for the height or the base area, values are typeset with {,}
// commas, and each wrong choice is a real slip (cone or pyramid formula, subtracting instead of
// dividing, multiplying instead of dividing) whose reason names its value.

const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
const SOLIDS = [
  { name: 'right circular cylinder', pointy: 'cone' },
  { name: 'right rectangular prism', pointy: 'pyramid' },
  { name: 'right triangular prism', pointy: 'pyramid' }
];
const UNITS = ['centimeters', 'inches', 'meters', 'feet'];

export const generator_852 = {
  metadata: {
    id: "852",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const solid = getRandomElement(SOLIDS);
    const unit = getRandomElement(UNITS);
    const askHeight = Math.random() < 0.5;
    // Original ranges: base area 20..30, height 15..25.
    const baseArea = getRandomInt(20, 30);
    const height = getRandomInt(15, 25);
    const volume = baseArea * height;
    const answer = askHeight ? height : baseArea;
    const given = askHeight ? baseArea : height;

    // answer (15..30), 3*answer (45..90), volume - given (>= 280) and volume * given (>= 6,000)
    // are always distinct.
    const cone = 3 * answer;
    const minus = volume - given;
    const times = volume * given;
    const want = askHeight ? 'height' : 'area of the base';
    const optionsData = [
      { text: `$${answer}$`, isCorrect: true, reason: '' },
      { text: `$${cone}$`, isCorrect: false,
        reason: `$${cone}$ is the result of using the ${solid.pointy} volume formula, $V = \\frac{1}{3}Bh$, which makes the ${want} $3$ times too large` },
      { text: `$${fmt(minus)}$`, isCorrect: false,
        reason: `$${fmt(minus)}$ is $${fmt(volume)} - ${given}$, which subtracts the ${askHeight ? 'base area' : 'height'} from the volume instead of dividing` },
      { text: `$${fmt(times)}$`, isCorrect: false,
        reason: `$${fmt(times)}$ is $${fmt(volume)} \\cdot ${given}$, which multiplies the volume by the ${askHeight ? 'base area' : 'height'} instead of dividing` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const volumeLine = `The volume of a ${solid.name} is the area of its base times its height, $V = Bh$.`;
    const steps = askHeight
      ? `${volumeLine} Substituting $V = ${fmt(volume)}$ and $B = ${baseArea}$ gives $${fmt(volume)} = ${baseArea}h$. Dividing both sides by $${baseArea}$ gives $h = ${height}$ ${unit}.`
      : `${volumeLine} Substituting $V = ${fmt(volume)}$ and $h = ${height}$ gives $${fmt(volume)} = ${height}B$. Dividing both sides by $${height}$ gives $B = ${baseArea}$ square ${unit}.`;
    const explanation = `Choice ${correctOption.letter} is correct. ${steps} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    const vol = fmt(volume);
    const noun = solid.name.split(' ').pop(); // cylinder or prism
    const questionText = askHeight
      ? `A ${solid.name} has a volume of $${vol}$ cubic ${unit}. The area of the base of the ${noun} is $${baseArea}$ square ${unit}. What is the height, in ${unit}, of the ${noun}?`
      : `A ${solid.name} has a volume of $${vol}$ cubic ${unit} and a height of $${height}$ ${unit}. What is the area, in square ${unit}, of the base of the ${noun}?`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

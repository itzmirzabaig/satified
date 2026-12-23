import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 846
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [height: 8m, radius: 12m]
 * - Difficulty factors: [Cylinder volume, larger numbers]
 * - Distractor patterns: [A: πh, B: π(r+h), C: r×h²]
 * - Constraints: [Numbers should multiply cleanly]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_846 = {
  metadata: {
    id: "846",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Medium"
  },

  // Fixed (Q1317): volumes of 1,000+ had no comma ($1800\pi$); two wrong choices ($\pi h$ and
  // $\pi(r + h)$) were not real slips; reasons did not start with the value they explain; and every
  // draw gave the radius in meters and asked for the volume. Now it gives the radius or the diameter,
  // or gives the volume and asks for the height, the units vary, every wrong choice is a real slip
  // (radius not squared, lateral area formula, wrong length squared, diameter used as radius, cone
  // formula), and values are typeset with commas.
  generate: (): QuestionData => {
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const unit = getRandomElement([
      { plural: 'meters', abbr: 'm' },
      { plural: 'centimeters', abbr: 'cm' },
      { plural: 'feet', abbr: 'ft' }
    ]);
    const mode = getRandomElement(['radius', 'diameter', 'height'] as const);

    // STEP 1: Random values (MATCH ORIGINAL RANGES: height 8, radius 12). Ranges are disjoint
    // (height <= 9 < 10 <= radius), which keeps every set of choices below pairwise distinct.
    let height = getRandomInt(6, 9);
    let radius = getRandomInt(10, 15);
    // Height mode uses rh/2 as a choice, so make rh even (redraw, never nudge).
    while (mode === 'height' && (radius * height) % 2 !== 0) {
      height = getRandomInt(6, 9);
      radius = getRandomInt(10, 15);
    }
    const volume = radius * radius * height; // coefficient of pi, 600..2,025
    const pi = (c: number) => `${fmt(c)}\\pi`;

    let questionText: string;
    let steps: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];

    if (mode === 'radius') {
      // rh < 2rh < rh^2 < r^2h because h >= 6 > 2 and h < r.
      const rh = radius * height;
      questionText = `A right circular cylinder has a height of $${height}$ ${unit.plural} (${unit.abbr}) and a base with a radius of $${radius}$ ${unit.abbr}. What is the volume, in cubic ${unit.plural}, of the cylinder?`;
      steps = `The volume of a right circular cylinder is $V = \\pi r^{2} h$, where $r$ is the radius of the base and $h$ is the height. Substituting $r = ${radius}$ and $h = ${height}$ gives $V = \\pi (${radius})^{2}(${height}) = \\pi (${radius * radius})(${height}) = ${pi(volume)}$, so the volume is $${pi(volume)}$ cubic ${unit.plural}.`;
      optionsData = [
        { text: `$${pi(volume)}$`, isCorrect: true, reason: '' },
        { text: `$${pi(rh)}$`, isCorrect: false, reason: `$${pi(rh)}$ is $\\pi (${radius})(${height})$, which forgets to square the radius` },
        { text: `$${pi(2 * rh)}$`, isCorrect: false, reason: `$${pi(2 * rh)}$ is $2\\pi (${radius})(${height})$, the lateral surface area of the cylinder, $2\\pi rh$, not its volume` },
        { text: `$${pi(radius * height * height)}$`, isCorrect: false, reason: `$${pi(radius * height * height)}$ is $\\pi (${radius})(${height})^{2}$, which squares the height instead of the radius` }
      ];
    } else if (mode === 'diameter') {
      // rh < 2rh < r^2h < 4r^2h because h < r.
      const d = 2 * radius;
      const rh = radius * height;
      questionText = `A right circular cylinder has a height of $${height}$ ${unit.plural} (${unit.abbr}) and a base with a diameter of $${d}$ ${unit.abbr}. What is the volume, in cubic ${unit.plural}, of the cylinder?`;
      steps = `The radius of the base is half the diameter, so $r = \\frac{${d}}{2} = ${radius}$. The volume of a right circular cylinder is $V = \\pi r^{2} h$, where $h$ is the height. Substituting $r = ${radius}$ and $h = ${height}$ gives $V = \\pi (${radius})^{2}(${height}) = \\pi (${radius * radius})(${height}) = ${pi(volume)}$, so the volume is $${pi(volume)}$ cubic ${unit.plural}.`;
      optionsData = [
        { text: `$${pi(volume)}$`, isCorrect: true, reason: '' },
        { text: `$${pi(4 * volume)}$`, isCorrect: false, reason: `$${pi(4 * volume)}$ is $\\pi (${d})^{2}(${height})$, which uses the diameter, $${d}$, as the radius` },
        { text: `$${pi(2 * rh)}$`, isCorrect: false, reason: `$${pi(2 * rh)}$ is $\\pi (${d})(${height})$, the lateral surface area of the cylinder, $\\pi dh$, not its volume` },
        { text: `$${pi(rh)}$`, isCorrect: false, reason: `$${pi(rh)}$ is $\\pi (${radius})(${height})$, which finds the radius but forgets to square it` }
      ];
    } else {
      // Solve V = pi r^2 h for h. h <= 9 < 3h <= 27 < 30 <= rh/2 < rh, so all distinct.
      const rh = radius * height;
      questionText = `A right circular cylinder has a volume of $${pi(volume)}$ cubic ${unit.plural} and a base with a radius of $${radius}$ ${unit.plural}. What is the height, in ${unit.plural}, of the cylinder?`;
      steps = `The volume of a right circular cylinder is $V = \\pi r^{2} h$, where $r$ is the radius of the base and $h$ is the height. Substituting $V = ${pi(volume)}$ and $r = ${radius}$ gives $${pi(volume)} = \\pi (${radius})^{2} h$, or $${pi(volume)} = ${radius * radius}\\pi h$. Dividing both sides by $${radius * radius}\\pi$ gives $h = ${height}$, so the height is $${height}$ ${unit.plural}.`;
      optionsData = [
        { text: `$${height}$`, isCorrect: true, reason: '' },
        { text: `$${rh}$`, isCorrect: false, reason: `$${rh}$ is $\\frac{${pi(volume)}}{${radius}\\pi}$, which divides by $\\pi r$ instead of $\\pi r^{2}$, forgetting to square the radius` },
        { text: `$${rh / 2}$`, isCorrect: false, reason: `$${rh / 2}$ is $\\frac{${pi(volume)}}{2\\pi (${radius})}$, which uses the lateral surface area formula $2\\pi rh$ instead of the volume formula` },
        { text: `$${3 * height}$`, isCorrect: false, reason: `$${3 * height}$ is the height found with the cone formula $V = \\frac{1}{3}\\pi r^{2} h$, which gives $h = \\frac{3(${pi(volume)})}{${radius * radius}\\pi}$` }
      ];
    }

    // STEP 4: Shuffle and assign letters (letters meaningful only post-shuffle).
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 5: Explanation; numbers from the same live variables, letters from the shuffle.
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

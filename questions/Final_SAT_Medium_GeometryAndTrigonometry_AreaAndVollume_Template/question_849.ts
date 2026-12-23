import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 849
 * 
 * ANALYSIS:
 * - Skill: Volume of a Cylinder
 * - Issue Fixed: Long decimals in distractors are now converted to LaTeX fractions. 
 * - Issue Fixed: Changed `\\\\pi` to `\\pi` to fix rendering issues where "pi" appeared as text.
 */

export const generator_849 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },
  
  // Fixed (Q1320): choices were plain text with \pi outside $...$, the explanation had no reasons
  // for the wrong choices and was a multiline block with display math instead of the standard
  // "Choice X is correct. ... Choice Y is incorrect because ..." sentence form, the 2/3 of the volume
  // choice was no real slip, totals of 1,000+ had no comma, and every draw asked for the volume.
  // Now it asks for the volume (given diameter and height) or the diameter (given volume and height),
  // every wrong choice is a real slip with a reason naming its value, and all values are typeset.
  generate: (): QuestionData => {
    // STEP 1: Integer radius so the diameter is even and the volume is an exact multiple of pi.
    const radius = getRandomInt(4, 12);
    const diameter = radius * 2;
    const height = getRandomInt(5, 12);
    const volumeVal = radius * radius * height; // V = pi r^2 h, coefficient of pi
    const unit = getRandomElement([
      { plural: 'centimeters', abbr: 'cm' },
      { plural: 'inches', abbr: 'in' }
    ]);
    const askVolume = getRandomInt(0, 1) === 1;

    // Commas for 1,000+ inside math.
    const m = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const piText = (n: number): string => `$${m(n)}\\pi$`;

    let questionText: string;
    let steps: string;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];

    if (askVolume) {
      // Wrong choices (all distinct by value because radius >= 4):
      // r*h (forgot to square the radius), d*h (lateral area pi*d*h), d^2*h (diameter used as radius).
      const noSquare = radius * height;
      const lateral = diameter * height;
      const diamAsRadius = diameter * diameter * height;
      questionText = `A right circular cylinder has a base diameter of $${diameter}$ ${unit.plural} and a height of $${height}$ ${unit.plural}. What is the volume, in cubic ${unit.plural}, of the cylinder?`;
      steps = `The volume of a right circular cylinder is $V = \\pi r^2 h$, where $r$ is the radius of the base and $h$ is the height. The radius is half the diameter, so $r = \\frac{${diameter}}{2} = ${radius}$. Substituting $r = ${radius}$ and $h = ${height}$ gives $V = \\pi (${radius})^2 (${height}) = \\pi (${radius * radius})(${height}) = ${m(volumeVal)}\\pi$, so the volume is $${m(volumeVal)}\\pi$ cubic ${unit.plural}.`;
      optionsData = [
        { text: piText(volumeVal), isCorrect: true, reason: '' },
        { text: piText(noSquare), isCorrect: false,
          reason: `$${m(noSquare)}\\pi$ is $\\pi (${radius})(${height})$, which uses the radius without squaring it` },
        { text: piText(lateral), isCorrect: false,
          reason: `$${m(lateral)}\\pi$ is $\\pi (${diameter})(${height})$, the lateral surface area of the cylinder, not its volume` },
        { text: piText(diamAsRadius), isCorrect: false,
          reason: `$${m(diamAsRadius)}\\pi$ is $\\pi (${diameter})^2 (${height})$, which uses the diameter $${diameter}$ as the radius` }
      ];
    } else {
      // Wrong choices (distinct because radius >= 4): r (radius, not diameter),
      // r^2 (forgot the square root), 2r^2 (doubled r^2 without taking the square root).
      const rSq = radius * radius;
      questionText = `A right circular cylinder has a volume of $${m(volumeVal)}\\pi$ cubic ${unit.plural} and a height of $${height}$ ${unit.plural}. What is the diameter, in ${unit.plural}, of the base of the cylinder?`;
      steps = `The volume of a right circular cylinder is $V = \\pi r^2 h$, where $r$ is the radius of the base and $h$ is the height. Substituting $V = ${m(volumeVal)}\\pi$ and $h = ${height}$ gives $${m(volumeVal)}\\pi = \\pi r^2 (${height})$. Dividing both sides by $${height}\\pi$ gives $r^2 = ${rSq}$, so $r = ${radius}$. The diameter is twice the radius, so the diameter is $2(${radius}) = ${diameter}$ ${unit.plural}.`;
      optionsData = [
        { text: `$${diameter}$`, isCorrect: true, reason: '' },
        { text: `$${radius}$`, isCorrect: false,
          reason: `$${radius}$ is the radius of the base, not the diameter` },
        { text: `$${rSq}$`, isCorrect: false,
          reason: `$${rSq}$ is $r^2$, the value found before taking the square root` },
        { text: `$${2 * rSq}$`, isCorrect: false,
          reason: `$${2 * rSq}$ is $2r^2$, which doubles $r^2 = ${rSq}$ without first taking the square root` }
      ];
    }

    // STEP 2: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${steps} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

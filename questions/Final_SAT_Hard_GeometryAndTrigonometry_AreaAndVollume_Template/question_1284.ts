import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1284
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [radius: 27]
 * - Difficulty factors: [Hemisphere volume formula, approximation]
 * - Distractor patterns: [A: 1500 (way off), B: 6100 (wrong formula), C: 30900 (full sphere), D: 41200 (correct)]
 * - Constraints: [Must use V = (2/3)πr³ for hemisphere]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1284 = {
  metadata: {
    id: "1284",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate radius (double digit like original 27)
    const radius = getRandomInt(20, 35);
    const r3 = Math.pow(radius, 3);
    const r2 = radius * radius;

    // The stem asks which choice is "closest to" the volume, so each choice is a
    // value rounded to the nearest hundred and the explanation uses \approx.
    const round100 = (v: number) => Math.round(v / 100) * 100;
    const hemisphereVolume = (2 / 3) * Math.PI * r3;

    // Before: the wrong choices were "correct / 20" and "hemisphere / 5", which are
    // not slips a student makes, with vague reasons ("far too small", "uses the
    // wrong formula"). Now each wrong choice comes from a real slip.
    const correctVolume = round100(hemisphereVolume);
    const squaredVolume = round100((2 / 3) * Math.PI * r2);   // used r^2 instead of r^3
    const thirdVolume = round100((1 / 3) * Math.PI * r3);     // used 1/3 (cone formula) instead of 2/3
    const sphereVolume = round100((4 / 3) * Math.PI * r3);    // full sphere, forgot to halve

    const values = [correctVolume, squaredVolume, thirdVolume, sphereVolume];
    if (new Set(values).size !== 4) {
      return generator_1284.generate();
    }

    const fmt = (n: number) => n.toLocaleString('en-US');
    const fmtM = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(correctVolume), isCorrect: true, reason: '' },
      { text: fmt(squaredVolume), isCorrect: false, reason: `${fmt(squaredVolume)} is about $\\frac{2}{3}\\pi(${radius})^2$, which squares the radius instead of cubing it` },
      { text: fmt(thirdVolume), isCorrect: false, reason: `${fmt(thirdVolume)} is about $\\frac{1}{3}\\pi(${radius})^3$, which uses $\\frac{1}{3}$ instead of $\\frac{2}{3}$ and halves the hemisphere volume a second time` },
      { text: fmt(sphereVolume), isCorrect: false, reason: `${fmt(sphereVolume)} is about $\\frac{4}{3}\\pi(${radius})^3$, the volume of the full sphere, not half of it` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A hemisphere is half of a sphere. If a hemisphere has a radius of $${radius}$ inches, which of the following is closest to the volume, in cubic inches, of this hemisphere?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The volume of a sphere is $\\frac{4}{3}\\pi r^3$, so the volume of a hemisphere is half of that, $V = \\frac{2}{3}\\pi r^3$. With $r = ${radius}$, $V = \\frac{2}{3}\\pi(${radius})^3 = \\frac{2}{3}\\pi(${fmtM(r3)}) \\approx ${fmtM(Math.round(hemisphereVolume))}$ cubic inches. Of the choices, the closest is ${fmt(correctVolume)}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

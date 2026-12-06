import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1268
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [volume: 71148π, base area: 5929π]
 * - Difficulty factors: [Cone slant height, multi-step: find h from V and base, find r from base, then l = √(r²+h²)]
 * - Distractor patterns: [A: 12 (random), B: 36 (height), C: 77 (radius), D: 85 (correct)]
 * - Constraints: [Numbers must work out to Pythagorean triple or similar]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1268 = {
  metadata: {
    id: "1268",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate Pythagorean triple for (r, h, l)
    // Original: 77, 36, 85 (since 77² + 36² = 5929 + 1296 = 7225 = 85²)
    // Generate similar triple or use scaled version
    const pythagoreanTriples = [
      [3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25],
      [20, 21, 29], [12, 35, 37], [9, 40, 41], [28, 45, 53],
      [11, 60, 61], [16, 63, 65], [33, 56, 65], [48, 55, 73],
      [13, 84, 85], [36, 77, 85], [39, 80, 89], [65, 72, 97]
    ];
    
    const triple = pythagoreanTriples[getRandomInt(0, pythagoreanTriples.length - 1)];
    const scale = getRandomInt(1, 3); // Scale for larger numbers
    const radius = triple[0] * scale;
    const height = triple[1] * scale;
    const slantHeight = triple[2] * scale;

    // STEP 2: Calculate volume and base area (coefficients of π only)
    // baseArea = r²; volume = (1/3)r²h. For any Pythagorean triple one leg is
    // divisible by 3, so r²·h is always divisible by 3 → volume is exact.
    const baseArea = radius * radius; // πr², coefficient only
    const volume = (baseArea * height) / 3; // (1/3)πr²h, coefficient only (exact integer)

    // STEP 3: Create distractors
    // Before: one wrong choice was the slant height plus a random 1 to 9, with the
    // reason "it is not obtained from the volume and base area", and numbers of
    // 1,000 or more inside math were printed without a comma (1225, 1369) or with
    // a bare comma. Now the fourth choice is r + h (adding the legs instead of
    // using the Pythagorean theorem), every option carries its own reason, and
    // math numbers use {,}. r + h > l by the triangle inequality and r, h < l, so
    // all four values are distinct.
    const fm = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const correctText = slantHeight.toString();

    const optionsData = [
      { text: correctText, isCorrect: true, reason: '' },
      { text: `${radius}`, isCorrect: false, reason: `${radius} is the radius of the base, not the slant height` },
      { text: `${height}`, isCorrect: false, reason: `${height} is the height of the cone, not the slant height` },
      { text: `${radius + height}`, isCorrect: false, reason: `${radius + height} is the sum of the radius and the height; the slant height is the hypotenuse of a right triangle with legs $r$ and $h$, so it is $\\sqrt{r^2 + h^2}$, not $r + h$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A right circular cone has a volume of $${fm(volume)}\\pi$ cubic centimeters and the area of its base is $${fm(baseArea)}\\pi$ square centimeters. What is the slant height, in centimeters, of this cone?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. The base is a circle with area $\\pi r^2 = ${fm(baseArea)}\\pi$, so $r^2 = ${fm(baseArea)}$ and $r = ${radius}$. The volume of a cone is $V = \\frac{1}{3}\\pi r^2 h$, so $\\frac{1}{3}(${fm(baseArea)}\\pi)h = ${fm(volume)}\\pi$. Multiplying both sides by $3$ and dividing by $${fm(baseArea)}\\pi$ gives $h = \\frac{${fm(3 * volume)}}{${fm(baseArea)}} = ${height}$. The radius, the height, and the slant height form a right triangle with the slant height $l$ as the hypotenuse, so $l = \\sqrt{r^2 + h^2} = \\sqrt{${fm(radius * radius)} + ${fm(height * height)}} = \\sqrt{${fm(radius * radius + height * height)}} = ${slantHeight}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

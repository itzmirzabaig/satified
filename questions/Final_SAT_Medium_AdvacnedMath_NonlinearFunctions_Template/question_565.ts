import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 565
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(w) = 6w², f(14) = 1176 interpretation]
 * - Difficulty factors: [Function notation interpretation in geometric context]
 * - Distractor patterns: [B: confuses area with length, C/D: swapped variables]
 * - Constraints: [f(w) gives area, not length]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - word problem]
 */

export const generator_565 = {
  metadata: {
    id: "565",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: f(w) = 6w², f(14) = 1176
    // Randomize: ratio (4-8), width (10-20)
    const ratio = getRandomInt(4, 8); // length = ratio * width
    const w = getRandomInt(10, 20); // width
    const area = ratio * w * w; // f(w) = ratio * w²
    
    // STEP 2: Calculate derived values
    
    // STEP 3: Build question text
    // Before: areas of 1,000 and up (up to 3,200) had no commas in the stem or choices; the
    // explanation wrote "Choice X is incorrect; swaps ..." with no "because", had f(w) outside
    // math, and two reasons named no values. Now areas use commas ({,} in math), and each
    // reason names the input, the output and the slip.
    const areaText = area.toLocaleString('en-US');
    const areaMath = areaText.replace(/,/g, '{,}');
    const questionText = `The function $f(w)=${ratio}w^{2}$ gives the area of a rectangle, in square feet, if its width is $w$ ft and its length is ${ratio} times its width. Which of the following is the best interpretation of $f(${w})=${areaMath}$?`;

    // STEP 4: Create options with tracking
    const length = ratio * w;

    const optionsData = [
      { text: `If the width of the rectangle is ${w} ft, then the area of the rectangle is ${areaText} ft².`, isCorrect: true, reason: '' },
      { text: `If the width of the rectangle is ${w} ft, then the length of the rectangle is ${areaText} ft.`, isCorrect: false, reason: `the output ${areaText} is the area in square feet, not the length; a rectangle of width ${w} ft has a length of $${ratio}(${w}) = ${length}$ ft` },
      { text: `If the width of the rectangle is ${areaText} ft, then the length of the rectangle is ${w} ft.`, isCorrect: false, reason: `it treats ${areaText} as the width, but ${w} is the input, the width, and ${areaText} is the output, the area; also, the length is ${ratio} times the width, so it cannot be less than the width` },
      { text: `If the width of the rectangle is ${areaText} ft, then the area of the rectangle is ${w} ft².`, isCorrect: false, reason: `it swaps the input and the output: in $f(${w})=${areaMath}$, the width is the input, ${w} ft, and the area is the output, ${areaText} square feet` }
    ];
    
    // STEP 5: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `If the width of the rectangle is ${w} ft, then the area of the rectangle is ${areaText} ft².`;

    // STEP 6: Build explanation with dynamic letters
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The input $w$ of the function $f$ is the width of the rectangle, in feet, and the output $f(w)$ is its area, in square feet. In $f(${w})=${areaMath}$, the input is $w = ${w}$ and the output is ${areaText}. As a check, a width of ${w} ft gives a length of $${ratio}(${w}) = ${length}$ ft and an area of $${w} \\cdot ${length} = ${areaMath}$ square feet. So if the width of the rectangle is ${w} ft, then its area is ${areaText} ft². ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    // STEP 7: Return question data
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

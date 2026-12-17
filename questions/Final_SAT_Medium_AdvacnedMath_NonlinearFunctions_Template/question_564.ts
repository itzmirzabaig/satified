import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 564
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(θ) = -0.28(θ-27)² + 880, maximum at θ=27]
 * - Difficulty factors: [Vertex form, finding maximum input value, context]
 * - Distractor patterns: [A/B: coefficient values, D: maximum output value]
 * - Constraints: [Vertex at (27, 880), maximum occurs at θ=27]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - function analysis]
 */

export const generator_564 = {
  metadata: {
    id: "564",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: f(θ) = -0.28(θ-27)² + 880, max at θ=27
    // Randomize: a (-0.1 to -0.5), h (20-40), k (500-1000)
    // Before: k could be 1000, shown as $1000$ with no comma; wrong choices were written
    // "Choice X is incorrect; this is ..." with reasons that did not start with the value; the
    // explanation never said why the vertex gives the greatest value. Now k stays below 1,000,
    // a has 2 decimals like the original (-0.28), and each reason starts with its value.
    const a = -1 * (getRandomInt(10, 50) / 100); // -0.10 to -0.50
    const h = getRandomInt(20, 40); // 20 to 40
    const k = getRandomInt(500, 990); // 500 to 990, so no comma is needed
    
    // STEP 2: Calculate derived values
    
    // STEP 3: Build question text
    // Fixed: \\theta (single escaped backslash) instead of \\\\theta (double escaped)
    const questionText = `An engineer discovered that the function $f(\\theta)=${a}(\\theta-${h})^{2}+${k}$ models the airflow $f(\\theta)$, in cubic feet per minute, as a function of the angle of the fan $\\theta$, in degrees. According to the model, what angle, in degrees, gives the greatest airflow?`;
    
    // STEP 4: Create options with tracking
    const optionsData = [
      { text: `$${a}$`, isCorrect: false, reason: `$${a}$ is the coefficient of $(\\theta-${h})^{2}$, which shows that the graph opens downward and how quickly the airflow drops away from the best angle; it is not an angle` },
      { text: `$${Math.abs(a)}$`, isCorrect: false, reason: `${Math.abs(a)} is the absolute value of the coefficient $${a}$, which describes the shape of the graph, not the angle that gives the greatest airflow` },
      { text: `$${h}$`, isCorrect: true, reason: '' },
      { text: `$${k}$`, isCorrect: false, reason: `${k} is the greatest airflow, in cubic feet per minute, which is the output $f(${h})$, not the angle that produces it` }
    ];
    
    // STEP 5: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `${h}`;
    
    // STEP 6: Build explanation with dynamic letters
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    // Fixed: \\theta instead of \\\\theta throughout
    const explanation = `Choice ${correctLetter} is correct. The function is in vertex form $f(\\theta) = a(\\theta - h)^2 + k$, where $(h, k)$ is the vertex of its graph. Here $a = ${a}$, $h = ${h}$, and $k = ${k}$. Since $(\\theta-${h})^{2}$ is never negative and $${a} < 0$, the term $${a}(\\theta-${h})^{2}$ is at most 0, and it equals 0 only when $\\theta = ${h}$. So the greatest airflow is $f(${h}) = ${k}$ cubic feet per minute, and it occurs at an angle of ${h} degrees. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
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
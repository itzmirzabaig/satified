import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1281
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [height = radius + 4]
 * - Difficulty factors: [Algebraic manipulation of cylinder volume formula]
 * - Distractor patterns: [A: 4πr³ (wrong relationship), B: π(2r)³ (confusing diameter), C: πr²+4πr (addition error), D: πr³+4πr² (correct)]
 * - Constraints: [Height = radius + 4]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None]
 */

export const generator_1281 = {
  metadata: {
    id: "1281",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate the offset (original used 4)
    const offset = getRandomInt(2, 8);
    
    // STEP 2: Build expressions
    // Correct: V = πr²(r + offset) = πr³ + offset·πr²
    const correctExpr = `V=\\pi r^3+${offset}\\pi r^2`;
    
    // Distractor A: V = offset·πr³ (wrong: height = offset·r instead of r + offset)
    const distractorA = `V=${offset}\\pi r^3`;
    
    // Before: this choice was V = π(2r)^3, explained as "using 2r in place of
    // r", but that slip gives π(2r)^2(r + k), not π(2r)^3; the reasons also did
    // not name their expressions. Now it is the real diameter slip.
    // Distractor B: V = π(2r)^2(r + offset) = 4πr³ + 4·offset·πr² (diameter as radius)
    const distractorB = `V=4\\pi r^3+${4 * offset}\\pi r^2`;

    // Distractor C: V = πr(r + offset) = πr² + offset·πr (base area πr, radius not squared)
    const distractorC = `V=\\pi r^2+${offset}\\pi r`;

    // Each distractor carries its OWN reason so the explanation stays truthful
    // after shuffling (reasons must track option content, not fixed positions).
    const optionsData = [
      { text: distractorA, isCorrect: false, reason: `$${distractorA}$ treats the height as $${offset}r$ instead of $r + ${offset}$` },
      { text: distractorB, isCorrect: false, reason: `$${distractorB}$ uses the diameter $2r$ in place of the radius: $\\pi(2r)^2(r + ${offset})$` },
      { text: distractorC, isCorrect: false, reason: `$${distractorC}$ uses $\\pi r$ instead of $\\pi r^2$ for the area of the base: $\\pi r(r + ${offset})$` },
      { text: correctExpr, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const distractorSentences = incorrectOptions
      .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    return {
      questionText: `A manufacturer determined that right cylindrical containers with a height that is $${offset}$ inches longer than the radius offer the optimal number of containers to be displayed on a shelf. Which of the following expresses the volume, $V$, in cubic inches, of such containers, where $r$ is the radius, in inches?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctExpr,
      explanation: `Choice ${correctOption.letter} is correct. The volume of a right cylinder is $V = \\pi r^2 h$, where $h$ is the height. The height is ${offset} inches longer than the radius, so $h = r + ${offset}$. Substituting gives $V = \\pi r^2(r + ${offset}) = \\pi r^3 + ${offset}\\pi r^2$. ${distractorSentences}`
    };
  }
};

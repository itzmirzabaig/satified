import { getRandomInt, getRandomElement, shuffle, getRandomNonZeroInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1313
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [center: (5, 3), radius squared: 16]
 * - Difficulty factors: [Standard form recognition, diameter vs radius]
 * - Distractor patterns: [Confusing r with r², using radius instead of diameter]
 * - Constraints: [Standard circle equation]
 * - Question type: [Conceptual→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_1313 = {
  metadata: {
    id: "1313",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Review fix: reasons started with "this" and named no values ("Choice A is incorrect; this
    // is the radius"), the explanation used h and k without saying what they are, and the center
    // was always in the first quadrant. Now each reason names its value, the explanation names
    // the center, and each center coordinate takes a random sign.
    const h = (Math.random() < 0.5 ? -1 : 1) * getRandomInt(2, 8);
    const k = (Math.random() < 0.5 ? -1 : 1) * getRandomInt(2, 8);
    const term = (v: string, c: number) => `(${v}${c > 0 ? '-' : '+'}${Math.abs(c)})^{2}`;
    
    // STEP 2: Generate radius
    const r = getRandomInt(3, 8);
    const rSquared = r * r;
    const diameter = 2 * r;
    
    // STEP 3: Generate distractors, each carrying its own explanation reason
    // (reasons are tied to the distractor's mathematical identity, not its
    // eventual shuffle position).
    const correctText = diameter.toString();

    const optionsData = [
      { text: r.toString(), isCorrect: false, reason: `${r} is the radius, $\\sqrt{${rSquared}}$; the diameter is twice the radius` },
      { text: correctText, isCorrect: true, reason: `` },
      { text: rSquared.toString(), isCorrect: false, reason: `${rSquared} is $r^{2}$, the square of the radius, not the diameter` },
      { text: (2 * rSquared).toString(), isCorrect: false, reason: `${2 * rSquared} is $2(${rSquared})$, which doubles $r^{2}$ instead of doubling $r=${r}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const distractorText = incorrectOptions
      .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    return {
      questionText: `What is the diameter of the circle in the $xy$-plane with equation $${term('x', h)}+${term('y', k)}=${rSquared}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctLetter} is correct. The graph of $(x-h)^{2}+(y-k)^{2}=r^{2}$ is a circle with center $(h, k)$ and radius $r$. The given circle has center $(${h}, ${k})$ and $r^{2}=${rSquared}$, so the radius is $r=\\sqrt{${rSquared}}=${r}$ and the diameter is $2r=2(${r})=${diameter}$. ${distractorText}`
    };
  }
};

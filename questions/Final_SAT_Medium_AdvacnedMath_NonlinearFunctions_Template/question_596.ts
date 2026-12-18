import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_596 = {
  metadata: {
    id: "596",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: a was -10 to -25, h up to 10 and k 100 to 900 drawn independently, so the
    // height at launch, a*h^2 + k, was usually hundreds of feet below the ground (for
    // -10(x - 8.1)^2 + 102 it was about -554 feet). Now a = -16, the real free fall
    // coefficient in feet, h is a half second from 1.5 to 5, and k = 16h^2, so the rocket
    // is launched from the ground (y = 0 at x = 0). Reasons now name their values.
    const coefficient = -16;
    const n = getRandomInt(3, 10);
    const h = n / 2; // 1.5 to 5 seconds
    const k = 4 * n * n; // 16h^2: 36 to 400 feet

    const questionText = `A physics class is planning an experiment about a toy rocket. The equation $y=${coefficient}(x-${h})^{2}+${k}$ gives the estimated height $y$, in feet, of the toy rocket $x$ seconds after it is launched into the air. Which of the following is the best interpretation of the vertex of the graph of the equation in the $xy$-plane?`;

    const optionsData = [
      { text: `This toy rocket reaches an estimated maximum height of $${coefficient}$ feet ${h} seconds after it is launched into the air.`, isCorrect: false, reason: `$${coefficient}$ is the coefficient $a$, which shows that the parabola opens down, not the maximum height, which is $k = ${k}$ feet` },
      { text: `This toy rocket reaches an estimated maximum height of ${k} feet ${h} seconds after it is launched into the air.`, isCorrect: true, reason: '' },
      { text: `This toy rocket reaches an estimated maximum height of ${k} feet $${coefficient}$ seconds after it is launched into the air.`, isCorrect: false, reason: `$${coefficient}$ is the coefficient $a$, not a time, and the time of the maximum height is $h = ${h}$ seconds` },
      { text: `This toy rocket reaches an estimated maximum height of ${h} feet ${k} seconds after it is launched into the air.`, isCorrect: false, reason: `${h} feet and ${k} seconds swap the coordinates of the vertex $(${h}, ${k})$, whose $x$-coordinate ${h} is the time in seconds and whose $y$-coordinate ${k} is the height in feet` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = correctOption!.text;
    
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The vertex of the graph of a quadratic equation is where it reaches its minimum or maximum value. When a quadratic equation is written in the form $y=a(x-h)^{2}+k$, the vertex of the parabola represented by the equation is $(x, y)=(h, k)$. In the given equation $y=${coefficient}(x-${h})^{2}+${k}$, the value of $h$ is ${h} and the value of $k$ is ${k}. It follows that the vertex of the graph of this equation in the $xy$-plane is $(x, y)=(${h}, ${k})$. Additionally, since $a=${coefficient}$ in the given equation, and $${coefficient} < 0$, the graph of the quadratic equation opens down, and the vertex represents a maximum. It's given that the value of $y$ represents the estimated height, in feet, of the toy rocket $x$ seconds after it is launched into the air. Therefore, this toy rocket reaches an estimated maximum height of ${k} feet ${h} seconds after it is launched into the air. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
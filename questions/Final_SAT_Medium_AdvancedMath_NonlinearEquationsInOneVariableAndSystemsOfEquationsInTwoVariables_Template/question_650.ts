import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 650
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients a and c are positive constants (conceptual)]
* - Difficulty factors: [Conceptual understanding of parabola vs horizontal line, vertex analysis]
* - Distractor patterns: [A: Zero (thinks no intersection), B: One (thinks tangent), D: More than two (thinks possible)]
* - Constraints: [a > 0, c > 0 ensures parabola opens up with vertex below x-axis, line y=a+c is above x-axis]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None - conceptual question]
*/

export const generator_650 = {
 metadata: {
   id: "650",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 // FIX: the answer was "Two" and the stem was word for word the same on every
 // draw; the explanation solved a different equation with numbers the stem
 // never gave (y = 2x^2 - 5); the stem said "equation above"; and the reasons
 // read "Choice B is incorrect; thinks the graphs do not intersect". Now the
 // parabola opens either way, the line can pass above, through or below the
 // vertex, and the explanation works with the constants in the stem.
 generate: (): QuestionData => {
   // STEP 1: Pick the letters, the direction of the parabola and the answer.
   const [a, c] = getRandomElement([['a', 'c'], ['a', 'k'], ['p', 'q'], ['m', 'n'], ['b', 'h']]);
   const up = getRandomElement([true, false]);
   const answer = getRandomElement(["Two", "One", "Zero"]);

   const curve = up ? `${a}x^2 - ${c}` : `-${a}x^2 + ${c}`;
   const vertexY = up ? `-${c}` : c;
   const below = `-${a} - ${c}`;
   const above = `${a} + ${c}`;
   const line = answer === "One" ? vertexY : (answer === "Two") === up ? above : below;

   // STEP 2: Solve curve = line for x^2.
   const first = up ? `Adding $${c}$ to both sides` : `Subtracting $${c}$ from both sides`;
   const divisor = up ? a : `-${a}`;
   let solve = '';
   if (answer === "Two") {
     const after = up ? `${a}x^2 = ${a} + 2${c}` : `-${a}x^2 = -${a} - 2${c}`;
     solve = `${first} gives $${after}$, and dividing both sides by $${divisor}$ gives $x^2 = \\frac{${a} + 2${c}}{${a}}$. Since $${a}$ and $${c}$ are positive, this value of $x^2$ is positive, so there are two values of $x$, one positive and one negative. The graphs intersect two times.`;
   } else if (answer === "One") {
     solve = `${first} gives $${divisor}x^2 = 0$. Since $${a}$ is not 0, the only solution is $x = 0$. The graphs intersect one time, at the vertex of the parabola, $(0, ${vertexY})$.`;
   } else {
     const after = up ? `${a}x^2 = -${a}` : `-${a}x^2 = ${a}`;
     solve = `${first} gives $${after}$, and dividing both sides by $${divisor}$ gives $x^2 = -1$. The square of a real number cannot be negative, so there is no real value of $x$. The graphs never intersect.`;
   }

   // STEP 3: Create options. Each reason compares the line with the vertex.
   const where: Record<string, string> = {
     "Two": up ? 'passes above' : 'passes below',
     "One": 'passes through',
     "Zero": up ? 'passes below' : 'passes above'
   };
   const count: Record<string, string> = { "Two": 'two times', "One": 'only one time', "Zero": 'zero times' };
   const reasonFor = (text: string): string =>
     text === "More than two"
       ? `a horizontal line can never intersect a parabola of this form more than two times`
       : `the graphs would intersect ${count[text]} if the line ${where[text].replace('passes', 'passed')} the vertex of the parabola, but the line $y = ${line}$ ${where[answer]} the vertex, $(0, ${vertexY})$`;

   const optionsData = ["Zero", "One", "Two", "More than two"].map(text => ({
     text,
     isCorrect: text === answer,
     reason: text === answer ? '' : reasonFor(text)
   }));

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 4: Build explanation
   const explanation = `Choice ${correctOption.letter} is correct. At a point where the graphs intersect, the two equations give the same value of $y$, so $${curve} = ${line}$. ${solve} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `In the equation $y = ${curve}$, $${a}$ and $${c}$ are positive constants. How many times does the graph of this equation intersect the graph of the equation $y = ${line}$ in the $xy$-plane?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};

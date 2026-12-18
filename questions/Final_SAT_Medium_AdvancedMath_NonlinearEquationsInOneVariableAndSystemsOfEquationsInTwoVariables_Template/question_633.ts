import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 633
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [constant: -841 (negative, perfect square)]
* - Difficulty factors: [Understanding x² cannot be negative for real x]
* - Distractor patterns: [A: x²=0, B: x²=positive, C: infinitely many]
* - Constraints: [Right side must be negative]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_633 = {
 metadata: {
   id: "633",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 generate: (): QuestionData => {
   // FIX NOTES:
   // - The equation was always x^2 = (a negative number), so the answer was Zero
   //   on every draw. It is now x^2 + p = q, where q is less than, equal to, or
   //   greater than p, so the answer can be zero, one, or two.
   // - The reasons said what each choice "would require" instead of the slip, and
   //   the explanation said Option and put the letter after the work.
   // STEP 1: Generate x^2 + p = q with q - p = -root^2, 0, or root^2
   const solutionCount = getRandomElement([0, 0, 1, 2]);
   const root = getRandomInt(6, 20);
   const square = root * root;
   const p = getRandomInt(50, 500);
   const difference = solutionCount === 0 ? -square : solutionCount === 1 ? 0 : square;
   const q = p + difference;

   // STEP 2: Create options. Each distractor carries its OWN reason, which
   // depends on how many solutions the equation really has.
   const reasonZero = solutionCount === 1
     ? `$0$ is a real number, so $x = 0$ counts as a solution`
     : `an equation of the form $x^2 = c$ has zero real solutions only when $c$ is negative, and $${square}$ is positive`;
   const reasonOne = solutionCount === 0
     ? `an equation of the form $x^2 = c$ has exactly one real solution only when $c$ is $0$, and here $c$ is $${difference}$`
     : `it counts only the positive solution, $${root}$, and leaves out the negative solution, $-${root}$`;
   const reasonTwo = solutionCount === 0
     ? `$${root}$ and $-${root}$ are the solutions to $x^2 = ${square}$, not to $x^2 = ${difference}$`
     : `the positive and negative square roots of $0$ are both $0$, so they are the same solution, not two distinct solutions`;
   const reasonInfinite = `an equation has infinitely many solutions only when it is true for every value of $x$, and substituting $1$ for $x$ in the given equation yields $${p + 1} = ${q}$, which is false`;

   const optionsData = [
     { text: 'Zero', isCorrect: solutionCount === 0, reason: solutionCount === 0 ? '' : reasonZero },
     { text: 'Exactly one', isCorrect: solutionCount === 1, reason: solutionCount === 1 ? '' : reasonOne },
     { text: 'Exactly two', isCorrect: solutionCount === 2, reason: solutionCount === 2 ? '' : reasonTwo },
     { text: 'Infinitely many', isCorrect: false, reason: reasonInfinite }
   ];

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   const conclusion = solutionCount === 0
     ? `The square of any real number is greater than or equal to $0$, so no real number has a square of $${difference}$. Therefore, the given equation has zero real solutions`
     : solutionCount === 1
       ? `The only real number with a square of $0$ is $0$, so $x = 0$ is the only solution. Therefore, the given equation has exactly one distinct real solution`
       : `Taking the square root of both sides of this equation yields $x = ${root}$ or $x = -${root}$. Therefore, the given equation has exactly two distinct real solutions`;

   const explanation = `Choice ${correctOption.letter} is correct. Subtracting $${p}$ from both sides of the given equation yields $x^2 = ${difference}$. ${conclusion}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$x^2 + ${p} = ${q}$$\nHow many distinct real solutions does the given equation have?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};

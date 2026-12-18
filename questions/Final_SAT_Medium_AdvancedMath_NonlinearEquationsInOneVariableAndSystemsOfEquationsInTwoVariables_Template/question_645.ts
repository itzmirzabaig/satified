import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
* Question 645
* 
* ORIGINAL ANALYSIS:
* - Number ranges: [coefficients: 1, -12, 27]
* - Difficulty factors: [Discriminant calculation, determining number of real solutions]
* - Distractor patterns: [B: discriminant=0, C: discriminant<0, D: infinitely many]
* - Constraints: [Discriminant must be > 0 for exactly two solutions]
* - Question type: [Multiple Choice Text]
* - Figure generation: [None]
*/

export const generator_645 = {
 metadata: {
   id: "645",
   assessment: "SAT",
   domain: "Advanced Math",
   skill: "Nonlinear Equations In One Variable And Systems Of Equations In Two Variables",
   difficulty: "Medium"
 },
 
 // FIX: the answer was "Exactly two" on every draw, b was always negative and c
 // always positive, and the explanation gave its reasons in brackets after a
 // bare letter. Now the equation has two, one or zero real solutions, the signs
 // vary, and each wrong choice has its own full sentence.
 generate: (): QuestionData => {
   // STEP 1: Pick how many real solutions the equation has, then build it.
   const kind = getRandomElement(["Exactly two", "Exactly one", "Zero"]);
   let b = 0;
   let c = 0;
   let solve = "";
   const signed = (lo: number, hi: number) => getRandomElement([-1, 1]) * getRandomInt(lo, hi);
   const factor = (r: number) => (r > 0 ? `(x - ${r})` : `(x + ${-r})`);

   if (kind === "Exactly two") {
     // (x - r1)(x - r2) = 0 with r1 and r2 different. The sum may not be 0 or
     // 1 in size, so the equation never shows 0x or 1x.
     let r1 = 3;
     let r2 = 9;
     let tries = 0;
     do {
       r1 = signed(2, 9);
       r2 = signed(2, 9);
     } while ((r1 === r2 || Math.abs(r1 + r2) < 2) && tries++ < 200);
     if (r1 === r2 || Math.abs(r1 + r2) < 2) { r1 = 3; r2 = 9; }
     b = -(r1 + r2);
     c = r1 * r2;
     solve = `A positive discriminant means there are exactly two distinct real solutions. Factoring confirms this: $${factor(r1)}${factor(r2)} = 0$ gives $x = ${r1}$ and $x = ${r2}$.`;
   } else if (kind === "Exactly one") {
     // (x - r)^2 = 0
     const r = signed(2, 9);
     b = -2 * r;
     c = r * r;
     solve = `A discriminant of 0 means there is exactly one distinct real solution. Factoring confirms this: $${factor(r)}^2 = 0$ gives only $x = ${r}$.`;
   } else {
     // c is larger than b^2 / 4, so the discriminant is negative.
     b = signed(3, 9);
     c = Math.floor((b * b) / 4) + getRandomInt(1, 8);
     solve = `A negative discriminant means there are no real solutions, because the quadratic formula would need the square root of a negative number.`;
   }

   const disc = b * b - 4 * c;
   const bTerm = b > 0 ? `+ ${b}x` : `- ${-b}x`;
   const cTerm = c > 0 ? `+ ${c}` : `- ${-c}`;
   const bIn = b < 0 ? `(${b})` : `${b}`;

   // STEP 2: Create options, each wrong one with its own reason.
   const reasons: Record<string, string> = {
     "Exactly two": `an equation with exactly two distinct real solutions has a positive discriminant, and here the discriminant is $${disc}$`,
     "Exactly one": `an equation with exactly one distinct real solution has a discriminant of 0, and here the discriminant is $${disc}$`,
     "Zero": `an equation with zero real solutions has a negative discriminant, and here the discriminant is $${disc}$`,
     "Infinitely many": `a quadratic equation can never have more than two real solutions`
   };
   const optionsData = ["Exactly two", "Exactly one", "Zero", "Infinitely many"].map(text => ({
     text,
     isCorrect: text === kind,
     reason: text === kind ? "" : reasons[text]
   }));

   const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
     ...opt,
     letter: String.fromCharCode(65 + index)
   }));

   const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
   const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);

   // STEP 3: Build explanation
   const explanation = `Choice ${correctOption.letter} is correct. The number of distinct real solutions to an equation of the form $ax^2 + bx + c = 0$ depends on its discriminant, $b^2 - 4ac$. Here $a = 1$, $b = ${b}$, and $c = ${c}$, so the discriminant is $${bIn}^2 - 4(1)(${c}) = ${b * b} ${c > 0 ? '-' : '+'} ${Math.abs(4 * c)} = ${disc}$. ${solve} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

   return {
     questionText: `$$x^{2} ${bTerm} ${cTerm} = 0$$\nHow many distinct real solutions does the given equation have?`,
     figureCode: null,
     options: shuffledOptions.map(o => ({ text: o.text })),
     correctAnswer: correctOption.text,
     explanation: explanation
   };
 }
};

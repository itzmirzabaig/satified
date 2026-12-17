import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 538
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Cubic function solve for input
 * - Number ranges: Coefficient 7, p(n)=56, find n
 * - Difficulty: Medium - solving cubic equation
 */

export const generator_538 = {
  metadata: {
    id: "538",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    const nValue = getRandomInt(2, 4);
    const nCubed = nValue ** 3;
    // The coefficient must never equal another option value (nValue, nCubed),
    // otherwise two options would collide for some draws.
    const coefficientChoices = [3, 4, 5, 6, 7, 8, 9, 10].filter(
      c => c !== nValue && c !== nCubed
    );
    const coefficient = getRandomElement(coefficientChoices);
    const targetValue = coefficient * nCubed;

    const questionText = `The function $p$ is defined by $p(n) = ${coefficient}n^3$. What is the value of $n$ for which $p(n) = ${targetValue}$?`;

    const correctAnswer = nValue.toString();

    // Before: one wrong choice was n + 5 with the reason "an arithmetic error when
    // taking the cube root" (not a real slip), and reasons did not name their values.
    // Now the fourth choice is the output value p(n) itself, mistaken for the input n.
    const optionsData = [
      { text: nValue.toString(), isCorrect: true, reason: "" },
      { text: nCubed.toString(), isCorrect: false, reason: `${nCubed} is the value of $n^3$, found by dividing ${targetValue} by ${coefficient} without then taking the cube root` },
      { text: coefficient.toString(), isCorrect: false, reason: `${coefficient} is the coefficient of $n^3$ in the definition of $p$, not the value of $n$` },
      { text: targetValue.toString(), isCorrect: false, reason: `${targetValue} is the output $p(n)$, not the input $n$ that produces it` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const correctLetter = correctOption.letter;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    const explanation = `Choice ${correctLetter} is correct. Setting $p(n)$ equal to ${targetValue} gives $p(n) = ${coefficient}n^3 = ${targetValue}$. Dividing both sides by ${coefficient} gives $n^3 = ${nCubed}$. Taking the cube root of both sides gives $n = \\sqrt[3]{${nCubed}} = ${nValue}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer,
      explanation
    };
  }
};

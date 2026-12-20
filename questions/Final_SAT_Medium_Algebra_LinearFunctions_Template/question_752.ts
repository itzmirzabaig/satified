import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 752
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [cars: 3,5,10, passengers: 174,284,559, slope ~55, intercept ~9]
 * - Difficulty factors: [Finding linear equation from table, rearranging to standard form]
 * - Distractor patterns: [B = sign error, C = swapped variables, D = swapped variables and sign error]
 * - Constraints: [Table data must be consistent with linear model]
 * - Question type: [Table in Question→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_752 = {
  metadata: {
    id: "752",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed (Q1223): the stem wording was awkward ("the maximum number of passengers and crew, p");
  // the choices were plain text instead of $...$ math; the explanation had unmatched $ signs,
  // so math and prose ran together, and it showed "b = 9 = 9" instead of the subtraction; the
  // reasons named no values; and the cars were always 3, 5 and 10 with the answer always in the
  // form mc - p = -b. Now the stem reads naturally, the car counts vary, it asks for either
  // mc - p = -b or p - mc = b, choices and steps are typeset, and each wrong choice names its
  // values and slip (sign of the constant, c and p swapped, or both).
  generate: (): QuestionData => {
    // STEP 1: p = m c + b, with m people per car and b crew members.
    const m = getRandomInt(45, 65);
    const b = getRandomInt(5, 15);
    const c1 = getRandomInt(2, 4);
    const c2 = c1 + getRandomInt(1, 3);
    const c3 = c2 + getRandomInt(2, 5);
    const p1 = m * c1 + b;
    const p2 = m * c2 + b;
    const p3 = m * c3 + b;

    // STEP 2: Build the table (typeset values).
    const cell = 'border: 1px solid currentColor; padding: 8px; text-align: center;';
    const row = (c: number, p: number) => `<tr><td style="${cell}">$${c}$</td><td style="${cell}">$${p}$</td></tr>`;
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">Number of cars, $c$</th><th style="${cell}">Maximum number of people, $p$</th></tr></thead><tbody>${row(c1, p1)}${row(c2, p2)}${row(c3, p3)}</tbody></table>`;

    // STEP 3: Options in one of two arrangements. Each wrong choice is a real slip.
    const pcForm = Math.random() < 0.5;   // true: p - mc = b; false: mc - p = -b
    const eq = (left: string, right: number) => `$${left} = ${right}$`;
    const sideCP = `${m}c - p`, sidePC = `p - ${m}c`;
    const sideSwapCP = `${m}p - c`, sideSwapPC = `c - ${m}p`;
    const correctRight = pcForm ? b : -b;
    const left = pcForm ? sidePC : sideCP;
    const swapLeft = pcForm ? sideSwapPC : sideSwapCP;
    const swapEqText = `$c = ${m}p + ${b}$`;
    const optionsData = [
      { text: eq(left, correctRight), isCorrect: true, reason: '' },
      { text: eq(left, -correctRight), isCorrect: false,
        reason: `it gives the constant the wrong sign; rearranging $p = ${m}c + ${b}$ to have $${left}$ on one side leaves $${correctRight}$ on the other side, not $${-correctRight}$` },
      { text: eq(swapLeft, correctRight), isCorrect: false,
        reason: `it swaps $c$ and $p$; it is ${swapEqText} rearranged, which would mean each additional person adds $${m}$ cars` },
      { text: eq(swapLeft, -correctRight), isCorrect: false,
        reason: `it swaps $c$ and $p$ and also changes the sign of the constant, giving $${-correctRight}$ instead of $${correctRight}$` }
    ];

    // STEP 4: Shuffle and assign letters.
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const rearrange = pcForm
      ? `Subtracting $${m}c$ from both sides gives $p - ${m}c = ${b}$.`
      : `Subtracting $p$ and $${b}$ from both sides gives $${m}c - p = -${b}$.`;

    // STEP 5: Return question data.
    return {
      questionText: `The table shows the maximum number of people, $p$, including passengers and crew, that a commuter train can carry when it has $c$ cars. The relationship between $c$ and $p$ is linear. Which equation represents this relationship? ${tableCode}`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. Using the first two rows of the table, the slope is $\\frac{${p2} - ${p1}}{${c2} - ${c1}} = \\frac{${p2 - p1}}{${c2 - c1}} = ${m}$, so each car adds $${m}$ people. Substituting $(${c3}, ${p3})$ into $p = ${m}c + b$ gives $${p3} = ${m}(${c3}) + b$, so $b = ${p3} - ${m * c3} = ${b}$. The relationship is $p = ${m}c + ${b}$. ${rearrange} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

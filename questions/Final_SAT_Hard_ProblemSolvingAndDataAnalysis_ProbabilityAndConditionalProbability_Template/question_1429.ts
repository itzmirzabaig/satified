import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1429
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: Small counts (single-digit to low double-digit), probability = 1/9
 * - Difficulty factors: Conditional probability, solving for unknown in table, setting up equation from probability statement
 * - Distractor patterns: Not applicable (fill-in-the-blank)
 * - Constraints: Must ensure integer solution for x, probability fraction must simplify correctly
 * - Question type: Table → Fill-in-the-blank
 * - Figure generation: HTML table with rhesus factor data
 */

export const generator_1429 = {
  metadata: {
    id: "1429",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Probability And Conditional Probability",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate parameters
    // We need P(B | rhesus negative) = numerator / denominator = 1/9
    // Let numerator = count of B negative, denominator = total rhesus negative
    
    // Generate a valid fraction that equals 1/9
    // We need: typeB_negative / (A_neg + B_neg + AB_neg + O_neg) = 1/9
    // So: 9 * B_neg = A_neg + B_neg + AB_neg + O_neg
    
    // Fixed: the probability was always 1/9, the explanation did not start with the answer
    // and said "Cross-multiplying", and the table rows were labeled with a bare + and a
    // hyphen. Now the probability is 1/k for k from 6 to 10, the explanation opens with the
    // answer and multiplies both sides in words, and the rows read Positive and Negative.
    const k = getRandomInt(6, 10);
    const bNegative = getRandomInt(2, 5); // Must be >= 2 for reasonable numbers

    // Total rhesus negative must be k * bNegative
    const totalNegative = k * bNegative;
    
    // Generate the other rhesus negative counts that sum to totalNegative - bNegative
    const remaining = totalNegative - bNegative;
    
    // Split remaining among A, AB, and O (ensuring at least 1 for each for realism)
    // STEP 2: rhesus positive numbers (don't affect the probability but fill the table)
    const aPositive = getRandomInt(25, 40);
    const bPositive = getRandomInt(7, 12);
    const abPositive = getRandomInt(2, 5);
    const oPositive = getRandomInt(30, 45);

    // The old split could give, for example, 11 AB negative against 2 AB positive or an
    // A negative count near the A positive count. Redraw until each negative count is
    // smaller than its positive count (AB negative at most AB positive) and x is at least 2.
    let aNegative = 1, abNegative = 1, xValue = remaining - 2;
    for (let guard = 0; guard < 200; guard++) {
      aNegative = getRandomInt(1, remaining - 2);
      abNegative = getRandomInt(1, Math.min(abPositive, remaining - aNegative - 1));
      xValue = remaining - aNegative - abNegative;
      if (aNegative < aPositive && xValue >= 2 && xValue < oPositive && bNegative < bPositive) break;
    }
    
    // STEP 3: Build HTML table
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; text-align: center; font-family: serif;">
  <thead>
    <tr style="border-bottom: 2px solid currentColor;">
      <th style="padding: 8px; border-right: 1px solid #ccc;">Rhesus factor</th>
      <th style="padding: 8px; border-right: 1px solid #ccc;">A</th>
      <th style="padding: 8px; border-right: 1px solid #ccc;">B</th>
      <th style="padding: 8px; border-right: 1px solid #ccc;">AB</th>
      <th style="padding: 8px;">O</th>
    </tr>
  </thead>
  <tbody>
    <tr style="border-bottom: 1px solid #ccc;">
      <td style="padding: 8px; border-right: 1px solid #ccc; font-weight: bold;">Positive</td>
      <td style="padding: 8px; border-right: 1px solid #ccc;">${aPositive}</td>
      <td style="padding: 8px; border-right: 1px solid #ccc;">${bPositive}</td>
      <td style="padding: 8px; border-right: 1px solid #ccc;">${abPositive}</td>
      <td style="padding: 8px;">${oPositive}</td>
    </tr>
    <tr>
      <td style="padding: 8px; border-right: 1px solid #ccc; font-weight: bold;">Negative</td>
      <td style="padding: 8px; border-right: 1px solid #ccc;">${aNegative}</td>
      <td style="padding: 8px; border-right: 1px solid #ccc;">${bNegative}</td>
      <td style="padding: 8px; border-right: 1px solid #ccc;">${abNegative}</td>
      <td style="padding: 8px;">x</td>
    </tr>
  </tbody>
</table>`;
    
    // STEP 4: Calculate answer
    const correctAnswer = xValue.toString();
    
    return {
      questionText: `Human blood can be classified into four common blood types: A, B, AB, and O. It is also characterized by the presence or absence of the rhesus factor. The table shows the distribution of blood type and rhesus factor for a group of people. If one of these people who is rhesus negative is chosen at random, the probability that the person has blood type B is $\\frac{1}{${k}}$. What is the value of $x$?`,
      figureCode: tableCode,
      options: [],
      correctAnswer: correctAnswer,
      explanation: `The correct answer is ${correctAnswer}. The total number of rhesus negative people is $${aNegative} + ${bNegative} + ${abNegative} + x = ${aNegative + bNegative + abNegative} + x$, and ${bNegative} of them have blood type B. Since the probability of choosing a type B person from this group is $\\frac{1}{${k}}$, $\\frac{${bNegative}}{${aNegative + bNegative + abNegative} + x} = \\frac{1}{${k}}$. Multiplying both sides by $${k}(${aNegative + bNegative + abNegative} + x)$ gives $${bNegative * k} = ${aNegative + bNegative + abNegative} + x$, so $x = ${correctAnswer}$.`
    };
  }
};

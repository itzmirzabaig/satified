import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1260
 * Skill: Systems Of Two Linear Equations In Two Variables
 * Difficulty: Hard
 * 
 * Description: Word problem finding total cost of a specific ticket type.
 * Fixes:
 * - Removed SVG and answer-revealing table.
 * - Used reverse engineering to ensure integer solutions.
 * - Escaped currency symbols.
 */
export const generator_1260 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // ----------------------------------------------------------------------
    // 1. REVERSE ENGINEER VALUES
    // ----------------------------------------------------------------------
    // Pick the quantities first (the hidden variables)
    const adultTickets = getRandomInt(10, 20);
    const childTickets = getRandomInt(10, 20);
    const totalTickets = adultTickets + childTickets;

    // Pick the prices
    const adultPrice = getRandomInt(11, 15);
    const childPrice = getRandomInt(6, 9); // Ensure distinct prices

    // Calculate the totals provided in the question
    const totalRevenue = (adultPrice * adultTickets) + (childPrice * childTickets);

    // The question asks for: Total spent on ADULT tickets
    const answer = adultPrice * adultTickets;

    // ----------------------------------------------------------------------
    // 2. RETURN DATA
    // ----------------------------------------------------------------------
    return {
      questionText: `A movie theater sells two types of tickets: adult tickets for \\$${adultPrice} and child tickets for \\$${childPrice}. If the theater sold ${totalTickets} tickets in total for a total revenue of \\$${totalRevenue}, how much, in dollars, was spent on adult tickets? (Disregard the \\$ sign when entering your answer.)`,
      figureCode: null, // No graph needed for this word problem
      options: [], // Fill-in-the-blank
      correctAnswer: answer.toString(),
      // Review fix: the explanation was a bold numbered outline built with HTML tags and
      // display equations; it is now plain sentences with every step.
      explanation: `The correct answer is ${answer}. Let $a$ be the number of adult tickets sold and $c$ be the number of child tickets sold. Since ${totalTickets} tickets were sold, $a + c = ${totalTickets}$. Since adult tickets cost \\$${adultPrice}, child tickets cost \\$${childPrice}, and the total revenue was \\$${totalRevenue}, $${adultPrice}a + ${childPrice}c = ${totalRevenue}$. The first equation gives $c = ${totalTickets} - a$. Substituting $${totalTickets} - a$ for $c$ in the second equation gives $${adultPrice}a + ${childPrice}(${totalTickets} - a) = ${totalRevenue}$, or $${adultPrice}a + ${childPrice * totalTickets} - ${childPrice}a = ${totalRevenue}$. Combining like terms gives $${adultPrice - childPrice}a + ${childPrice * totalTickets} = ${totalRevenue}$, so $${adultPrice - childPrice}a = ${totalRevenue - childPrice * totalTickets}$ and $a = ${adultTickets}$. So ${adultTickets} adult tickets were sold, and the amount spent on adult tickets was ${adultTickets} times \\$${adultPrice}, or \\$${answer}.`
    };
  }
};
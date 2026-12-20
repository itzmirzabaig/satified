import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1476
 * 
 * ANALYSIS:
 * - Context: Interpreting Linear Models (Word Problem).
 * - Equation: T = A*x + B*y (or similar).
 * - Variables: 
 *   - x = area of old growth (hectares)
 *   - y = area of new growth (hectares)
 *   - T = total trees.
 * - Task: Identify what a coefficient represents.
 */
export const generator_1476 = {
  metadata: {
    id: "1476",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Easy"
  },

  // Fixed: the stem already said what the number meant ("400 trees per hectare in a new
  // growth section") and then asked for its meaning, the same number was asked about in every
  // draw, the total fit no whole number of hectares, numbers of 1,000 or more had no comma,
  // and the explanation was a list in raw markdown with no reason for any wrong choice.
  generate: (): QuestionData => {
    const fmtTex = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    const oldRate = getRandomInt(20, 60) * 10;     // trees per hectare, old growth
    const newRate = getRandomInt(100, 150) * 10;   // trees per hectare, new growth (denser)
    const total = oldRate * getRandomInt(2, 9) + newRate * getRandomInt(2, 9);

    const sections = [
      { name: 'old growth', rate: fmtTex(oldRate), v: 'x' },
      { name: 'new growth', rate: fmtTex(newRate), v: 'y' }
    ];
    const [s, t] = shuffle(sections);              // s is asked about, t is the other section
    const askTerm = getRandomInt(0, 1) === 1;      // ask about the whole term or the coefficient
    const asked = askTerm ? `$${s.rate}${s.v}$` : `$${s.rate}$`;

    const rateS = `The average number of trees per hectare in the ${s.name} section`;
    const treesS = `The total number of trees in the ${s.name} section`;
    const areaS = `The number of hectares in the ${s.name} section`;

    const optionsData = askTerm
      ? [
          { text: treesS, isCorrect: true, reason: '' },
          { text: rateS, isCorrect: false, reason: `the average number of trees per hectare in the ${s.name} section is only the coefficient $${s.rate}$, without the $${s.v}$` },
          { text: areaS, isCorrect: false, reason: `the number of hectares in the ${s.name} section is $${s.v}$, without the coefficient` },
          { text: `The total number of trees in the ${t.name} section`, isCorrect: false, reason: `the total number of trees in the ${t.name} section is $${t.rate}${t.v}$, the other term` }
        ]
      : [
          { text: rateS, isCorrect: true, reason: '' },
          { text: `The average number of trees per hectare in the ${t.name} section`, isCorrect: false, reason: `the average number of trees per hectare in the ${t.name} section is $${t.rate}$, the other coefficient` },
          { text: treesS, isCorrect: false, reason: `the total number of trees in the ${s.name} section is the whole term $${s.rate}${s.v}$, not just $${s.rate}$` },
          { text: areaS, isCorrect: false, reason: `the number of hectares in the ${s.name} section is $${s.v}$, not $${s.rate}$` }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = askTerm
      ? `The variable $${s.v}$ is the number of hectares in the ${s.name} section, and its coefficient $${s.rate}$ is the average number of trees per hectare there. Multiplying trees per hectare by hectares gives trees, so $${s.rate}${s.v}$ is the total number of trees in the ${s.name} section.`
      : `The variable $${s.v}$ is the number of hectares in the ${s.name} section, and the term $${s.rate}${s.v}$ is the total number of trees in that section. Multiplying hectares by trees per hectare gives trees, so $${s.rate}$ is the average number of trees per hectare in the ${s.name} section.`;

    return {
      questionText: `A forest has an old growth section and a new growth section. An ecologist uses the equation $${fmtTex(oldRate)}x + ${fmtTex(newRate)}y = ${fmtTex(total)}$ to represent the total number of trees in the two sections combined, where $x$ is the number of hectares in the old growth section and $y$ is the number of hectares in the new growth section. What is the best interpretation of ${asked} in this context?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

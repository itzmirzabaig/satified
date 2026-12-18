import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 595
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x) = x² - 18x - 360, roots at -12 and 30]
 * - Difficulty factors: [Finding x-intercepts by factoring quadratic]
 * - Distractor patterns: [B: sign error on root, C: y-intercept, D: sign flip]
 * - Constraints: [(x-30)(x+12) = 0, so x = 30 or x = -12]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [None - pure algebra]
 */

export const generator_595 = {
  metadata: {
    id: "595",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: f(x) = x² - 18x - 360, roots at -12 and 30
    // Randomize: factorable quadratics with roots r1 (negative) and r2 (positive)
    // Before: the listed intercept was always the negative root; a +1 nudge dodged r2 = -r1;
    // when the roots differed by 1 the stem showed "1x"; reasons were joined with
    // "is incorrect; this" and the explanation had a colon before the factored form and
    // plain x-intercept. Now: redraw loop, either root can be the listed one, no 1x,
    // each reason starts with its point and names the slip.
    let r1: number, r2: number;
    do {
      r1 = -1 * getRandomInt(8, 20); // -8 to -20
      r2 = getRandomInt(15, 35); // 15 to 35
    } while (Math.abs(r1 + r2) <= 1); // r2 = -r1 would make b = 0 and a negated root also correct; |b| = 1 would print 1x

    // x^2 - (r1 + r2)x + r1*r2
    const b = -(r1 + r2);
    const c = r1 * r2; // negative
    const poly = `x^2 ${b >= 0 ? '+' : '-'} ${Math.abs(b)}x ${c >= 0 ? '+' : '-'} ${Math.abs(c)}`;

    const questionText = `If the given function $f$ is graphed in the $xy$-plane, where $y = f(x)$, what is an $x$-intercept of the graph? $$f(x) = ${poly}$$`;

    // Pick which root is listed; the other root appears only with its sign flipped.
    const listed = getRandomElement([r1, r2]);
    const other = listed === r1 ? r2 : r1;
    const optionsData = [
      { text: `$(${listed}, 0)$`, isCorrect: true, reason: '' },
      { text: `$(${-other}, 0)$`, isCorrect: false, reason: `$(${-other}, 0)$ flips the sign of the other zero, since the factor $(x ${other >= 0 ? '-' : '+'} ${Math.abs(other)})$ is $0$ when $x = ${other}$, not $x = ${-other}$` },
      { text: `$(${c}, 0)$`, isCorrect: false, reason: `$(${c}, 0)$ swaps the coordinates of the $y$-intercept $(0, ${c})$, which is where the graph crosses the $y$-axis, not the $x$-axis` },
      { text: `$(${-listed}, 0)$`, isCorrect: false, reason: `$(${-listed}, 0)$ flips the sign of the zero, since the factor $(x ${listed >= 0 ? '-' : '+'} ${Math.abs(listed)})$ is $0$ when $x = ${listed}$, not $x = ${-listed}$` }
    ];
    
    // STEP 5: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = correctOption!.text;
    
    // STEP 6: Build explanation with dynamic letters
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The $x$-intercepts of the graph occur where $f(x) = 0$, so set $${poly} = 0$. Two numbers whose product is $${c}$ and whose sum is $${-b}$ are $${r2}$ and $${r1}$, so the equation factors as $(x - ${r2})(x + ${Math.abs(r1)}) = 0$. By the zero product property, $x = ${r2}$ or $x = ${r1}$. Therefore, the $x$-intercepts are $(${r2}, 0)$ and $(${r1}, 0)$. Of these, only $(${listed}, 0)$ is listed. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;
    
    // STEP 7: Return question data
    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
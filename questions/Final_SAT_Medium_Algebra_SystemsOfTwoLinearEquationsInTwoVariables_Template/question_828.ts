import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 828
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [slopes: 6, 10, 14, various intercepts]
 * - Difficulty factors: [Identify parallel lines for no solution]
 * - Distractor patterns: [A, B, C, D systems]
 * - Constraints: [Same slope, different intercept]
 * - Question type: [Multiple Choice Text]
 * - Figure generation: [None]
 *
 * FIXED (both equations in each option rendered on one line — same as
 * Q814/Q818): each option was TWO adjacent $...$ segments, which HTML runs
 * together inline. Each option is now ONE $...$ aligned block: second
 * equation below the first, equals signs aligned. Option values were
 * hoisted to variables (same ranges, same draw order — generation behavior
 * unchanged). No question logic changed.
 */

export const generator_828 = {
  metadata: {
    id: "828",
    assessment: "SAT",
    test: "Math",
    domain: "Algebra",
    skill: "Systems Of Two Linear Equations In Two Variables",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1299): the explanation used markdown bullets and bold, did not start with
    // "Choice X is correct", and gave no reason for any wrong choice; the wrong choices were
    // random systems with clearly different slopes, so the only system with equal slopes was
    // always the answer, and it always asked for no solution with positive numbers. Now it asks
    // for no solution or for infinitely many solutions, values can be negative, and the four
    // choices are: equal slopes with different y-intercepts (no solution), the same line
    // written two ways (infinitely many solutions), different slopes with the same
    // y-intercept, and a horizontal or vertical line with a second line (one solution each).
    // Every wrong choice is a real slip whose reason names its values.
    const sgn = () => (Math.random() < 0.5 ? 1 : -1);
    const term = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
    const line = (m: number, b: number) => `y = ${m}x ${term(b)}`;
    const nonZero = (lo: number, hi: number) => getRandomInt(lo, hi) * sgn();

    const askNone = Math.random() < 0.5; // no solution, or infinitely many solutions

    // Parallel lines: same slope, different y-intercepts.
    const pm = nonZero(2, 9);
    const pb1 = nonZero(1, 12);
    let pb2 = pb1;
    while (pb2 === pb1) pb2 = nonZero(1, 12);

    // The same line written two ways: second equation multiplied through by f.
    let sm = pm;
    while (Math.abs(sm) === Math.abs(pm)) sm = nonZero(2, 9);
    const sb = nonZero(1, 12);
    const f = getRandomInt(2, 4);
    const scaled = `${f}y = ${f * sm}x ${term(f * sb)}`;

    // Different slopes, same y-intercept: one solution at (0, b).
    const im1 = nonZero(2, 9);
    let im2 = im1;
    while (im2 === im1) im2 = nonZero(2, 9);
    const ib = nonZero(1, 12);

    // A horizontal or vertical line with a second line: one solution.
    const useVertical = Math.random() < 0.5;
    const hc = nonZero(1, 12);
    const hm = nonZero(2, 9);
    const hb = nonZero(1, 12);
    const vx = nonZero(1, 9);
    const vy = nonZero(1, 12);

    const sys = (e1: string, e2: string) => `$\\begin{aligned} & ${e1} \\\\ & ${e2} \\end{aligned}$`;
    const parallelText = sys(line(pm, pb1), line(pm, pb2));
    const sameText = sys(line(sm, sb), scaled);
    const interceptText = sys(line(im1, ib), line(im2, ib));
    const hvText = useVertical ? sys(`x = ${vx}`, `y = ${vy}`) : sys(`y = ${hc}`, line(hm, hb));

    const parallelWhy = askNone
      ? ''
      : `$${line(pm, pb1)}$ and $${line(pm, pb2)}$ have the same slope, $${pm}$, but different $y$-intercepts, $(0, ${pb1})$ and $(0, ${pb2})$, so the lines are parallel and the system has no solution, not infinitely many`;
    const sameWhy = askNone
      ? `dividing both sides of $${scaled}$ by $${f}$ gives $${line(sm, sb)}$, the same line as the first equation, so the system has infinitely many solutions, not no solution`
      : '';
    const interceptWhy = `$${line(im1, ib)}$ and $${line(im2, ib)}$ share the $y$-intercept $(0, ${ib})$ but have different slopes, $${im1}$ and $${im2}$, so the lines are not parallel and intersect at exactly one point, $(0, ${ib})$`;
    const hvWhy = useVertical
      ? `the vertical line $x = ${vx}$ and the horizontal line $y = ${vy}$ intersect at exactly one point, $(${vx}, ${vy})$`
      : `the horizontal line $y = ${hc}$ has slope $0$ and the line $${line(hm, hb)}$ has slope $${hm}$, so the lines are not parallel and intersect at exactly one point`;

    const optionsData = [
      { text: parallelText, isCorrect: askNone, reason: parallelWhy },
      { text: sameText, isCorrect: !askNone, reason: sameWhy },
      { text: interceptText, isCorrect: false, reason: interceptWhy },
      { text: hvText, isCorrect: false, reason: hvWhy }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const want = askNone ? 'no solution' : 'infinitely many solutions';
    const solution = askNone
      ? `A system of two linear equations has no solution when its graphs are distinct parallel lines, that is, lines with the same slope and different $y$-intercepts. In choice ${correctOption.letter}, both equations are in the form $y = mx + b$, where $m$ is the slope and $(0, b)$ is the $y$-intercept. The equations $${line(pm, pb1)}$ and $${line(pm, pb2)}$ both have slope $${pm}$, and their $y$-intercepts are $(0, ${pb1})$ and $(0, ${pb2})$, which are different. So the lines are parallel and never intersect, and the system has no solution.`
      : `A system of two linear equations has infinitely many solutions when both equations describe the same line. In choice ${correctOption.letter}, dividing both sides of $${scaled}$ by $${f}$ gives $${line(sm, sb)}$, which is the first equation. Since both equations describe the same line, every point on that line is a solution, and the system has infinitely many solutions.`;

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: `Which of the following systems of linear equations has ${want}?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

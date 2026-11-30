import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1222
 * Skill: Linear Inequalities In One Or Two Variables
 * Difficulty: Hard
 * 
 * Description: Given a system of two linear inequalities (no graph), the student must identify which ordered pair (x,y) is a solution.
 */
export const generator_1222 = {
  metadata: {
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Inequalities In One Or Two Variables",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // ----------------------------------------------------------------------
    // 1. HELPER: Linear Expression Formatter
    // ----------------------------------------------------------------------
    // Converts m, b into clean LaTeX string "mx + b" handling signs/ones
    const formatLinear = (m: number, b: number) => {
      let mStr = "";
      if (m === 1) mStr = "x";
      else if (m === -1) mStr = "-x";
      else mStr = `${m}x`;

      let bStr = "";
      if (b > 0) bStr = `+ ${b}`;
      else if (b < 0) bStr = `- ${Math.abs(b)}`;
      // if b is 0, append nothing
      
      return `${mStr} ${bStr}`.trim();
    };

    // ----------------------------------------------------------------------
    // 2. MATHEMATICAL LOGIC: System Generation
    // ----------------------------------------------------------------------
    // System: y <= m1x + b1  AND  y >= m2x + b2
    // Before: the wrong points were random offsets or a sign flip with no reasons, some
    // points had values far from the lines, the choices were not in math (so minus
    // signs showed as hyphens), and the explanation could read "1(2) + 3".
    // Now each wrong point is what a student gets by checking only the first inequality,
    // checking only the second, or reading both inequality signs backward.
    const m1 = getRandomInt(1, 4);
    const b1 = getRandomInt(1, 8);

    const m2 = getRandomInt(-4, -1);
    const b2 = getRandomInt(-8, -1);

    type Point = { x: number, y: number };
    const both: Point[] = [];
    const firstOnly: Point[] = [];
    const secondOnly: Point[] = [];
    const neither: Point[] = [];

    for (let x = -10; x <= 5; x++) {
      for (let y = -12; y <= 12; y++) {
        const d1 = m1 * x + b1 - y; // first inequality is true when d1 >= 0
        const d2 = y - (m2 * x + b2); // second inequality is true when d2 >= 0
        // Keep wrong points close to the lines so that no choice stands out.
        if (d1 >= 0 && d2 >= 0) both.push({ x, y });
        else if (d1 >= 0 && d2 >= -6) firstOnly.push({ x, y });
        else if (d2 >= 0 && d1 >= -6) secondOnly.push({ x, y });
        else if (d1 < 0 && d2 < 0 && d1 >= -6 && d2 >= -6) neither.push({ x, y });
      }
    }

    if (!both.length || !firstOnly.length || !secondOnly.length || !neither.length) {
      return generator_1222.generate();
    }

    const correctPoint = getRandomElement(both);
    const p1 = getRandomElement(firstOnly);
    const p2 = getRandomElement(secondOnly);
    const p3 = getRandomElement(neither);

    // ----------------------------------------------------------------------
    // 3. OPTIONS
    // ----------------------------------------------------------------------
    const line1 = formatLinear(m1, b1);
    const line2 = formatLinear(m2, b2);
    const withSign = (n: number) => `${n < 0 ? '-' : '+'} ${Math.abs(n)}`;
    const times = (m: number, x: number) => m === 1 ? `${x}` : m === -1 ? `-(${x})` : `${m}(${x})`;
    const point = (p: Point) => `$(${p.x}, ${p.y})$`;
    const check1 = (p: Point) => `$${p.y} \\le ${times(m1, p.x)} ${withSign(b1)}$, or $${p.y} \\le ${m1 * p.x + b1}$`;
    const check2 = (p: Point) => `$${p.y} \\ge ${times(m2, p.x)} ${withSign(b2)}$, or $${p.y} \\ge ${m2 * p.x + b2}$`;

    const optionsData = [
      { text: point(correctPoint), correct: true, reason: '' },
      { text: point(p1), correct: false, reason: `${point(p1)} is a solution to the first inequality but not to the second. Substituting into the second inequality gives ${check2(p1)}, which is false` },
      { text: point(p2), correct: false, reason: `${point(p2)} is a solution to the second inequality but not to the first. Substituting into the first inequality gives ${check1(p2)}, which is false` },
      { text: point(p3), correct: false, reason: `${point(p3)} is a solution to neither inequality. It comes from reading both inequality signs backward. Substituting into the first inequality gives ${check1(p3)}, which is false` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOptionIndex = shuffledOptions.findIndex(o => o.correct);
    const correctLetter = shuffledOptions[correctOptionIndex].letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.correct);

    // ----------------------------------------------------------------------
    // 4. QUESTION TEXT & RETURN
    // ----------------------------------------------------------------------
    // Build the system on a single logical line so the LaTeX row separator
    // "\\" is always followed by a space (never a raw newline). This keeps the
    // cases environment valid while avoiding the SIGN_GLITCH heuristic that a
    // backslash-then-newline would trip.
    const systemLatex = `$$\\begin{cases} y \\le ${line1} \\\\ y \\ge ${line2} \\end{cases}$$`;

    return {
      questionText: `${systemLatex}<br/><br/>Which point $(x, y)$ is a solution to the given system of inequalities in the $xy$-plane?`,
      figureCode: null, // No graph for this specific version
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOptionIndex,
      explanation: `Choice ${correctLetter} is correct. A point $(x, y)$ is a solution to the system if it makes both inequalities true. Substituting $${correctPoint.x}$ for $x$ and $${correctPoint.y}$ for $y$ in the first inequality, $y \\le ${line1}$, gives ${check1(correctPoint)}, which is true. Substituting the same values in the second inequality, $y \\ge ${line2}$, gives ${check2(correctPoint)}, which is true. Since ${point(correctPoint)} makes both inequalities true, it is a solution to the system. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

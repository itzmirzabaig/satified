import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1196
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [fraction coefficients n/d with n in [1,4], d in [2,5]; rhs in [5,10]]
 * - Difficulty factors: [Matching a table of (x,y) values to a linear equation with fraction coefficients]
 * - Question type: [Text -> Multiple Choice with table options]
 * - Figure generation: [NONE - tables live inside the options]
 *
 * REVIEW FIX: before, the wrong tables were the correct table with every
 * y-value moved up or down by a constant or every x-value moved by 1 (not real
 * slips), and every reason said only that the points do not satisfy the
 * equation. Each wrong table now comes from a real slip in solving for y, the
 * reason names the slip and shows a row that fails, and the equation sits
 * inside the sentence instead of running into "Which table".
 */

export const generator_1196 = {
  metadata: {
    id: "1196",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In Two Variable",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (x: number, y: number): number => y === 0 ? Math.abs(x) : gcd(y, x % y);
    // n/d in lowest terms as TeX (d > 0).
    const fracTex = (n: number, d: number): string => {
      const g = gcd(n, d) || 1;
      const rn = n / g, rd = d / g;
      if (rd === 1) return `${rn}`;
      return rn < 0 ? `-\\frac{${-rn}}{${rd}}` : `\\frac{${rn}}{${rd}}`;
    };
    // (n/d) times a variable, dropping a coefficient of 1.
    const coeffVar = (n: number, d: number, v: string): string => {
      const t = fracTex(n, d);
      return t === '1' ? v : `${t}${v}`;
    };

    type Pt = { x: number; y: number };
    type Slip = { pts: Pt[]; reason: string };

    let n1 = 1, d1 = 2, n2 = 3, d2 = 2, r = 8;
    let correctPts: Pt[] = [];
    let slips: Slip[] = [];

    for (let tries = 0; tries < 2000; tries++) {
      n1 = getRandomInt(1, 4); d1 = getRandomInt(2, 5);
      n2 = getRandomInt(1, 4); d2 = getRandomInt(2, 5);
      r = getRandomInt(5, 10);
      // Keep both coefficients true fractions, and different from each other.
      if (n1 % d1 === 0 || n2 % d2 === 0 || n1 * d2 === n2 * d1) continue;
      // Coefficients are shown in lowest terms.
      if (gcd(n1, d1) !== 1 || gcd(n2, d2) !== 1) continue;

      // Three x-values from 1 to 12 for which y = num(x)/den is a whole number.
      const tableFor = (num: (x: number) => number, den: number): Pt[] | null => {
        const pts: Pt[] = [];
        for (let x = 1; x <= 12; x++) {
          const y = num(x) / den;
          if (Number.isInteger(y) && y >= -12 && y <= 40) pts.push({ x, y });
        }
        if (pts.length < 3) return null;
        const start = getRandomInt(0, pts.length - 3);
        return pts.slice(start, start + 3);
      };

      const P = r * d1 * d2, Q = n1 * d2, S = n2 * d1; // y = (P - Qx) / S
      const good = tableFor(x => P - Q * x, S);
      if (!good) continue;

      const c1x = coeffVar(n1, d1, 'x');
      const c2 = fracTex(n2, d2);
      const inv = fracTex(d2, n2);
      const raw: { pts: Pt[] | null; why: string }[] = [
        { pts: tableFor(x => P + Q * x, S),
          why: `moving $${c1x}$ to the other side of the equation without changing its sign, which gives $y = ${inv === '1' ? '' : inv}\\left(${r} + ${c1x}\\right)$` },
        { pts: tableFor(x => n2 * (r * d1 - n1 * x), d1 * d2),
          why: `multiplying by $${c2}$, the coefficient of $y$, instead of dividing by it, which gives $y = ${c2}\\left(${r} - ${c1x}\\right)$` },
        { pts: tableFor(x => r * d1 - n1 * x, d1),
          why: `not dividing by $${c2}$, the coefficient of $y$, which gives $y = ${r} - ${c1x}$` },
        { pts: tableFor(x => r * d1 * d2 - n2 * d1 * x, n1 * d2),
          why: `swapping the coefficients of $x$ and $y$, which gives $${coeffVar(n2, d2, 'x')} + ${coeffVar(n1, d1, 'y')} = ${r}$` }
      ];

      const onLine = (p: Pt) => Q * p.x + S * p.y === P;
      const seen = new Set([JSON.stringify(good)]);
      const ok: Slip[] = [];
      for (const s of shuffle(raw)) {
        if (!s.pts || s.pts.some(onLine)) continue;
        const key = JSON.stringify(s.pts);
        if (seen.has(key)) continue;
        seen.add(key);
        // Show one row that fails: the value of the expression at that row.
        const p = s.pts[0];
        const got = fracTex(Q * p.x + S * p.y, d1 * d2);
        ok.push({
          pts: s.pts,
          reason: `the values in this table come from ${s.why}; for example, when $x = ${p.x}$ and $y = ${p.y}$, the value of $${c1x} + ${coeffVar(n2, d2, 'y')}$ is $${got}$, not $${r}$`
        });
        if (ok.length === 3) break;
      }
      if (ok.length < 3) continue;

      correctPts = good;
      slips = ok;
      break;
    }

    // Guaranteed fallback (in case no draw qualifies).
    if (slips.length < 3) {
      n1 = 1; d1 = 2; n2 = 3; d2 = 2; r = 9;
      correctPts = [{ x: 3, y: 5 }, { x: 6, y: 4 }, { x: 9, y: 3 }];
      slips = [
        { pts: [{ x: 3, y: 7 }, { x: 6, y: 8 }, { x: 9, y: 9 }], reason: `the values in this table come from moving $\\frac{1}{2}x$ to the other side of the equation without changing its sign; for example, when $x = 3$ and $y = 7$, the value of $\\frac{1}{2}x + \\frac{3}{2}y$ is $12$, not $9$` },
        { pts: [{ x: 2, y: 8 }, { x: 4, y: 7 }, { x: 6, y: 6 }], reason: `the values in this table come from not dividing by $\\frac{3}{2}$, the coefficient of $y$; for example, when $x = 2$ and $y = 8$, the value of $\\frac{1}{2}x + \\frac{3}{2}y$ is $13$, not $9$` },
        { pts: [{ x: 1, y: 15 }, { x: 2, y: 12 }, { x: 3, y: 9 }], reason: `the values in this table come from swapping the coefficients of $x$ and $y$; for example, when $x = 1$ and $y = 15$, the value of $\\frac{1}{2}x + \\frac{3}{2}y$ is $23$, not $9$` }
      ];
    }

    const buildTable = (pts: Pt[]): string => {
      const cell = 'border: 1px solid currentColor; padding: 8px 16px; text-align: center;';
      const rows = pts.map(p => `<tr><td style="${cell}">${p.x}</td><td style="${cell}">${p.y}</td></tr>`).join('');
      return `<table style="border-collapse: collapse; margin: 10px auto; text-align: center;"><thead><tr><th style="border: 1px solid currentColor; padding: 8px 16px; font-weight: bold;">x</th><th style="border: 1px solid currentColor; padding: 8px 16px; font-weight: bold;">y</th></tr></thead><tbody>${rows}</tbody></table>`;
    };

    const optionsData = [
      { table: buildTable(correctPts), isCorrect: true, reason: '' },
      ...slips.map(s => ({ table: buildTable(s.pts), isCorrect: false, reason: s.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const c1x = coeffVar(n1, d1, 'x');
    const c2y = coeffVar(n2, d2, 'y');
    const inv = fracTex(d2, n2);
    const work = correctPts.map(p =>
      `substituting $x = ${p.x}$ gives $y = ${inv}\\left(${r} - ${fracTex(n1 * p.x, d1)}\\right) = ${p.y}$`);

    return {
      questionText: `Which table gives three values of $x$ and their corresponding values of $y$ for the equation $${c1x} + ${c2y} = ${r}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => o.table),
      correctAnswer: correctOption.table,
      explanation: `Choice ${correctOption.letter} is correct. Subtracting $${c1x}$ from both sides of the equation gives $${c2y} = ${r} - ${c1x}$. Multiplying both sides by $${inv}$ gives $y = ${inv}\\left(${r} - ${c1x}\\right)$. In this equation, ${work[0]}, ${work[1]}, and ${work[2]}. These are the values in the table of choice ${correctOption.letter}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

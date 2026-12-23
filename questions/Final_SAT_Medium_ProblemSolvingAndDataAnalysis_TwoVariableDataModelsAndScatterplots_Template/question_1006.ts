import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1006
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [x: 1-4, y varies by table]
 * - Difficulty factors: [Identifying nonlinear relationship in tables]
 * - Distractor patterns: [Three linear tables (constant difference), one nonlinear]
 * - Question type: [Table Options -> Multiple Choice Text]
 * - Figure generation: [null - tables live inside the options]
 *
 * correctAnswer is the numeric index of the correct (shuffled) option, since each
 * option's text embeds an HTML table. Captions are assigned by shuffled position.
 *
 * REVIEW FIX (Q1469): the nonlinear table was always a doubling table and every linear
 * table always increased; the wrong choices had no reasons of their own ("every other
 * table increases by the same fixed amount"); the explanation never showed the
 * unequal differences. Now the nonlinear table doubles, triples, or follows x squared
 * plus a constant; one linear table decreases; each wrong choice names its values and
 * constant change; the explanation lists the differences of the nonlinear table.
 * Table headers use italic x and y.
 */

export const generator_1006 = {
  metadata: {
    id: "1006",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Two Variable Data Models And Scatterplots",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const buildTable = (ys: number[]): string => {
      const cell = 'border: 1px solid currentColor; padding: 8px;';
      const head = [1, 2, 3, 4].map(x => `<th style="${cell}">${x}</th>`).join('');
      const body = ys.map(y => `<td style="${cell}">${y}</td>`).join('');
      return (
        `<table style="border-collapse: collapse; margin: 8px 0;">` +
        `<thead><tr><th style="${cell}"><i>x</i></th>${head}</tr></thead>` +
        `<tbody><tr><td style="${cell}"><i>y</i></td>${body}</tr></tbody>` +
        `</table>`
      );
    };
    const list = (ys: number[]) => `${ys.slice(0, -1).join(', ')}, and ${ys[ys.length - 1]}`;

    // Three linear tables: two increasing, one decreasing (constant first difference).
    const linear: { ys: number[]; d: number }[] = [];
    const dA = getRandomInt(3, 5);
    const sA = getRandomInt(6, 10);
    linear.push({ ys: [0, 1, 2, 3].map(k => sA + k * dA), d: dA });
    const dB = -getRandomInt(3, 5);
    const sB = getRandomInt(20, 30);
    linear.push({ ys: [0, 1, 2, 3].map(k => sB + k * dB), d: dB });
    const dC = getRandomInt(4, 7);
    const sC = getRandomInt(2, 6);
    linear.push({ ys: [0, 1, 2, 3].map(k => sC + k * dC), d: dC });

    // One nonlinear table.
    const kind = getRandomElement(['double', 'triple', 'square'] as const);
    let ysN: number[];
    let why: string;
    if (kind === 'double') {
      const s = getRandomInt(3, 8);
      ysN = [1, 2, 4, 8].map(m => s * m);
      why = 'each $y$-value is $2$ times the one before it';
    } else if (kind === 'triple') {
      const s = getRandomInt(1, 3);
      ysN = [1, 3, 9, 27].map(m => s * m);
      why = 'each $y$-value is $3$ times the one before it';
    } else {
      const c = getRandomInt(1, 6);
      ysN = [1, 2, 3, 4].map(x => x * x + c);
      why = `each $y$-value is $x^2 + ${c}$`;
    }
    const diffsN = [ysN[1] - ysN[0], ysN[2] - ysN[1], ysN[3] - ysN[2]];

    const tables = [
      ...linear.map(t => ({
        ys: t.ys,
        isCorrect: false,
        reason: `its $y$-values, ${list(t.ys)}, ${t.d > 0 ? 'increase' : 'decrease'} by $${Math.abs(t.d)}$ each time $x$ increases by $1$, a constant change, so the relationship is linear`
      })),
      { ys: ysN, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(tables).map((opt, index) => {
      const letter = String.fromCharCode(65 + index);
      return { ...opt, letter, text: `Table ${letter}<br/>${buildTable(opt.ys)}` };
    });

    const correctIndex = shuffledOptions.findIndex(o => o.isCorrect);
    const correctOption = shuffledOptions[correctIndex];
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText:
        "In which of the following tables is the relationship between the values of $x$ and their corresponding $y$-values nonlinear?",
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctIndex,
      explanation:
        `Choice ${correctOption.letter} is correct. A relationship is linear when the $y$-values change by the same amount each time $x$ increases by $1$. ` +
        `In Table ${correctOption.letter}, the $y$-values are ${list(ysN)}, so they increase by $${diffsN[0]}$, then $${diffsN[1]}$, then $${diffsN[2]}$. ` +
        `These changes are not equal (${why}), so the relationship is nonlinear. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

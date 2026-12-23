import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 918
 * 
 * ANALYSIS:
 * - Skill: Measures of Center and Spread (Effect of shifting data)
 * - Issue Fixed: The graph was "clustered and unreadable" because it tried to plot both Set A and the far-away Set B on one axis.
 *   Standard SAT format for this question shows Set A and describes Set B.
 * - Fix: Plot only Data Set A so the axis is legible.
 */

export const generator_918 = {
  metadata: {
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "One-variable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the explanation used markdown (**Median:**), line breaks,
    // a hyphen for minus in plain text and italic "Max_A" in math; it gave no
    // reason for any wrong choice; the stem began "Data set A has values and
    // is represented"; the dot plot always had the same shape; and data set B
    // was always made by adding, so the answer was always "greater, equal".
    // Now the dot plot has random counts, data set B is made by adding or by
    // subtracting a number, the explanation finds the actual median and range
    // in plain typeset sentences, and each wrong choice names its slip.
    const ordinal = (k: number) => {
      const s = k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({ 1: 'st', 2: 'nd', 3: 'rd' } as Record<number, string>)[k % 10] || 'th';
      return `${k}${s}`;
    };
    const fmt = (x: number) => (Number.isInteger(x) ? `${x}` : x.toFixed(1));

    // STEP 1: Data set A: counts 0 to 3 at five to seven consecutive values, with the
    // end values present so the range is the full span.
    const base = getRandomInt(10, 30);
    const span = getRandomInt(4, 6); // the range of data set A
    let counts: number[] = [];
    let n = 0;
    do {
      counts = Array.from({ length: span + 1 }, () => getRandomInt(0, 3));
      counts[0] = Math.max(counts[0], 1);
      counts[span] = Math.max(counts[span], 1);
      n = counts.reduce((a, b) => a + b, 0);
    } while (n < 8 || n > 13);
    const valuesA: number[] = [];
    counts.forEach((c, i) => { for (let k = 0; k < c; k++) valuesA.push(base + i); });

    const subtract = Math.random() < 0.5;
    const shift = subtract ? getRandomInt(3, 9) : getRandomInt(20, 50);
    const signed = subtract ? -shift : shift;

    // STEP 2: Stats
    const medianA = n % 2 === 1
      ? valuesA[(n - 1) / 2]
      : (valuesA[n / 2 - 1] + valuesA[n / 2]) / 2;
    const minA = valuesA[0];
    const maxA = valuesA[n - 1];
    const rangeA = maxA - minA;
    const medianB = medianA + signed;

    // STEP 3: Dot plot of data set A.
    const xMin = base - 1;
    const xMax = base + span + 1;
    const width = 400;
    const height = 200;
    const padding = 40;
    const mapX = (val: number) => padding + ((val - xMin) / (xMax - xMin)) * (width - 2 * padding);
    const dotRadius = 6;
    const dotSpacing = 16;
    const groundY = height - 50;

    let dotsSVG = '';
    counts.forEach((c, i) => {
      const cx = mapX(base + i);
      for (let k = 0; k < c; k++) {
        const cy = groundY - dotRadius - 2 - k * dotSpacing;
        dotsSVG += `<circle cx="${cx.toFixed(1)}" cy="${cy}" r="${dotRadius}" fill="currentColor" />`;
      }
    });

    let axisSVG = `<line x1="${padding}" y1="${groundY}" x2="${width - padding}" y2="${groundY}" stroke="currentColor" stroke-width="2"/>`;
    for (let x = xMin; x <= xMax; x++) {
      const cx = mapX(x).toFixed(1);
      axisSVG += `<line x1="${cx}" y1="${groundY}" x2="${cx}" y2="${groundY + 5}" stroke="currentColor" stroke-width="2"/>`;
      axisSVG += `<text x="${cx}" y="${groundY + 20}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
    }

    const svgContent = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${width} ${height}" style="width:100%;height:auto;display:block;font-family:sans-serif;" xmlns="http://www.w3.org/2000/svg"><text x="${width / 2}" y="30" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">Data Set A</text>${axisSVG}${dotsSVG}</svg></div>`;

    // STEP 4: Options, each with its own reason.
    const dir = subtract ? 'less' : 'greater';
    const moves = subtract ? `subtracting $${shift}$ from` : `adding $${shift}$ to`;
    const optionsData = [
      {
        text: `The median of data set B is ${dir} than the median of data set A, and the range of data set B is equal to the range of data set A.`,
        isCorrect: true,
        reason: ''
      },
      {
        text: `The median of data set B is ${dir} than the median of data set A, and the range of data set B is ${dir} than the range of data set A.`,
        isCorrect: false,
        reason: `the range does not change; ${moves} every value moves the maximum and the minimum by the same amount, so their difference stays $${rangeA}$`
      },
      {
        text: `The median of data set B is equal to the median of data set A, and the range of data set B is equal to the range of data set A.`,
        isCorrect: false,
        reason: `the median does change; ${moves} every value moves the middle value too, so the median goes from $${fmt(medianA)}$ to $${fmt(medianB)}$`
      },
      {
        text: `The median of data set B is equal to the median of data set A, and the range of data set B is ${dir} than the range of data set A.`,
        isCorrect: false,
        reason: `it has both parts backward; the median goes from $${fmt(medianA)}$ to $${fmt(medianB)}$, while the range stays $${rangeA}$`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    let medianWork = '';
    if (n % 2 === 1) {
      medianWork = `Data set A has $${n}$ values, so its median is the ${ordinal((n + 1) / 2)} value in order, which is $${fmt(medianA)}$.`;
    } else {
      const lo = valuesA[n / 2 - 1], hi = valuesA[n / 2];
      medianWork = lo === hi
        ? `Data set A has $${n}$ values, so its median is the mean of the ${ordinal(n / 2)} and ${ordinal(n / 2 + 1)} values in order. Both are $${lo}$, so the median is $${fmt(medianA)}$.`
        : `Data set A has $${n}$ values, so its median is the mean of the ${ordinal(n / 2)} and ${ordinal(n / 2 + 1)} values in order, which are $${lo}$ and $${hi}$. The median is $\\frac{${lo} + ${hi}}{2} = ${fmt(medianA)}$.`;
    }
    const op = subtract ? '-' : '+';

    return {
      questionText: `The dot plot shows the values in data set A. Data set B is created by ${subtract ? `subtracting ${shift} from` : `adding ${shift} to`} each value in data set A. Which of the following correctly compares the medians and the ranges of data sets A and B?`,
      figureCode: svgContent,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${medianWork} Since data set B is created by ${moves} each value, every value in order, including the middle, changes by $${shift}$. So the median of data set B is $${fmt(medianA)} ${op} ${shift} = ${fmt(medianB)}$, which is ${dir} than $${fmt(medianA)}$. The range of data set A is its maximum minus its minimum, $${maxA} - ${minA} = ${rangeA}$. The maximum of data set B is $${maxA} ${op} ${shift} = ${maxA + signed}$ and its minimum is $${minA} ${op} ${shift} = ${minA + signed}$, so its range is $${maxA + signed} - ${minA + signed} = ${rangeA}$, which is equal to the range of data set A. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

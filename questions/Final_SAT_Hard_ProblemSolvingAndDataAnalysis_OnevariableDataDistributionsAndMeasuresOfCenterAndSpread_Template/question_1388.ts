import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1388
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [5 consecutive values starting at 15-35, each with 1-5 dots; constant 40-70 or factor 2-3]
 * - Difficulty factors: [Effect of adding a constant (or multiplying) on the median and the range]
 * - Distractor patterns: [Student thinks the range changes when a constant is added, or that the median stays]
 * - Constraints: [Adding shifts the median by the constant and leaves the range; multiplying scales both]
 * - Question type: [Figure -> Multiple Choice Text]
 *
 * Review fix: every value appeared exactly once, so the dot plot was just five single dots and the
 * stem also listed the values ("Data Set A: 18, 19, 20, 21, 22."); the choices were clipped
 * fragments ("Median B greater, ranges equal."); no wrong choice had a reason; the explanation wrote
 * "max - min" in plain text; the answer was the same choice every draw. Now the dot plot has
 * stacks of 1 to 5 dots, the stem reads like the SAT question, the choices are full sentences with
 * reasons, and data set B is made by adding a constant or by multiplying by 2 or 3.
 */

const fmt = (x: number): string => (Number.isInteger(x) ? String(x) : x.toFixed(1));

export const generator_1388 = {
  metadata: {
    id: "1388",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const start = getRandomInt(15, 35);
    const values = [0, 1, 2, 3, 4].map(i => start + i);
    let freqs: number[] = [];
    do {
      freqs = values.map(() => getRandomInt(1, 5));
    } while (freqs.every(f => f === freqs[0])); // avoid a flat plot

    const sorted: number[] = [];
    values.forEach((v, i) => { for (let j = 0; j < freqs[i]; j++) sorted.push(v); });
    const n = sorted.length;
    const medianA = n % 2 === 1 ? sorted[(n - 1) / 2] : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
    const minA = values[0];
    const maxA = values[4];
    const rangeA = maxA - minA;

    const multiply = Math.random() < 0.35;
    const k = multiply ? getRandomInt(2, 3) : getRandomInt(40, 70);
    const tf = (x: number) => (multiply ? x * k : x + k);
    const medianB = tf(medianA);
    const minB = tf(minA);
    const maxB = tf(maxA);
    const rangeB = maxB - minB;
    const opText = multiply ? `multiplying each of the values in data set A by ${k}` : `adding ${k} to each of the values in data set A`;

    // Dot plot of data set A, drawn to scale: one tick per whole number, stacked dots.
    const W = 420, H = 190, P = 30;
    const xmin = start - 1, xmax = start + 5;
    const mx = (x: number) => P + ((x - xmin) / (xmax - xmin)) * (W - 2 * P);
    const axisY = H - 32;
    const r = 7, gap = 17;
    let s = '';
    s += `<text x="${W / 2}" y="18" text-anchor="middle" font-size="13" fill="currentColor">Data set A</text>`;
    s += `<line x1="${P - 10}" y1="${axisY}" x2="${W - P + 10}" y2="${axisY}" stroke="currentColor" stroke-width="1.5"/>`;
    for (let x = xmin; x <= xmax; x++) {
      s += `<line x1="${mx(x)}" y1="${axisY}" x2="${mx(x)}" y2="${axisY + 5}" stroke="currentColor" stroke-width="1"/>`;
      s += `<text x="${mx(x)}" y="${axisY + 20}" text-anchor="middle" font-size="13" fill="currentColor">${x}</text>`;
    }
    values.forEach((v, i) => {
      for (let j = 0; j < freqs[i]; j++) {
        s += `<circle cx="${mx(v)}" cy="${axisY - 11 - j * gap}" r="${r}" fill="currentColor"/>`;
      }
    });
    const figure = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${s}</svg></div>`;

    const rangeStep = multiply
      ? `The smallest value becomes $${minA} \\times ${k} = ${minB}$ and the largest becomes $${maxA} \\times ${k} = ${maxB}$, so the range of data set B is $${maxB} - ${minB} = ${rangeB}$, which is greater than the range of data set A, $${maxA} - ${minA} = ${rangeA}$.`
      : `The smallest value becomes $${minA} + ${k} = ${minB}$ and the largest becomes $${maxA} + ${k} = ${maxB}$, so the range of data set B is $${maxB} - ${minB} = ${rangeB}$, the same as the range of data set A, $${maxA} - ${minA} = ${rangeA}$.`;

    const medianChange = `the median increases from ${fmt(medianA)} to ${fmt(medianB)}`;
    const rangeFact = multiply
      ? `the range increases from ${rangeA} to ${rangeB}, because the distance between the smallest and largest values is also multiplied by ${k}`
      : `the range stays ${rangeA}, because the smallest and largest values both increase by ${k}`;

    const optionsData = [
      {
        text: "The medians are equal, and the ranges are equal.",
        isCorrect: false,
        reason: multiply
          ? `both measures change: ${medianChange}, and ${rangeFact}`
          : `the medians are not equal: ${medianChange}, since every value, including the middle one, increases by ${k}`
      },
      {
        text: "The medians are equal, and the range of data set B is greater than the range of data set A.",
        isCorrect: false,
        reason: multiply
          ? `the medians are not equal: ${medianChange}`
          : `this reverses the two effects: ${medianChange}, while ${rangeFact}`
      },
      {
        text: "The median of data set B is greater than the median of data set A, and the ranges are equal.",
        isCorrect: !multiply,
        reason: multiply ? `the ranges are not equal: ${rangeFact}` : ''
      },
      {
        text: "The median of data set B is greater than the median of data set A, and the range of data set B is greater than the range of data set A.",
        isCorrect: multiply,
        reason: multiply ? '' : `the range does not increase: ${rangeFact}`
      }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const medianWhere = n % 2 === 1
      ? `so the median is the value in position ${(n + 1) / 2} in order, which is ${fmt(medianA)}`
      : `so the median is the mean of the values in positions ${n / 2} and ${n / 2 + 1} in order, which is ${fmt(medianA)}`;

    return {
      questionText: `The dot plot represents the values in data set A. Data set B is created by ${opText}. Which of the following correctly compares the medians and the ranges of data sets A and B?`,
      figureCode: figure,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The dot plot shows ${n} values, ${medianWhere}. ${multiply ? `Multiplying every value by ${k} keeps the order of the values, so the median of data set B is $${fmt(medianA)} \\times ${k} = ${fmt(medianB)}$.` : `Adding ${k} to every value keeps the order of the values, so the median of data set B is $${fmt(medianA)} + ${k} = ${fmt(medianB)}$.`} ${rangeStep} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

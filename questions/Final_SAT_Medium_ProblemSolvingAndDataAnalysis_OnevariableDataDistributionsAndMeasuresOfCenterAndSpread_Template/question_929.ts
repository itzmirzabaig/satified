import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 929
 *
 * ANALYSIS:
 * - Skill: Data Distributions (Standard Deviation)
 * - Issue Fixed: "Clustered/unreadable graph".
 *   - Previous issue: Plotting two widely separated clusters on one long axis made dots tiny.
 *   - Fix: Use two separate stacked axes with identical scaling factors to show the distributions clearly while preserving relative spread.
 */

// Review fix: before, the stem said "dot plots above", the explanation was a
// numbered list with *markdown* and line breaks, the wrong choices had no
// reasons, Class B brought in 15 to 36 glue sticks per student (and Class A's
// axis began at -1), Class B was drawn in a fixed blue, and the answer was
// always "equal". Now both plots share one believable axis drawn in
// currentColor, the answer is "equal" (one plot is the other moved over) or
// one class is greater (same pattern, values twice as far apart), and each
// wrong choice has a reason naming its values.

export const generator_929 = {
  metadata: {
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "One-variable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const pattern = getRandomElement([[1, 3, 5, 3, 1], [2, 3, 4, 3, 2], [1, 4, 5, 4, 1], [2, 4, 6, 4, 2], [1, 2, 4, 2, 1]]);
    const n = pattern.reduce((a, b) => a + b, 0);
    const mode = getRandomElement(['equal', 'wider'] as const);
    const narrowIsA = getRandomElement([true, false]);

    // Values for the two classes (5 distinct values each, same frequencies).
    let narrowValues: number[];
    let otherValues: number[];
    let shift = 0;
    if (mode === 'equal') {
      const s = getRandomInt(1, 4);
      shift = getRandomInt(2, 5);
      narrowValues = [0, 1, 2, 3, 4].map(i => s + i);
      otherValues = narrowValues.map(v => v + shift);
    } else {
      const s = getRandomInt(2, 5);
      const c = s + 2 + getRandomInt(0, 3);
      narrowValues = [0, 1, 2, 3, 4].map(i => s + i);
      otherValues = [-4, -2, 0, 2, 4].map(o => c + o);
    }
    const valuesA = narrowIsA ? narrowValues : otherValues;
    const valuesB = narrowIsA ? otherValues : narrowValues;
    const expand = (vals: number[]) => vals.flatMap((v, i) => Array(pattern[i]).fill(v));
    const dataA = expand(valuesA);
    const dataB = expand(valuesB);

    // SVG: two stacked dot plots on the same number line scale.
    const width = 400;
    const plotHeight = 165;
    const padding = 30;
    const xMin = Math.max(0, Math.min(...dataA, ...dataB) - 1); // no negative counts on the axis
    const xMax = Math.max(...dataA, ...dataB) + 1;
    const mapX = (val: number) => padding + ((val - xMin) / (xMax - xMin)) * (width - 2 * padding);

    const plot = (data: number[], label: string, yOffset: number) => {
      const axisY = yOffset + 112;
      let s = `<text x="${width / 2}" y="${yOffset + 18}" text-anchor="middle" font-size="14" font-weight="bold" fill="currentColor">${label}</text>`;
      s += `<line x1="${padding}" y1="${axisY}" x2="${width - padding}" y2="${axisY}" stroke="currentColor" stroke-width="1.5"/>`;
      for (let x = xMin; x <= xMax; x++) {
        const cx = mapX(x);
        s += `<line x1="${cx}" y1="${axisY}" x2="${cx}" y2="${axisY + 5}" stroke="currentColor" stroke-width="1"/>`;
        s += `<text x="${cx}" y="${axisY + 19}" text-anchor="middle" font-size="12" fill="currentColor">${x}</text>`;
      }
      s += `<text x="${width / 2}" y="${axisY + 38}" text-anchor="middle" font-size="12" fill="currentColor">Number of glue sticks</text>`;
      const counts: Record<number, number> = {};
      data.forEach(val => {
        counts[val] = (counts[val] || 0) + 1;
        const cy = axisY - 2 - counts[val] * 12;
        s += `<circle cx="${mapX(val)}" cy="${cy}" r="5" fill="currentColor" stroke="none" />`;
      });
      return s;
    };

    const svgContent = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${width} ${plotHeight * 2}" style="width: 100%; height: auto; display: block; color: inherit; font-family: sans-serif;">${plot(dataA, 'Class A', 0)}${plot(dataB, 'Class B', plotHeight)}</svg></div>`;

    const textA = `The standard deviation of the number of glue sticks brought in by Class A is greater.`;
    const textB = `The standard deviation of the number of glue sticks brought in by Class B is greater.`;
    const textEq = `The standard deviations are equal.`;
    const textCannot = `The relationship cannot be determined from the information given.`;
    const cannotReason = `the dot plots show every student's number of glue sticks, so the spread of the two data sets can be compared directly`;

    const range = (v: number[]) => `${v[0]} to ${v[4]}`;
    const meanA = valuesA[2];
    const meanB = valuesB[2];
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let solution: string;

    if (mode === 'equal') {
      const low = narrowIsA ? 'A' : 'B';
      const high = narrowIsA ? 'B' : 'A';
      const reasonFor = (cls: string) => cls === high
        ? `Class ${high}'s values, ${range(otherValues)}, are larger than Class ${low}'s, ${range(narrowValues)}, but larger values do not mean more spread, since each Class ${high} value is just ${shift} more than a Class ${low} value`
        : `Class ${low}'s dot plot has the same shape as Class ${high}'s, so its values are no more spread out; each Class ${high} value is ${shift} more than a Class ${low} value`;
      optionsData = [
        { text: textA, isCorrect: false, reason: reasonFor('A') },
        { text: textB, isCorrect: false, reason: reasonFor('B') },
        { text: textEq, isCorrect: true, reason: '' },
        { text: textCannot, isCorrect: false, reason: cannotReason }
      ];
      solution = `Standard deviation measures how spread out the data values are from their mean. Each class has ${n} students, and the two dot plots have the same pattern of dots. Class ${high}'s dot plot is Class ${low}'s dot plot moved ${shift} to the right: each Class ${high} value is ${shift} more than a matching Class ${low} value, so Class ${high}'s mean, ${high === 'A' ? meanA : meanB}, is ${shift} more than Class ${low}'s mean, ${low === 'A' ? meanA : meanB}. Adding the same number to every value raises the mean by that number but does not change how far any value is from the mean, so the standard deviations are equal.`;
    } else {
      const narrow = narrowIsA ? 'A' : 'B';
      const wide = narrowIsA ? 'B' : 'A';
      const cW = otherValues[2];
      const cN = narrowValues[2];
      optionsData = [
        { text: textA, isCorrect: wide === 'A', reason: wide === 'A' ? '' : `Class A's values, ${range(narrowValues)}, are at most 2 from their mean of ${cN}, while Class B's values, ${range(otherValues)}, are up to 4 from their mean of ${cW}, so Class A's data are less spread out` },
        { text: textB, isCorrect: wide === 'B', reason: wide === 'B' ? '' : `Class B's values, ${range(narrowValues)}, are at most 2 from their mean of ${cN}, while Class A's values, ${range(otherValues)}, are up to 4 from their mean of ${cW}, so Class B's data are less spread out` },
        { text: textEq, isCorrect: false, reason: `the two classes have the same number of students and the same pattern of dots, but Class ${wide}'s values are 2 apart instead of 1 apart, so they are twice as far from their mean and the spreads are not equal` },
        { text: textCannot, isCorrect: false, reason: cannotReason }
      ];
      solution = `Standard deviation measures how spread out the data values are from their mean. Each class has ${n} students, and both dot plots have the same pattern of dots, ${cN === cW ? `both centered at the same mean, ${cN}` : `centered at the mean (${cN} for Class ${narrow} and ${cW} for Class ${wide})`}. Class ${narrow}'s values, ${narrowValues.join(', ')}, are 1 apart, so they are at most 2 from the mean. Class ${wide}'s values, ${otherValues.join(', ')}, are 2 apart, so each is twice as far from its mean as the matching Class ${narrow} value, up to 4 away. Class ${wide}'s data are more spread out, so the standard deviation for Class ${wide} is greater.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);
    const distractorSentences = incorrectOptions
      .map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`)
      .join(' ');

    return {
      questionText: `The dot plots show the number of glue sticks brought in by each of the ${n} students in Class A and each of the ${n} students in Class B. Which of the following statements about the standard deviations of the numbers of glue sticks brought in by the students in the two classes is true?`,
      figureCode: svgContent,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${distractorSentences}`
    };
  }
};

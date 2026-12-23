import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 913
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [passenger numbers: 18-95 million, 9 airports]
 * - Difficulty factors: [Finding median of two different years, calculating difference]
 * - Distractor patterns: [Mean instead of median, wrong year comparison]
 * - Constraints: [Must have 9 values, median is 5th value]
 * - Question type: [Table→Fill in the blank]
 * - Figure generation: [HTML Table]
 */

export const generator_913 = {
  metadata: {
    id: "913",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Onevariable Data Distributions And Measures Of Center And Spread",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // FIXED: before, the table named the real top nine tourist countries
    // (France, United States, ...) but gave them randomly jittered arrival
    // counts, so every draw stated false real-world facts (and could even
    // list Russia above the United Kingdom as a "top" destination). The stem
    // also said "table above" and the explanation did not open with the
    // answer. Now nine generic airports with random passenger counts, random
    // consecutive years, "The table shows", and an explanation that starts
    // "The correct answer is".
    const names = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    // Skip 2019 to 2021: air travel collapsed in 2020, so growth there would be implausible.
    const year1 = getRandomElement([2014, 2015, 2016, 2017, 2018, 2022, 2023, 2024]);
    const year2 = year1 + 1;

    let data1: number[] = [];
    let data2: number[] = [];
    let sorted1: number[] = [];
    let sorted2: number[] = [];
    let median1 = 0;
    let median2 = 0;
    let diffTenths = 0;
    let tries = 0;
    do {
      // Passenger counts in tenths of a million, distinct within each year
      // so the ordered lists are unambiguous.
      const t1 = new Set<number>();
      while (t1.size < 9) t1.add(getRandomInt(180, 900));
      const tenths1 = shuffle([...t1]);
      // Each airport changes by -2.0 to +5.0 million (mostly growth).
      const tenths2 = tenths1.map((v) => v + getRandomInt(-20, 50));
      data1 = tenths1.map((v) => v / 10);
      data2 = tenths2.map((v) => v / 10);
      const s1 = [...tenths1].sort((a, b) => a - b);
      const s2 = [...tenths2].sort((a, b) => a - b);
      sorted1 = s1.map((v) => v / 10);
      sorted2 = s2.map((v) => v / 10);
      median1 = s1[4] / 10;
      median2 = s2[4] / 10;
      diffTenths = s2[4] - s1[4];
      tries++;
    } while (
      tries < 500 &&
      (diffTenths <= 0 || new Set(data2).size < 9)
    );

    const difference = (diffTenths / 10).toFixed(1);

    const cell = 'border: 1px solid currentColor; padding: 8px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
      <thead>
        <tr>
          <th style="${cell}">Airport</th>
          <th style="${cell}">${year1}</th>
          <th style="${cell}">${year2}</th>
        </tr>
      </thead>
      <tbody>
        ${names.map((name, i) => `
        <tr>
          <td style="${cell}">${name}</td>
          <td style="${cell} text-align: center;">${data1[i].toFixed(1)}</td>
          <td style="${cell} text-align: center;">${data2[i].toFixed(1)}</td>
        </tr>`).join('')}
      </tbody>
    </table>`;

    const list = (arr: number[]) => arr.map((v) => `$${v.toFixed(1)}$`).join(', ');

    return {
      questionText: `The table shows the number of passengers, in millions, rounded to the nearest tenth of a million, who traveled through each of nine airports in a country in ${year1} and in ${year2}. Based on the table, how much greater, in millions, was the median number of passengers for these nine airports in ${year2} than the median number in ${year1}?`,
      figureCode: tableCode,
      options: [],
      correctAnswer: difference,
      explanation: `The correct answer is ${difference}. The median of nine values is the 5th value when the values are listed from least to greatest. For ${year1}, the ordered values are ${list(sorted1)}, so the median is $${median1.toFixed(1)}$ million. For ${year2}, the ordered values are ${list(sorted2)}, so the median is $${median2.toFixed(1)}$ million. The difference is $${median2.toFixed(1)} - ${median1.toFixed(1)} = ${difference}$ million passengers.`
    };
  }
};

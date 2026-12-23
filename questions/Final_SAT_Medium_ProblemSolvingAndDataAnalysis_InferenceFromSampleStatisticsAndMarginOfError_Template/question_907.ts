import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 907
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [sample size: 400 (triple-digit), female A: 202, female B: 20, male A: 34, male B: 144, total pop: 6,000]
 * - Difficulty factors: [Table interpretation, stratified sample scaling, total calculation across categories]
 * - Distractor patterns: [Calculation errors, using wrong denominator, forgetting to multiply by total]
 * - Constraints: [Must sum correct category across genders, then scale: (sample_count/sample_size) * total_pop]
 * - Question type: [Table→Fill in the blank]
 * - Figure generation: [HTML Table - must preserve table structure]
 */

export const generator_907 = {
  metadata: {
    id: "907",
    assessment: "SAT",
    test: "Math",
    domain: "Problem Solving And Data Analysis",
    skill: "Inference From Sample Statistics And Margin Of Error",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1378): the stem never gave the number of voters in the town, so it could not be
    // answered; it said "table below" with a missing space after it; the answer was rounded with
    // Math.round but shown as exact; one context read "for ballot measure"; the explanation left
    // fractions and numbers outside math; and it always asked for the majority candidate, with
    // women always leaning toward that candidate. Now the town total is stated and is a whole
    // multiple of the sample size, so the estimate is exact; the asked candidate and the leaning
    // gender vary; and every step is typeset.
    const sampleSize = getRandomElement([200, 250, 300, 400, 500]);
    const scale = getRandomInt(8, 25); // town voters per sampled voter
    const totalPopulation = sampleSize * scale;
    const races = [
      { a: "Candidate A", b: "Candidate B", office: "mayor" },
      { a: "Candidate X", b: "Candidate Y", office: "town council president" },
      { a: "Candidate P", b: "Candidate Q", office: "a seat on the school board" }
    ];
    const race = getRandomElement(races);

    // Candidate a gets 50% to 70% of the sample.
    const totalForA = getRandomInt(Math.ceil(sampleSize * 0.5), Math.floor(sampleSize * 0.7));
    const totalForB = sampleSize - totalForA;

    // One gender leans toward a, the other toward b (which one varies).
    const leanForA = getRandomInt(Math.floor(totalForA * 0.6), Math.floor(totalForA * 0.85));
    const otherForA = totalForA - leanForA;
    const leanForB = getRandomInt(Math.floor(totalForB * 0.15), Math.floor(totalForB * 0.4));
    const otherForB = totalForB - leanForB;
    const femaleLeansA = Math.random() < 0.5;
    const femaleForA = femaleLeansA ? leanForA : otherForA;
    const maleForA = femaleLeansA ? otherForA : leanForA;
    const femaleForB = femaleLeansA ? leanForB : otherForB;
    const maleForB = femaleLeansA ? otherForB : leanForB;

    // Ask about either candidate.
    const askA = Math.random() < 0.5;
    const asked = askA ? race.a : race.b;
    const femaleAsked = askA ? femaleForA : femaleForB;
    const maleAsked = askA ? maleForA : maleForB;
    const sampleCount = femaleAsked + maleAsked;
    const estimate = sampleCount * scale; // exact, since totalPopulation = sampleSize * scale

    const fmt = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => fmt(n).replace(/,/g, '{,}');

    const cell = 'border: 1px solid currentColor; padding: 10px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto; text-align: center;">
  <thead>
    <tr>
      <th style="${cell}">Gender</th>
      <th style="${cell}">Plan to vote for ${race.a}</th>
      <th style="${cell}">Plan to vote for ${race.b}</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="${cell} font-weight: bold;">Female</td>
      <td style="${cell}">$${femaleForA}$</td>
      <td style="${cell}">$${femaleForB}$</td>
    </tr>
    <tr>
      <td style="${cell} font-weight: bold;">Male</td>
      <td style="${cell}">$${maleForA}$</td>
      <td style="${cell}">$${maleForB}$</td>
    </tr>
  </tbody>
</table>`;

    return {
      questionText: `A town has ${fmt(totalPopulation)} voters. Of these voters, ${sampleSize} were selected at random and asked whether they plan to vote for ${race.a} or ${race.b} for ${race.office}. The table shows the results, sorted by gender. Based on the table, what is the best estimate of the number of voters in the town who plan to vote for ${asked}?`,
      figureCode: tableCode,
      options: [], // Fill-in-the-blank
      correctAnswer: estimate.toString(),
      explanation: `The correct answer is ${fmt(estimate)}. In the table, the number of sampled female voters who plan to vote for ${asked} is $${femaleAsked}$ and the number of sampled male voters who plan to vote for ${asked} is $${maleAsked}$, so $${femaleAsked} + ${maleAsked} = ${sampleCount}$ of the $${sampleSize}$ sampled voters plan to vote for ${asked}. Since the sample was selected at random, the best estimate is this fraction of the sample, $\\frac{${sampleCount}}{${sampleSize}}$, multiplied by the $${tex(totalPopulation)}$ voters in the town: $\\frac{${sampleCount}}{${sampleSize}} \\times ${tex(totalPopulation)} = ${sampleCount} \\times ${scale} = ${tex(estimate)}$. So the best estimate is $${tex(estimate)}$ voters.`
    };
  }
};

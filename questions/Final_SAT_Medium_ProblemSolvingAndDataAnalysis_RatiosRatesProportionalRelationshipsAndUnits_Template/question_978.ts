import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 978
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [density: 230 people/mi², population: 85,100, find area]
 * - Difficulty factors: [Rearranging density formula, division of large numbers]
 * - Distractor patterns: [None - fill in blank]
 * - Constraints: [Must result in integer answer]
 * - Question type: [Text→Fill in blank]
 * - Figure generation: [None]
 */

export const generator_978 = {
  metadata: {
    id: "978",
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Ratios Rates Proportional Relationships And Units",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
    // Original: 230 people/mi², 85,100 people, area = 370
    const area = getRandomInt(100, 800);
    const density = getRandomInt(50, 400);
    const population = area * density; // ensures clean division

    // Fixed: the population was put inside $...$ with a plain comma ("116,640"), which
    // math mode spaces as "116, 640"; math now uses {,}. The county was also named
    // Cedar County, a real county name (several states have one), with random figures
    // that contradict the real one; it is now "a certain county".
    const popTex = population.toLocaleString('en-US').replace(/,/g, '{,}');

    return {
      questionText: `The population density of a certain county is $${density}$ people per square mile. The county has a population of $${popTex}$ people. What is the area, in square miles, of the county?`,
      figureCode: null,
      options: [],
      correctAnswer: area.toString(),
      explanation: `The correct answer is ${area}. It's given that the population density of the county is $${density}$ people per square mile and the county has a population of $${popTex}$ people. Population density is population divided by area, so the area is the population divided by the population density: $\\frac{${popTex} \\text{ people}}{${density} \\text{ people per square mile}} = ${area}$ square miles.`
    };
  }
};

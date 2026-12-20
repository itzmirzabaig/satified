import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 744
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [protein: 4.0 cal = 16.7 kJ, ratio ~4.175]
 * - Difficulty factors: [Finding proportional relationship from table]
 * - Distractor patterns: [A = inverted ratio, C = inverted variables, D = product relationship]
 * - Constraints: [Table data must be consistent]
 * - Question type: [Table in Question→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

export const generator_744 = {
  metadata: {
    id: "744",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: the stem said "The table above"; the conversion factor was random (3.5 to 4.5), which made
  // the table false, since 1 food calorie is 4.184 kilojoules; the reasons named no values; the
  // choices were not typeset; and the answer was always k = 4.2x. Now the table uses the true values
  // (protein and carbohydrate 4.0 food calories = 16.7 kJ, fat 9.0 = 37.7 kJ) in a random row order,
  // the table is the figure, the correct choice is either k = 4.2x or x = 0.24k, and each wrong choice
  // (ratio inverted, a difference added instead of a ratio, product instead of ratio) has a reason naming its value.
  generate: (): QuestionData => {
    // True energy per gram: 4 food calories (kcal) for protein and carbohydrate, 9 for fat;
    // kilojoules = 4.184 times food calories, rounded to tenths.
    const rows = shuffle([
      { name: 'Protein', cal: '4.0', kj: '16.7' },
      { name: 'Fat', cal: '9.0', kj: '37.7' },
      { name: 'Carbohydrate', cal: '4.0', kj: '16.7' }
    ]);
    const cell = 'border: 1px solid currentColor; padding: 8px;';
    const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;"><thead><tr><th style="${cell}">Macronutrient</th><th style="${cell}">Food calories</th><th style="${cell}">Kilojoules</th></tr></thead><tbody>${rows.map(r => `<tr><td style="${cell}">${r.name}</td><td style="${cell} text-align: center;">${r.cal}</td><td style="${cell} text-align: center;">${r.kj}</td></tr>`).join('')}</tbody></table>`;

    const fat = rows.find(r => r.name === 'Fat')!;
    const first = rows.find(r => r.name !== 'Fat')!;
    const kjPerCal = '4.2';
    const calPerKj = '0.24';
    // A switched-variables choice (x = 4.2k beside k = 0.24x) would be the same relationship as the
    // inverted-ratio choice, so two choices matched in value; the fourth slip is now an added
    // difference (16.7 - 4.0 = 12.7) that fits one row but not the fat row.
    const diff = '12.7';
    const fatAdd = '21.7'; // 9.0 + 12.7
    const fatSub = '25.0'; // 37.7 - 12.7
    const askK = getRandomElement([true, false]); // correct choice: k = 4.2x, or x = 0.24k

    type Opt = { text: string; isCorrect: boolean; reason: string };
    const productReason = (c: string) =>
      `$xk = ${c}$ says the product of $x$ and $k$ stays the same, so $k$ would decrease as $x$ increases; the table shows that the number of kilojoules increases in proportion to the number of food calories`;
    const optionsData: Opt[] = askK
      ? [
          { text: `k = ${kjPerCal}x`, isCorrect: true, reason: '' },
          { text: `k = ${calPerKj}x`, isCorrect: false, reason: `$k = ${calPerKj}x$ uses $${calPerKj}$, the number of food calories per kilojoule, which inverts the ratio; it gives fewer kilojoules than food calories, but the table shows more` },
          { text: `k = x + ${diff}`, isCorrect: false, reason: `$k = x + ${diff}$ adds the difference $${first.kj} - ${first.cal} = ${diff}$ from the ${first.name.toLowerCase()} row instead of multiplying by a ratio; for fat it gives $${fat.cal} + ${diff} = ${fatAdd}$ kilojoules, not $${fat.kj}$` },
          { text: `xk = ${kjPerCal}`, isCorrect: false, reason: productReason(kjPerCal) }
        ]
      : [
          { text: `x = ${calPerKj}k`, isCorrect: true, reason: '' },
          { text: `x = ${kjPerCal}k`, isCorrect: false, reason: `$x = ${kjPerCal}k$ uses $${kjPerCal}$, the number of kilojoules per food calorie, which inverts the ratio; it gives more food calories than kilojoules, but the table shows fewer` },
          { text: `x = k - ${diff}`, isCorrect: false, reason: `$x = k - ${diff}$ subtracts the difference $${first.kj} - ${first.cal} = ${diff}$ from the ${first.name.toLowerCase()} row instead of multiplying by a ratio; for fat it gives $${fat.kj} - ${diff} = ${fatSub}$ food calories, not $${fat.cal}$` },
          { text: `xk = ${calPerKj}`, isCorrect: false, reason: productReason(calPerKj) }
        ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      text: `$${opt.text}$`,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const solution = askK
      ? `In each row, divide the kilojoules by the food calories: for ${first.name.toLowerCase()}, $\\frac{${first.kj}}{${first.cal}} \\approx ${kjPerCal}$, and for fat, $\\frac{${fat.kj}}{${fat.cal}} \\approx ${kjPerCal}$. So each food calorie is about $${kjPerCal}$ kilojoules, and $x$ food calories is about $${kjPerCal}x$ kilojoules. Therefore, $k = ${kjPerCal}x$ best represents the relationship.`
      : `In each row, divide the food calories by the kilojoules: for ${first.name.toLowerCase()}, $\\frac{${first.cal}}{${first.kj}} \\approx ${calPerKj}$, and for fat, $\\frac{${fat.cal}}{${fat.kj}} \\approx ${calPerKj}$. So each kilojoule is about $${calPerKj}$ food calories, and $k$ kilojoules is about $${calPerKj}k$ food calories. Therefore, $x = ${calPerKj}k$ best represents the relationship.`;

    return {
      questionText: `The table shows the typical amounts of energy per gram, expressed in both food calories and kilojoules, of the three macronutrients in food. If $x$ food calories is equivalent to $k$ kilojoules, which of the following best represents the relationship between $x$ and $k$?`,
      figureCode: tableCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 950
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [March: $15.50, April: $17.36, p: 112]
 * - Difficulty factors: [Finding percent p where April = p% of March, p > 100 means increase]
 * - Distractor patterns: [A: 12 (just the increase percent), B: 88 (decrease confusion), D: 188 (random)]
 * - Constraints: [p = (April/March) * 100]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [No figure]
 */

export const generator_950 = {
  metadata: {
    assessment: "SAT",
    domain: "Problem Solving And Data Analysis",
    skill: "Percentages",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Before: the April price was rounded to cents, so p was a rounded value
    // shown as exact (17.25 to 20.18 gave "= 117" for 116.99...), the prices
    // had no dollar signs, the explanation showed a raw "\%", one wrong choice
    // was p plus a random 50 to 100 with the reason "calculation error"
    // ("it calculation error"), and no reason named a value. Now p is a whole
    // number and the March price in cents is chosen so the April price is
    // exactly p% of it, the prices show as dollars, and each wrong choice is a
    // real slip whose reason names its value.
    const p = getRandomInt(105, 125);
    const percentIncrease = p - 100;
    const marchCents: number[] = [];
    for (let c = 1000; c <= 3099; c++) {
      if ((c * p) % 100 === 0) marchCents.push(c); // April price exact to the cent
    }
    const marchC = marchCents[getRandomInt(0, marchCents.length - 1)];
    const aprilC = (marchC * p) / 100;
    const marchPrice = marchC / 100;
    const aprilPrice = aprilC / 100;

    // STEP 3: Create distractors (each a real slip, each exact)
    const distractorA = percentIncrease;        // the percent increase only
    const distractorB = 100 - percentIncrease;  // subtracts the increase from 100
    const ratioText = (p / 100).toFixed(2).replace(/\.?0+$/, ''); // ratio not multiplied by 100

    const correctText = p.toString();

    const optionsData = [
      { text: distractorA.toString(), isCorrect: false, reason: `${distractorA} is the percent increase from March to April; the April price is ${percentIncrease}% more than the March price, so it is ${p}% of the March price` },
      { text: distractorB.toString(), isCorrect: false, reason: `${distractorB} comes from subtracting the ${percentIncrease}% increase from 100% instead of adding it, which would describe a price decrease` },
      { text: correctText, isCorrect: true, reason: '' },
      { text: ratioText, isCorrect: false, reason: `${ratioText} is the ratio $\\frac{${aprilPrice.toFixed(2)}}{${marchPrice.toFixed(2)}}$, which must be multiplied by 100 to give the percent $p$` }
    ];
    
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    
    // STEP 4: Return question data
    return {
      // Prices are written \\$ so they render as dollar amounts; the percent
      // sign sits outside math after $p$.
      questionText: `In March, the price of a collectible card was \\$${marchPrice.toFixed(2)}. In April, the price of the collectible card was \\$${aprilPrice.toFixed(2)}. The price of the collectible card in April was $p$% of the price of the collectible card in March. What is the value of $p$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctText,
      explanation: `Choice ${correctOption.letter} is correct. Since the April price was $p$% of the March price, $${aprilPrice.toFixed(2)} = \\frac{p}{100} \\times ${marchPrice.toFixed(2)}$. Solving for $p$ gives $p = \\frac{${aprilPrice.toFixed(2)} \\times 100}{${marchPrice.toFixed(2)}} = ${correctText}$. This means the April price was ${correctText}% of the March price, which is an increase of ${percentIncrease}%. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};
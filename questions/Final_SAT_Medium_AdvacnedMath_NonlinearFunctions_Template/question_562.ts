import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 562
 * 
 * ORIGINAL ANALYSIS:
 * - Type: Exponential growth from percentage rate
 * - Number ranges: [initialPop: 20-30, growthPercent: 12-20%]
 * - Difficulty: Medium - creating exponential model from percentage
 */

export const generator_562 = {
  metadata: {
    id: "562",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the stem claimed jackrabbits were brought to Australia in a random year from 1770
    // to 1800 (Australia has no jackrabbits, and the start year was invented), and the random
    // growth rate did not match the stated 10 billion by 1920 (27 rabbits at 16% from 1799 gives
    // about 1.7 billion). One wrong choice, 27(2)^(1.16t), was not a real slip. Now the story is an
    // island with no real-world claims, the later population is computed from the model and
    // rounded to 2 significant figures, and the wrong choices are swapped values, the rate 0.16
    // used as the base, and the product raised to the power t.
    const initialPop = getRandomInt(20, 30);
    const growthPercent = getRandomInt(12, 20);
    // growthPercent is an integer, so the growth factor has exactly 2 decimals
    const factorStr = (1 + growthPercent / 100).toFixed(2);
    const rateStr = (growthPercent / 100).toFixed(2);
    const years = getRandomInt(40, 70);
    const later = initialPop * Math.pow(1 + growthPercent / 100, years);
    const mag = Math.pow(10, Math.floor(Math.log10(later)) - 1);
    const laterRounded = Math.round(later / mag) * mag;
    const laterText = laterRounded.toLocaleString('en-US');
    const laterMath = laterText.replace(/,/g, '{,}');

    const questionText = `There were no rabbits on a certain island until ${initialPop} rabbits were brought there. After ${years} years, the rabbit population on the island had reached approximately ${laterText}. If the population had grown exponentially, this growth would correspond to ${growthPercent === 18 ? 'an' : 'a'} ${growthPercent}% increase, on average, in the population each year. Which of the following functions best models the population $p(t)$ of rabbits on the island $t$ years after the rabbits were brought there?`;

    const correctText = `$p(t)=${initialPop}(${factorStr})^{t}$`;

    const optionsData = [
      { text: `$p(t)=${factorStr}(${initialPop})^{t}$`, isCorrect: false, reason: `it swaps the initial population and the growth factor; the initial population, ${initialPop}, must be the coefficient, and the growth factor, ${factorStr}, must be the base` },
      { text: `$p(t)=${initialPop}(${rateStr})^{t}$`, isCorrect: false, reason: `it uses the rate of increase, ${rateStr}, as the base instead of the growth factor $1 + ${rateStr} = ${factorStr}$; a base less than 1 makes the population decrease each year` },
      { text: correctText, isCorrect: true, reason: '' },
      { text: `$p(t)=\\left(${initialPop} \\cdot ${factorStr}\\right)^{t}$`, isCorrect: false, reason: `it raises the product of the initial population, ${initialPop}, and the growth factor, ${factorStr}, to the power $t$, which gives $p(0) = 1$ instead of ${initialPop}` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctLetter = shuffledOptions.find(o => o.isCorrect)!.letter;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctLetter} is correct. An exponential growth model has the form $p(t)=a(b)^{t}$, where $a$ is the initial value and $b$ is the growth factor per year. The initial population is ${initialPop}, and ${growthPercent === 18 ? 'an' : 'a'} ${growthPercent}% average increase each year gives a growth factor of $b=1+${(growthPercent / 100).toFixed(2)}=${factorStr}$. So the model is $p(t)=${initialPop}(${factorStr})^{t}$. As a check, $p(${years})=${initialPop}(${factorStr})^{${years}} \\approx ${laterMath}$, which matches the population given for ${years} years later. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText,
      figureCode: null,
      options: shuffledOptions.map(o => o.text),
      correctAnswer: correctText,
      explanation
    };
  }
};

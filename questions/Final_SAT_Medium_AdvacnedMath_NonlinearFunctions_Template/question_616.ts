import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_616 = {
  metadata: {
    id: "616",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the place was always a volleyball court with a random area such as 392 square
    // meters (a real one is always 18 m by 9 m, or 162 square meters), and one wrong choice was
    // "twice the length", which is not a student slip. Now the place is one that can have any
    // size, and that choice is w^2 / 2 (dividing by 2 instead of taking the square root).
    // w is even so that w^2 / 2 is a whole number.
    const place = getRandomElement(['garden', 'playground', 'courtyard', 'parking lot']);
    const w = 2 * getRandomInt(4, 15);
    const area = 2 * w * w;
    const length = 2 * w;
    const wSq = w * w;
    const half = wSq / 2;
    const fmt = (n: number) => n.toLocaleString('en-US');
    const m = (n: number) => fmt(n).replace(/,/g, '{,}');

    const questionText = `A rectangular ${place} has an area of ${fmt(area)} square meters. If the length of the ${place} is twice the width, what is the width of the ${place}, in meters?`;

    // w, 2w, w^2 / 2 and w^2 are distinct for every w in the range
    // (w^2 / 2 = 2w only at w = 4, w^2 = 2w only at w = 2).
    const optionsData = [
      { text: `${w}`, isCorrect: true, reason: '' },
      { text: `${length}`, isCorrect: false, reason: `${length} is the length of the ${place} in meters, which is twice the width` },
      { text: `${fmt(half)}`, isCorrect: false, reason: `${fmt(half)} comes from dividing $w^2 = ${m(wSq)}$ by $2$ instead of taking its square root` },
      { text: `${fmt(wSq)}`, isCorrect: false, reason: `${fmt(wSq)} is the value of $w^2$, which leaves out taking the square root to find $w$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect);
    const correctLetter = correctOption!.letter;
    const correctAnswer = `${w}`;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. Let $w$ be the width of the ${place}, in meters. Since the length is twice the width, the area of the ${place} is $(2w)(w) = 2w^2$ square meters, so $2w^2 = ${m(area)}$. Dividing both sides by $2$ gives $w^2 = ${m(wSq)}$. A width is positive, so $w = \\sqrt{${m(wSq)}} = ${w}$. The width of the ${place} is ${w} meters. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

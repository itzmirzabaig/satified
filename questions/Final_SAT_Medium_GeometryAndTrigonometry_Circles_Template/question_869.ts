import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 869
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [coefficient: 58 (double-digit, even number)]
 * - Difficulty factors: [Completing the square, circle equation standard form]
 * - Distractor patterns: [A=swapped coords and wrong sign, B=wrong variable assignment, C=wrong sign only, D=correct]
 * - Constraints: [Must complete square properly, center is (-h, -k) from equation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_869 = {
  metadata: {
    id: "869",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  generate: (): QuestionData => {
    // Fixed (Q1340): the reasons named no values ("it swapped coordinates and wrong sign"), the
    // "(x,y)" in the stem and the numbers in the explanation sat outside math, the explanation used
    // display math in the middle of sentences, and every draw had the same shape: a positive x term
    // only, a center on the negative x-axis, and always the center asked. Now the linear term can be
    // in x or y with either sign, the right side is a positive constant, and it asks for the center
    // or the radius. Each wrong choice is a real slip whose reason names its value.
    const fmt = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');

    // Pythagorean triples (half, m, r): half^2 + m^2 = r^2, so completing the square gives
    // (v + half)^2 + w^2 = r^2 with an integer radius. half is half the linear coefficient.
    const triples: [number, number, number][] = [];
    const base: [number, number, number][] = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [12, 35, 37], [9, 40, 41]];
    for (const [p, q, r] of base) {
      for (let k = 1; k * r <= 60; k++) {
        for (const [a, b] of [[p, q], [q, p]]) {
          if (k * a >= 10 && k * a <= 40) triples.push([k * a, k * b, k * r]);
        }
      }
    }
    const [half, m, r] = getRandomElement(triples);
    const b = 2 * half;
    const c = m * m;
    const sq = half * half;
    const r2 = r * r;
    const sign = getRandomElement([1, -1]); // sign of the linear term
    const onX = getRandomInt(0, 1) === 1;   // which variable carries the linear term
    const v = onX ? 'x' : 'y';
    const w = onX ? 'y' : 'x';
    const linear = `${sign > 0 ? '+' : '-'} ${b}${v}`;
    const equation = onX ? `x^2 ${linear} + y^2 = ${fmt(c)}` : `x^2 + y^2 ${linear} = ${fmt(c)}`;
    const shift = -sign * half; // the center's coordinate in v
    const pt = (vv: number) => (onX ? `(${vv}, 0)` : `(0, ${vv})`);
    const swap = (vv: number) => (onX ? `(0, ${vv})` : `(${vv}, 0)`);
    const binom = `(${v} ${sign > 0 ? '+' : '-'} ${half})^2`;
    // Keep x^2 written first in every step, as in the given equation.
    const expanded = onX ? `x^2 ${linear} + ${fmt(sq)} + y^2` : `x^2 + y^2 ${linear} + ${fmt(sq)}`;
    const factored = onX ? `${binom} + y^2` : `x^2 + ${binom}`;
    const steps = `Completing the square for the $${v}$ terms: half of $${sign * b}$ is $${sign * half}$, and $${sign > 0 ? half : `(${-half})`}^2 = ${fmt(sq)}$. ` +
      `Adding $${fmt(sq)}$ to both sides gives $${expanded} = ${fmt(c)} + ${fmt(sq)}$, which can be written as $${factored} = ${fmt(r2)}$.`;

    const askCenter = getRandomInt(0, 1) === 1;
    let questionText = '';
    let solution = '';
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    if (askCenter) {
      const correct = pt(shift);
      questionText = `$$${equation}$$\nIn the $xy$-plane, the graph of the given equation is a circle. What are the coordinates $(x, y)$ of the center of the circle?`;
      solution = `${steps} A circle with equation $(x - h)^2 + (y - k)^2 = r^2$ has center $(h, k)$. Here $${v} ${sign > 0 ? '+' : '-'} ${half}$ equals $0$ when $${v} = ${shift}$, and $${w}^2$ has no shift, so the center's $${w}$-coordinate is $0$. The center is $${correct}$.`;
      optionsData = [
        { text: `$${correct}$`, isCorrect: true, reason: '' },
        { text: `$${pt(-shift)}$`, isCorrect: false,
          reason: `$${pt(-shift)}$ has the wrong sign: the center's $${v}$-coordinate is the value that makes $${v} ${sign > 0 ? '+' : '-'} ${half}$ equal $0$, which is $${shift}$, not $${-shift}$` },
        { text: `$${pt(-sign * b)}$`, isCorrect: false,
          reason: `$${pt(-sign * b)}$ uses the whole coefficient $${b}$ instead of half of it, $${half}$` },
        { text: `$${swap(shift)}$`, isCorrect: false,
          reason: `$${swap(shift)}$ puts $${shift}$ in the $${w}$-coordinate, but the completed square is in $${v}$, so $${shift}$ is the $${v}$-coordinate` },
      ];
    } else {
      questionText = `$$${equation}$$\nIn the $xy$-plane, the graph of the given equation is a circle. What is the radius of the circle?`;
      solution = `${steps} A circle with equation $(x - h)^2 + (y - k)^2 = r^2$ has radius $r$, so $r^2 = ${fmt(r2)}$ and $r = \\sqrt{${fmt(r2)}} = ${r}$.`;
      optionsData = [
        { text: `$${r}$`, isCorrect: true, reason: '' },
        { text: `$${fmt(r2)}$`, isCorrect: false,
          reason: `$${fmt(r2)}$ is the square of the radius, $r^2$, not the radius` },
        { text: `$${m}$`, isCorrect: false,
          reason: `$${m}$ is the square root of $${fmt(c)}$, which ignores the $${fmt(sq)}$ that must be added to both sides when completing the square` },
        { text: `$${half}$`, isCorrect: false,
          reason: `$${half}$ is half of $${b}$, which is the distance from the center to the origin, not the radius` },
      ];
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${solution} ` +
      incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

    return {
      questionText: questionText,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

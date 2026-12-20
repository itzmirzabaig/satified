import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 718
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [f(x)=x+7, g(x)=7x, evaluate 4f(2)-g(2) = 22]
 * - Difficulty factors: [Function evaluation, order of operations]
 * - Distractor patterns: [A = sign error, B = operation error, D = addition instead of subtraction]
 * - Constraints: [None - straightforward calculation]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_718 = {
  metadata: {
    id: "718",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Functions",
    difficulty: "Medium"
  },
  
  // Fixed: two wrong choices were the answer minus 27 and minus 21 (random offsets, not real
  // slips), the reasons named no values ("results from operation error"), choices could
  // collide, and it always asked for k*f(x) - g(x) with f(x) = x + b. Now f(x) is x + b or
  // x - b, the coefficient goes on f or on g, each wrong choice is a real slip whose reason
  // names its value, and a redraw loop keeps the four choices distinct.
  generate: (): QuestionData => {
    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
    const paren = (n: number) => (n < 0 ? `(${n})` : `${n}`);

    while (true) {
      const b = getRandomInt(3, 10);
      const plus = getRandomElement([true, false]);
      const c = plus ? b : -b;          // f(x) = x + c
      const m = getRandomInt(3, 8);     // g(x) = m x
      const x = getRandomInt(2, 6);
      const k = getRandomInt(2, 5);
      const fv = x + c;
      const gv = m * x;
      if (fv === 0) continue;

      const fDef = `f(x)=x${plus ? '+' : '-'}${b}`;
      const gDef = `g(x)=${m}x`;
      const onF = getRandomElement([true, false]);

      let expr: string, correct: number, steps: string;
      let wrongs: { v: number; reason: (v: number) => string }[];
      const fStep = `$f(${x}) = ${x} ${signed(c)} = ${fv}$`;
      const gStep = `$g(${x}) = ${m}(${x}) = ${gv}$`;

      if (onF) {
        expr = `${k}f(${x})-g(${x})`;
        correct = k * fv - gv;
        steps = `Substituting $${x}$ for $x$ in each function gives ${fStep} and ${gStep}. Therefore, $${k}f(${x}) - g(${x}) = ${k}(${fv}) - ${gv} = ${k * fv} - ${gv} = ${correct}$.`;
        wrongs = [
          { v: k * fv + gv, reason: v => `$${v}$ is the value of $${k}f(${x}) + g(${x})$, which adds $g(${x})$ instead of subtracting it` },
          { v: fv - gv, reason: v => `$${v}$ is the value of $f(${x}) - g(${x})$, which leaves out the factor of $${k}$ on $f(${x})$` },
          { v: k * x + c - gv, reason: v => `$${v}$ results from multiplying only the first term of $f(${x}) = ${x} ${signed(c)}$ by $${k}$, giving $${k}(${x}) ${signed(c)} - ${gv}$ instead of $${k}(${fv}) - ${gv}$` },
          { v: k * (fv - gv), reason: v => `$${v}$ results from multiplying both $f(${x})$ and $g(${x})$ by $${k}$, giving $${k}(${fv} - ${gv})$` }
        ];
      } else {
        expr = `${k}g(${x})-f(${x})`;
        correct = k * gv - fv;
        steps = `Substituting $${x}$ for $x$ in each function gives ${gStep} and ${fStep}. Therefore, $${k}g(${x}) - f(${x}) = ${k}(${gv}) - ${paren(fv)} = ${k * gv} - ${paren(fv)}${fv < 0 ? ` = ${k * gv} + ${-fv}` : ''} = ${correct}$.`;
        wrongs = [
          { v: k * gv + fv, reason: v => `$${v}$ is the value of $${k}g(${x}) + f(${x})$, which adds $f(${x})$ instead of subtracting it` },
          { v: gv - fv, reason: v => `$${v}$ is the value of $g(${x}) - f(${x})$, which leaves out the factor of $${k}$ on $g(${x})$` },
          { v: k * gv - x + c, reason: v => `$${v}$ results from subtracting only the first term of $f(${x}) = ${x} ${signed(c)}$, giving $${k * gv} - ${x} ${signed(c)}$ instead of $${k * gv} - (${x} ${signed(c)})$` },
          { v: k * (gv - fv), reason: v => `$${v}$ results from multiplying both $g(${x})$ and $f(${x})$ by $${k}$, giving $${k}(${gv} - ${paren(fv)})$` }
        ];
      }

      // Keep the first three slips whose values differ from the answer and from each other.
      const used = new Set<number>([correct]);
      const picked: { v: number; reason: (v: number) => string }[] = [];
      for (const w of wrongs) {
        if (picked.length === 3) break;
        if (used.has(w.v)) continue;
        used.add(w.v);
        picked.push(w);
      }
      if (picked.length < 3) continue;

      const optionsData = [
        { text: `$${correct}$`, isCorrect: true, reason: '' },
        ...picked.map(w => ({ text: `$${w.v}$`, isCorrect: false, reason: w.reason(w.v) }))
      ];
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      return {
        questionText: `If $${fDef}$ and $${gDef}$, what is the value of $${expr}$?`,
        figureCode: null,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 661
 *
 * ORIGINAL ANALYSIS:
 * - Difficulty factors: [Understanding identity equations]
 * - Distractor patterns: [A thinks linear equations have one solution, B confuses
 *   with quadratic, D thinks it's a contradiction]
 * - Question type: [Multiple Choice Text]
 *
 * REVIEW FIX:
 * - The equation was always cx = cx, so the answer was "Infinitely many" on every
 *   draw. The equation now has zero, one or infinitely many solutions.
 * - No wrong choice had a reason; each one now has a reason that fits the case.
 * - Every expression in the explanation was display math on its own line, and the
 *   text had a colon where a sentence was needed.
 */

export const generator_661 = {
  metadata: {
    id: "661",
    assessment: "SAT",
    domain: "Algebra",
    skill: "Linear Equations In One Variable",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    const signed = (n: number) => (n < 0 ? `- ${-n}` : `+ ${n}`);
    const sign = () => (getRandomInt(0, 1) === 0 ? 1 : -1);

    // a(x + h) = cx + q, where the left side distributes to ax + ah.
    const kind = shuffle(['zero', 'one', 'infinite'])[0];
    const a = getRandomInt(2, 12);
    const h = sign() * getRandomInt(2, 9);
    let c = a, q = a * h, root = 0;
    if (kind === 'zero') {
      // Same coefficient of x, different constant. Half of the time the constant
      // is h itself, which is what forgetting to distribute a to h gives.
      do { q = getRandomInt(0, 1) === 0 ? h : sign() * getRandomInt(2, 60); } while (q === a * h);
    } else if (kind === 'one') {
      // Different coefficients of x. Draw the solution first, then the constant.
      do {
        c = getRandomInt(2, 12);
        root = sign() * getRandomInt(1, 9);
        q = a * (root + h) - c * root;
      } while (c === a || q === 0 || q === a * h || Math.abs(q) > 60);
    }

    const equation = `${a}(x ${signed(h)}) = ${c}x ${signed(q)}`;
    const expanded = `${a}x ${signed(a * h)} = ${c}x ${signed(q)}`;
    const answer = kind === 'zero' ? 'Zero' : kind === 'one' ? 'Exactly one' : 'Infinitely many';

    let work = '';
    if (kind === 'infinite') {
      work = `Distributing on the left side gives $${expanded}$. The two sides are the same expression, so the equation is true for every value of $x$. Therefore, the equation has infinitely many solutions.`;
    } else if (kind === 'zero') {
      work = `Distributing on the left side gives $${expanded}$. Subtracting $${a}x$ from both sides gives $${a * h} = ${q}$, which is never true. Therefore, no value of $x$ makes the equation true, and the equation has zero solutions.`;
    } else {
      const diff = a - c;
      const lead = diff === 1 ? 'x' : diff === -1 ? '-x' : `${diff}x`;
      const divide = diff === 1 ? '' : diff === -1 ? ` Multiplying both sides by $-1$ gives $x = ${root}$.` : ` Dividing both sides by $${diff}$ gives $x = ${root}$.`;
      work = `Distributing on the left side gives $${expanded}$. Subtracting $${c}x$ from both sides and ${a * h > 0 ? `subtracting $${a * h}$ from` : `adding $${-a * h}$ to`} both sides gives $${lead} = ${q - a * h}$.${divide} Therefore, the equation has exactly one solution.`;
    }

    const reasonFor = (text: string) => {
      if (text === 'Exactly two') return 'a linear equation in one variable can only have zero, one, or infinitely many solutions';
      if (text === 'Zero') {
        return kind === 'infinite'
          ? `an equation has zero solutions when the terms with $x$ are equal but the constants are different, and here both constants are $${q}$`
          : `an equation has zero solutions only when no value of $x$ makes it true, and $x = ${root}$ makes this equation true`;
      }
      if (text === 'Exactly one') return `an equation has exactly one solution when the coefficients of $x$ are different after distributing, and here both coefficients are $${a}$`;
      return kind === 'zero'
        ? `an equation has infinitely many solutions only when its two sides are the same expression, and here the constants $${a * h}$ and $${q}$ are different`
        : `an equation has infinitely many solutions only when its two sides are the same expression, and here the coefficients $${a}$ and $${c}$ are different`;
    };

    const optionsData = ['Zero', 'Exactly one', 'Exactly two', 'Infinitely many'].map(text => ({
      text,
      isCorrect: text === answer,
      reason: text === answer ? '' : reasonFor(text)
    }));

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. ${work} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `$$${equation}$$\nHow many solutions does the given equation have?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: explanation
    };
  }
};

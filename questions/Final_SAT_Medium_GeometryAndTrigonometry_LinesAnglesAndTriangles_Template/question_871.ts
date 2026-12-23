import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 871
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angles: 25-40, 45-60, 70-85 degrees]
 * - Difficulty factors: [Similar polygons, angle preservation vs side scaling]
 * - Distractor patterns: [A: divided by scale, C: unrelated, D: multiplied by scale]
 * - Constraints: [Corresponding angles are congruent in similar figures]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [null]
 */

type Vertex = 'P' | 'Q' | 'R' | 'S';

export const generator_871 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },

  // Fixed (Q1342): one wrong choice was Math.round(angle / scale), so its "divides by the scale
  // factor" reason was false whenever the division was not exact; another was the angle plus 10
  // ("adds an arbitrary value"), which is no real slip; no reason named its value; the given angles
  // forced a reflex fourth angle; and every draw asked for angle P'. Now the four angles of a convex
  // quadrilateral are drawn, three are given, and it asks for the prime of a given angle or of the
  // missing angle, with three real slips whose reasons name their values.
  generate: (): QuestionData => {
    const vertices: Vertex[] = ['P', 'Q', 'R', 'S'];
    const pr = (v: Vertex) => `${v}^{\\prime}`;
    const deg = (n: number) => `$${n}^{\\circ}$`;

    for (;;) {
      const scaleFactor = getRandomInt(2, 4);

      // Four angles of a convex quadrilateral, distinct, summing to 360 exactly.
      const a = getRandomInt(55, 135);
      const b = getRandomInt(55, 135);
      const c = getRandomInt(55, 135);
      const d = 360 - a - b - c;
      const angles = [a, b, c, d];
      if (d < 50 || d > 140) continue;
      if (new Set(angles).size !== 4) continue;
      const measure: Record<Vertex, number> = { P: a, Q: b, R: c, S: d };

      const missing = getRandomElement(vertices);
      const given = vertices.filter(v => v !== missing);
      const askMissing = getRandomInt(0, 1) === 1;
      const asked: Vertex = askMissing ? missing : getRandomElement(given);
      const correct = measure[asked];
      const givenSum = given.reduce((s, v) => s + measure[v], 0);

      let wrong: { value: number; reason: string }[];
      let steps: string;

      if (askMissing) {
        // Opposite vertex of the missing one (P-R, Q-S): a parallelogram assumption.
        const opposite = vertices[(vertices.indexOf(missing) + 2) % 4];
        wrong = [
          { value: correct * scaleFactor, reason: `$${correct * scaleFactor}^{\\circ}$ is $${scaleFactor}$ times the measure of angle $${missing}$; multiplying by the scale factor changes side lengths, not angle measures` },
          { value: givenSum, reason: `$${givenSum}^{\\circ}$ is the sum of the three given angle measures, not the result of subtracting that sum from $360^{\\circ}$` },
          { value: measure[opposite], reason: `$${measure[opposite]}^{\\circ}$ is the measure of angle $${opposite}$, the opposite angle; opposite angles are equal in a parallelogram, but $PQRS$ is not given to be a parallelogram` }
        ];
        steps = `Since quadrilateral $P^{\\prime} Q^{\\prime} R^{\\prime} S^{\\prime}$ is similar to quadrilateral $PQRS$, corresponding angles are congruent, so $m\\angle ${pr(missing)} = m\\angle ${missing}$. The angle measures of a quadrilateral sum to $360^{\\circ}$, so $m\\angle ${missing} = 360^{\\circ} - ${givenSum}^{\\circ} = ${correct}^{\\circ}$. Therefore, $m\\angle ${pr(missing)} = ${correct}^{\\circ}$. The scale factor of $${scaleFactor}$ changes only the side lengths, not the angle measures.`;
      } else {
        const other = getRandomElement(given.filter(v => v !== asked));
        wrong = [
          { value: correct * scaleFactor, reason: `$${correct * scaleFactor}^{\\circ}$ is $${scaleFactor}$ times the measure of angle $${asked}$; multiplying by the scale factor changes side lengths, not angle measures` },
          { value: measure[other], reason: `$${measure[other]}^{\\circ}$ is the measure of angle $${other}$, which corresponds to angle $${pr(other)}$, not angle $${pr(asked)}$` },
          { value: measure[missing], reason: `$${measure[missing]}^{\\circ}$ is $360^{\\circ} - ${givenSum}^{\\circ}$, the measure of angle $${missing}$, which corresponds to angle $${pr(missing)}$, not angle $${pr(asked)}$` }
        ];
        steps = `Since quadrilateral $P^{\\prime} Q^{\\prime} R^{\\prime} S^{\\prime}$ is similar to quadrilateral $PQRS$, corresponding angles are congruent. Angle $${asked}$ corresponds to angle $${pr(asked)}$, so $m\\angle ${pr(asked)} = m\\angle ${asked} = ${correct}^{\\circ}$. The scale factor of $${scaleFactor}$ changes only the side lengths, not the angle measures.`;
      }

      // All four choices must be distinct by value; redraw otherwise.
      const values = [correct, ...wrong.map(w => w.value)];
      if (new Set(values).size !== 4) continue;

      const optionsData = shuffle([
        { text: deg(correct), isCorrect: true, reason: '' },
        ...wrong.map(w => ({ text: deg(w.value), isCorrect: false, reason: w.reason }))
      ]).map((opt, index) => ({ ...opt, letter: String.fromCharCode(65 + index) }));

      const correctOption = optionsData.find(o => o.isCorrect)!;
      const incorrectOptions = optionsData.filter(o => !o.isCorrect);

      const givenText = `$m\\angle ${given[0]} = ${measure[given[0]]}^{\\circ}$, $m\\angle ${given[1]} = ${measure[given[1]]}^{\\circ}$, and $m\\angle ${given[2]} = ${measure[given[2]]}^{\\circ}$`;

      return {
        questionText: `Quadrilateral $P^{\\prime} Q^{\\prime} R^{\\prime} S^{\\prime}$ is similar to quadrilateral $PQRS$, where $P$, $Q$, $R$, and $S$ correspond to $P^{\\prime}$, $Q^{\\prime}$, $R^{\\prime}$, and $S^{\\prime}$, respectively. In quadrilateral $PQRS$, ${givenText}. The length of each side of $P^{\\prime} Q^{\\prime} R^{\\prime} S^{\\prime}$ is ${scaleFactor} times the length of each corresponding side of $PQRS$. What is the measure of angle $${pr(asked)}$?`,
        figureCode: null,
        options: optionsData.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: `Choice ${correctOption.letter} is correct. ${steps} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
      };
    }
  }
};

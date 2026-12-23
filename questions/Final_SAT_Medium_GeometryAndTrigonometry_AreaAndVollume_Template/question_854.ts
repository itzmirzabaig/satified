import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 854
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [perimeter TUV: 37, perimeter XYZ: 333, TU: 18]
 * - Difficulty factors: [Similar triangles, perimeter ratio = side ratio]
 * - Distractor patterns: [A: 2, B: 18, C: 55]
 * - Constraints: [Perimeters must have clean integer ratio]
 * - Question type: [Table→Multiple Choice Text]
 * - Figure generation: [HTML Table]
 */

// Numbers of 1,000 or more inside math get a typeset comma.
const fmt = (n: number): string => n.toLocaleString('en-US').replace(/,/g, '{,}');

// Corresponding side pairs of triangles TUV and XYZ.
const PAIRS: [string, string][] = [['TU', 'XY'], ['UV', 'YZ'], ['TV', 'XZ']];

export const generator_854 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Volume",
    difficulty: "Medium"
  },

  // Fixed (Q1325): the wrong-choice reasons were tied to the unshuffled order, so a reason could
  // describe the wrong choice ("77 is the length of TU"); "2" was an arbitrary value and the
  // rounded "one third" was no real slip; reasons named no values; and every draw gave TU in the
  // smaller triangle and asked for XY. Now the side pair, which triangle is larger and which
  // triangle's side is given all vary, the side fits the triangle inequality, and each wrong choice
  // is a real slip (stopped at the scale factor, squared the scale factor, added the perimeter
  // difference, multiplied instead of dividing, or treated the triangles as congruent) whose reason
  // travels with it and names its value.
  generate: (): QuestionData => {
    for (;;) {
      // STEP 1: Generate random values (MATCH ORIGINAL RANGES)
      const ratio = getRandomInt(7, 12); // Like 9 (333/37)
      const smallP = getRandomInt(30, 50);
      const smallSide = getRandomInt(15, 25);
      if (2 * smallSide >= smallP) continue; // a side must be less than half the perimeter
      const bigP = smallP * ratio;
      const bigSide = smallSide * ratio;

      const xyzIsBig = getRandomInt(0, 1) === 1;
      const givenInBig = getRandomInt(0, 1) === 1; // true: scale down; false: scale up
      const pair = getRandomElement(PAIRS);
      const perimTUV = xyzIsBig ? smallP : bigP;
      const perimXYZ = xyzIsBig ? bigP : smallP;
      const bigName = xyzIsBig ? 'XYZ' : 'TUV';
      const smallName = xyzIsBig ? 'TUV' : 'XYZ';
      const bigSeg = xyzIsBig ? pair[1] : pair[0];
      const smallSeg = xyzIsBig ? pair[0] : pair[1];
      const givenSeg = givenInBig ? bigSeg : smallSeg;
      const askSeg = givenInBig ? smallSeg : bigSeg;
      const givenLen = givenInBig ? bigSide : smallSide;
      const answer = givenInBig ? smallSide : bigSide;

      // STEP 2: Options, each wrong choice carrying its own reason.
      const k = `$${ratio}$`;
      const wrong: { value: number; reason: string }[] = givenInBig
        ? [
            { value: ratio,
              reason: `${k} is the ratio of the perimeters, which is the scale factor, not the length of $${askSeg}$` },
            { value: bigSide * ratio,
              reason: `$${fmt(bigSide * ratio)}$ is $${bigSide} \\cdot ${ratio}$, which multiplies by the scale factor instead of dividing by it, even though triangle $${smallName}$ is the smaller triangle` },
            { value: bigSide,
              reason: `$${bigSide}$ is the length of $${givenSeg}$, which treats the triangles as congruent instead of scaling by the ratio of the perimeters` }
          ]
        : [
            { value: ratio,
              reason: `${k} is the ratio of the perimeters, which is the scale factor, not the length of $${askSeg}$` },
            { value: smallSide * ratio * ratio,
              reason: `$${fmt(smallSide * ratio * ratio)}$ is $${smallSide} \\cdot ${ratio}^2$, which multiplies by the square of the scale factor, as for areas, instead of by the scale factor` },
            { value: smallSide + bigP - smallP,
              reason: `$${smallSide + bigP - smallP}$ is $${smallSide} + (${bigP} - ${smallP})$, which adds the difference of the perimeters to $${givenSeg}$ instead of multiplying by the ratio of the perimeters` }
          ];
      const values = [answer, ...wrong.map(w => w.value)];
      if (new Set(values).size !== 4) continue; // redraw if two choices would be equal

      const optionsData = [
        { text: `$${fmt(answer)}$`, isCorrect: true, reason: '' },
        ...wrong.map(w => ({ text: `$${fmt(w.value)}$`, isCorrect: false, reason: w.reason }))
      ];

      // STEP 3: Build HTML table
      const tableCode = `<table style="border-collapse: collapse; margin: 20px auto;">
  <thead>
    <tr>
      <th style="border: 1px solid currentColor; padding: 8px;">Triangle</th>
      <th style="border: 1px solid currentColor; padding: 8px;">Perimeter</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">TUV</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${perimTUV}</td>
    </tr>
    <tr>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">XYZ</td>
      <td style="border: 1px solid currentColor; padding: 8px; text-align: center;">${perimXYZ}</td>
    </tr>
  </tbody>
</table>`;

      // STEP 4: Shuffle and assign letters
      const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
        ...opt,
        letter: String.fromCharCode(65 + index)
      }));
      const correctOption = shuffledOptions.find(o => o.isCorrect)!;
      const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

      // STEP 5: Build explanation
      const finalStep = givenInBig
        ? `so each side of triangle $${smallName}$ is $\\frac{1}{${ratio}}$ of the corresponding side of triangle $${bigName}$. Therefore, $${askSeg} = \\frac{${bigSide}}{${ratio}} = ${smallSide}$.`
        : `so each side of triangle $${bigName}$ is $${ratio}$ times the corresponding side of triangle $${smallName}$. Therefore, $${askSeg} = ${ratio} \\cdot ${smallSide} = ${bigSide}$.`;
      const explanation =
        `Choice ${correctOption.letter} is correct. Because the triangles are similar, the ratio of any two corresponding sides equals the ratio of their perimeters. ` +
        `The perimeter of triangle $${bigName}$ is $\\frac{${bigP}}{${smallP}} = ${ratio}$ times the perimeter of triangle $${smallName}$, ` +
        finalStep + ' ' +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ');

      return {
        questionText: `Triangle $TUV$ is similar to triangle $XYZ$, where $T$, $U$, and $V$ correspond to $X$, $Y$, and $Z$, respectively. The table shows the perimeters of the two triangles. If $${givenSeg} = ${givenLen}$, what is the length of $${askSeg}$?`,
        figureCode: tableCode,
        options: shuffledOptions.map(o => ({ text: o.text })),
        correctAnswer: correctOption.text,
        explanation: explanation
      };
    }
  }
};

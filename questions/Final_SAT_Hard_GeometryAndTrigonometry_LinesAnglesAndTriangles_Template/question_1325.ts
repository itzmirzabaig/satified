import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1325
 * Skill: Lines Angles And Triangles (Similar Triangles)
 * Difficulty: Hard
 *
 * Description: Determine the measure of a corresponding angle in similar triangles given a scale factor.
 * Fixes:
 * - Fixed LaTeX formatting for degrees (`^\\circ` inside `$`).
 * - Fixed angle symbol (`\\angle`).
 * - Review fix: the explanation used raw <b> and <br/> tags and display math, so it
 *   rendered with big gaps and bold text, and wrong choices had no reasons. Distractors
 *   were the angle divided by the scale factor but ROUNDED (a student dividing 37 by 3
 *   does not get 12), half the angle ("random logic"), and +10 fallbacks. Now every wrong
 *   choice is a real slip (angle times k, angle divided by k with an exact quotient,
 *   supplement, complement), choices are distinct by a redraw loop, the asked angle and
 *   the side pair vary between draws, and the explanation is plain sentences.
 */
export const generator_1325 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const first = ['X', 'Y', 'Z'];
    const second = ['R', 'S', 'T'];
    const sides: [number, number][] = [[0, 1], [1, 2], [0, 2]];

    let k = 2, angle = 30;
    let wrong: { value: number; reason: string }[] = [];
    for (let t = 0; t < 200; t++) {
      k = getRandomInt(2, 4);
      // angle is a multiple of k, so angle / k is an exact whole number,
      // and k * angle stays below 180
      const m = getRandomInt(Math.ceil(15 / k), Math.floor(45 / k));
      angle = k * m;
      if (k * angle >= 180) continue;
      const pool = [
        { value: k * angle, reason: `${k * angle} is the given angle multiplied by the scale factor ${k}, but a scale factor changes side lengths, not angle measures` },
        { value: angle / k, reason: `${angle / k} is the given angle divided by the scale factor ${k}, but a scale factor changes side lengths, not angle measures` },
        { value: 180 - angle, reason: `${180 - angle} is the supplement of the given angle, $180 - ${angle}$, but corresponding angles of similar triangles are equal, not supplementary` },
        { value: 90 - angle, reason: `${90 - angle} is the complement of the given angle, $90 - ${angle}$, but corresponding angles of similar triangles are equal, not complementary` }
      ];
      const pick = shuffle(pool).slice(0, 3);
      const vals = new Set([angle, ...pick.map(p => p.value)]);
      if (vals.size === 4 && pick.every(p => p.value > 0)) { wrong = pick; break; }
    }
    if (wrong.length !== 3) {
      k = 3; angle = 27;
      wrong = [
        { value: 81, reason: `81 is the given angle multiplied by the scale factor 3, but a scale factor changes side lengths, not angle measures` },
        { value: 153, reason: `153 is the supplement of the given angle, $180 - 27$, but corresponding angles of similar triangles are equal, not supplementary` },
        { value: 63, reason: `63 is the complement of the given angle, $90 - 27$, but corresponding angles of similar triangles are equal, not complementary` }
      ];
    }

    // which vertex's angle is given / asked, and which pair of sides the scale factor uses
    const vi = getRandomInt(0, 2);
    const [s0, s1] = sides[getRandomInt(0, 2)];
    const smallSide = `${first[s0]}${first[s1]}`;
    const bigSide = `${second[s0]}${second[s1]}`;
    const givenV = first[vi];
    const askedV = second[vi];

    const optionsData = [
      { text: `$${angle}^\\circ$`, isCorrect: true, reason: '' },
      ...wrong.map(w => ({ text: `$${w.value}^\\circ$`, isCorrect: false, reason: w.reason }))
    ];
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `Triangle $XYZ$ is similar to triangle $RST$ such that $X$, $Y$, and $Z$ correspond to $R$, $S$, and $T$, respectively. The measure of $\\angle ${givenV}$ is $${angle}^\\circ$ and $${k}${smallSide} = ${bigSide}$. What is the measure of $\\angle ${askedV}$?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation:
        `Choice ${correctOption.letter} is correct. ` +
        `In similar triangles, corresponding side lengths are proportional and corresponding angles are congruent. ` +
        `Since $${givenV}$ corresponds to $${askedV}$, $\\angle ${askedV}$ has the same measure as $\\angle ${givenV}$, which is $${angle}^\\circ$. ` +
        `The equation $${k}${smallSide} = ${bigSide}$ says triangle $RST$ has sides ${k} times as long as triangle $XYZ$, which changes the side lengths but not the angle measures. ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

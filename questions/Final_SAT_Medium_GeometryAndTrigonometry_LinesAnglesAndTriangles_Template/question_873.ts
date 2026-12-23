import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 873
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angles: 40-50 and 85-95 degrees]
 * - Difficulty factors: [AA similarity, determining sufficiency of information]
 * - Distractor patterns: [A: redundant info, B: redundant info, C: redundant info]
 * - Constraints: [AA similarity requires only two angles]
 * - Question type: [No Figure→Multiple Choice Text]
 * - Figure generation: [null]
 */

export const generator_873 = {
  metadata: {
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1344): every draw gave two matching pairs of angles, so the answer was always
  // "No additional information is needed"; the wrong choices had copy-paste reasons that named no
  // values (two were identical); the explanation used a hyphenated "Angle-Angle" and wrote the
  // angle measures as plain text outside math. Now the given angles vary: sometimes two pairs
  // already match (possibly through the third angle, found from the angle sum of $180^{\circ}$)
  // and sometimes only one pair is known, so a second angle of triangle $RST$ is needed. Each
  // wrong choice is a real slip with a reason that names its values.
  generate: (): QuestionData => {
    const def = ['D', 'E', 'F'];
    const rst = ['R', 'S', 'T'];

    // STEP 1: Angles of triangle DEF: D and E are given, F follows from the angle sum.
    let angles: number[];
    do {
      const d = getRandomInt(30, 70);
      const e = getRandomInt(40, 100);
      angles = [d, e, 180 - d - e];
    } while (angles[2] < 25 || new Set(angles).size !== 3);
    const [angleD, angleE, angleF] = angles;
    const deg = (n: number) => `${n}^{\\circ}`;
    const fCalc = `$m\\angle F = 180^{\\circ} - ${deg(angleD)} - ${deg(angleE)} = ${deg(angleF)}$`;

    const enough = Math.random() < 0.5;
    let rstGiven: number[];
    if (enough) {
      // Two angles of RST match the angles of DEF in the same positions.
      rstGiven = getRandomElement([[0, 1], [0, 2], [1, 2]]);
    } else {
      // Only one angle of RST is given; it matches the angle of DEF in the same position.
      rstGiven = [getRandomInt(0, 2)];
    }
    const rstUnknown = [0, 1, 2].filter(i => !rstGiven.includes(i));
    const rstText = rstGiven.length === 2
      ? `the measure of angle $${rst[rstGiven[0]]}$ is $${deg(angles[rstGiven[0]])}$ and the measure of angle $${rst[rstGiven[1]]}$ is $${deg(angles[rstGiven[1]])}$`
      : `the measure of angle $${rst[rstGiven[0]]}$ is $${deg(angles[rstGiven[0]])}$`;
    const usesF = rstGiven.includes(2);

    // STEP 2: Options and explanation for each case.
    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let work: string;
    const noneText = 'No additional information is needed.';
    if (enough) {
      const u = rstUnknown[0];
      const pairs = rstGiven.map(i => `angles $${def[i]}$ and $${rst[i]}$ both measure $${deg(angles[i])}$`).join(', and ');
      work = `${usesF ? `The angle measures of a triangle sum to $180^{\\circ}$, so ${fCalc}. Now ` : 'In these triangles, '}${pairs}. Two pairs of corresponding angles are congruent, so triangle $DEF$ is similar to triangle $RST$ by the AA similarity criterion, and no additional information is needed.`;
      optionsData = [
        { text: noneText, isCorrect: true, reason: '' },
        { text: `The measure of angle $F$`, isCorrect: false, reason: usesF
            ? `the measure of angle $F$ is not additional information: it is already known from the angle sum, ${fCalc}`
            : `the measure of angle $F$ can already be found from the angle sum, ${fCalc}, and it is not needed because two pairs of angles already match` },
        { text: `The measure of angle $${rst[u]}$`, isCorrect: false, reason: `the measure of angle $${rst[u]}$ is not needed; the two given angles of triangle $RST$ already match two angles of triangle $DEF$, so angle $${rst[u]}$ must measure $${deg(angles[u])}$` },
        { text: `The measure of angle $F$ and the measure of angle $${rst[u]}$`, isCorrect: false, reason: usesF
            ? `angle $F$ is already known to measure $${deg(angleF)}$ from the angle sum, and angle $${rst[u]}$ is not needed because two congruent pairs already prove similarity by AA`
            : `the third pair of angles is not needed: once two pairs are congruent, angles $F$ and $T$ must both measure $${deg(angleF)}$, so two pairs already prove similarity by AA` }
      ];
    } else {
      const g = rstGiven[0];
      const ask = getRandomElement(rstUnknown);
      const other = rstUnknown.find(i => i !== ask)!;
      work = `${usesF ? `The angle measures of a triangle sum to $180^{\\circ}$, so ${fCalc}, which matches angle $T$. ` : ''}Only one pair of corresponding angles is known to be congruent: angles $${def[g]}$ and $${rst[g]}$ both measure $${deg(angles[g])}$. One pair of angles is not enough to decide similarity, because the other two angles of triangle $RST$ could be any pair of angles with a sum of $${deg(180 - angles[g])}$. If the measure of angle $${rst[ask]}$ is known, then $m\\angle ${rst[other]} = 180^{\\circ} - ${deg(angles[g])} - m\\angle ${rst[ask]}$, so all three angles of triangle $RST$ are known and can be compared with $${deg(angleD)}$, $${deg(angleE)}$, and $${deg(angleF)}$. Therefore, the measure of angle $${rst[ask]}$ is the information needed.`;
      optionsData = [
        { text: `The measure of angle $${rst[ask]}$`, isCorrect: true, reason: '' },
        { text: noneText, isCorrect: false, reason: `only one pair of angles, $${def[g]}$ and $${rst[g]}$ at $${deg(angles[g])}$, is known to be congruent, and the AA criterion needs two pairs` },
        { text: `The measure of angle $F$`, isCorrect: false, reason: usesF
            ? `the measure of angle $F$ is already known from the angle sum, ${fCalc}, and it tells nothing more about triangle $RST$`
            : `the measure of angle $F$ can already be found from the angle sum, ${fCalc}, and it tells nothing more about triangle $RST$` },
        { text: `The lengths of sides $DE$ and $RS$`, isCorrect: false, reason: `one pair of side lengths gives a single ratio and says nothing about a second pair of angles, so it cannot decide whether the triangles are similar` }
      ];
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In triangle $DEF$, the measure of angle $D$ is $${deg(angleD)}$ and the measure of angle $E$ is $${deg(angleE)}$. In triangle $RST$, ${rstText}. Which of the following additional pieces of information is needed to determine whether triangle $DEF$ is similar to triangle $RST$, with $D$, $E$, and $F$ corresponding to $R$, $S$, and $T$, respectively?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${work} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

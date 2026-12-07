import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



/**
 * Question 1301
 *
 * ORIGINAL ANALYSIS:
 * - Number ranges: [angle: 30°, radius: 18]
 * - Difficulty factors: [Isosceles triangle, central angle calculation, arc length]
 * - Distractor patterns: [Using wrong angle, forgetting to convert to arc length]
 * - Constraints: [Triangle with two radii]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Circle with triangle, arc]
 *
 * Intent: O is the center of a circle; A and B lie on the circle so OA and OB
 * are radii of length r. Triangle OAB is isosceles with base angles m∠OAB =
 * m∠OBA = baseAngle, so the central angle m∠AOB = 180 − 2·baseAngle. The length
 * of minor arc AB = 2πr · (centralAngle/360) = (centralAngle·r/180)·π.
 */

export const generator_1301 = {
  metadata: {
    id: "1301",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

    // Format a coefficient of pi given as the fraction numTimes/180 (reduced).
    // e.g. (130*10, 180) -> "\\frac{65\\pi}{9}"; (90*12,180) -> "6\\pi".
    const piCoeff = (numTimes: number): string => {
      const g = gcd(Math.abs(numTimes), 180);
      const num = numTimes / g;
      const den = 180 / g;
      return den === 1 ? `${num}\\pi` : `\\frac{${num}\\pi}{${den}}`;
    };

    // STEP 1: base angle of the isosceles triangle, and radius.
    const baseAngle = getRandomElement([25, 30, 35, 40, 45]);
    const r = getRandomInt(10, 25);

    // STEP 2: central angle (isosceles triangle: base angles equal).
    const centralAngle = 180 - 2 * baseAngle;

    // STEP 3: exact arc-length coefficients of pi (numerator over 180).
    // Correct: minor arc uses the central angle.
    const correctText = piCoeff(centralAngle * r);
    // Distractor A: uses the base angle instead of the central angle.
    const distA = piCoeff(baseAngle * r);
    // Distractor C: uses 180 - baseAngle (wrong angle measure).
    const distC = piCoeff((180 - baseAngle) * r);
    // Distractor D: uses the major arc (360 - central angle).
    const distD = piCoeff((360 - centralAngle) * r);

    // These four exact rational coefficients are distinct for every draw in the
    // declared ranges (baseAngle in {25,30,35,40,45}, r in [10,25]) — verified
    // exhaustively. The Set guard below is a defensive assertion only.
    const optionTexts = [distA, correctText, distC, distD];
    if (new Set(optionTexts).size !== 4) {
      // Unreachable for the declared ranges; keeps the render safe if ranges change.
      return generator_1301.generate();
    }

    // STEP 4: figure — circle centered at O with radii OA and OB, chord AB, and
    // minor arc AB. Before: the viewBox was wider than tall but the circle was
    // scaled to the width, so its top and bottom were cut off, and chord AB was
    // missing although the stem gives angle OAB. Now the drawing is square, the
    // whole circle fits, and triangle OAB is drawn in full.
    const S = 340, C0 = S / 2, rPix = 120;
    const px = (deg: number, rad: number) => C0 + rad * Math.cos(deg * Math.PI / 180);
    const py = (deg: number, rad: number) => C0 - rad * Math.sin(deg * Math.PI / 180);
    const half = centralAngle / 2;
    const aDeg = 90 + half, bDeg = 90 - half;
    const Ax = px(aDeg, rPix), Ay = py(aDeg, rPix);
    const Bx = px(bDeg, rPix), By = py(bDeg, rPix);
    // Minor arc from A to B (short way over the top): large-arc-flag 0, sweep 1.
    const arcPath = `M ${Ax.toFixed(2)} ${Ay.toFixed(2)} A ${rPix} ${rPix} 0 0 1 ${Bx.toFixed(2)} ${By.toFixed(2)}`;
    // Radius label: beside the midpoint of OA, pushed away from the triangle.
    const lDeg = aDeg + 90;
    const rLx = (C0 + Ax) / 2 + 14 * Math.cos(lDeg * Math.PI / 180);
    const rLy = (C0 + Ay) / 2 - 14 * Math.sin(lDeg * Math.PI / 180);

    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 0 ${S} ${S}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<circle cx="${C0}" cy="${C0}" r="${rPix}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<path d="${arcPath}" fill="none" stroke="currentColor" stroke-width="3.5"/>` +
      `<line x1="${C0}" y1="${C0}" x2="${Ax.toFixed(2)}" y2="${Ay.toFixed(2)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${C0}" y1="${C0}" x2="${Bx.toFixed(2)}" y2="${By.toFixed(2)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<line x1="${Ax.toFixed(2)}" y1="${Ay.toFixed(2)}" x2="${Bx.toFixed(2)}" y2="${By.toFixed(2)}" stroke="currentColor" stroke-width="1.5"/>` +
      `<circle cx="${C0}" cy="${C0}" r="3.5" fill="currentColor"/>` +
      `<circle cx="${Ax.toFixed(2)}" cy="${Ay.toFixed(2)}" r="3.5" fill="currentColor"/>` +
      `<circle cx="${Bx.toFixed(2)}" cy="${By.toFixed(2)}" r="3.5" fill="currentColor"/>` +
      `<text x="${C0}" y="${C0 + 22}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">O</text>` +
      `<text x="${px(aDeg, rPix + 18).toFixed(2)}" y="${(py(aDeg, rPix + 18) + 5).toFixed(2)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${px(bDeg, rPix + 18).toFixed(2)}" y="${(py(bDeg, rPix + 18) + 5).toFixed(2)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${rLx.toFixed(2)}" y="${(rLy + 5).toFixed(2)}" text-anchor="middle" font-size="15" fill="currentColor">${r}</text>` +
      `</svg></div>`;

    // STEP 5: assemble options, shuffle, derive letters after shuffle.
    // Before: the reasons did not name their values; the stem said "the circle
    // above". Now each reason starts with its value and the angle it used.
    const optionsData = [
      { text: `$${distA}$`, isCorrect: false, reason: `$${distA}$ is the length of an arc with a central angle of $${baseAngle}^{\\circ}$, which is the measure of angle $OAB$, not of the central angle $AOB$` },
      { text: `$${correctText}$`, isCorrect: true, reason: '' },
      { text: `$${distC}$`, isCorrect: false, reason: `$${distC}$ uses a central angle of $180^{\\circ} - ${baseAngle}^{\\circ} = ${180 - baseAngle}^{\\circ}$, which subtracts only one of the two equal base angles of triangle $OAB$` },
      { text: `$${distD}$`, isCorrect: false, reason: `$${distD}$ is the length of the major arc $AB$, which has a central angle of $360^{\\circ} - ${centralAngle}^{\\circ} = ${360 - centralAngle}^{\\circ}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOpt = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `In the figure shown, point $O$ is the center of the circle and points $A$ and $B$ lie on the circle. The measure of $\\angle OAB$ is $${baseAngle}^{\\circ}$, and the length of $\\overline{OA}$ is $${r}$. What is the length of minor arc $AB$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOpt.text,
      explanation: `Choice ${correctOpt.letter} is correct. Because $\\overline{OA}$ and $\\overline{OB}$ are both radii of the circle, they have the same length, so triangle $OAB$ is isosceles and its base angles are equal: $m\\angle OAB = m\\angle OBA = ${baseAngle}^{\\circ}$. The angles of a triangle add to $180^{\\circ}$, so the central angle is $m\\angle AOB = 180^{\\circ} - 2(${baseAngle}^{\\circ}) = ${centralAngle}^{\\circ}$. The length of minor arc $AB$ is the fraction $\\frac{${centralAngle}}{360}$ of the circumference, $2\\pi(${r})$, so it is $2\\pi(${r}) \\cdot \\frac{${centralAngle}}{360} = ${correctText}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

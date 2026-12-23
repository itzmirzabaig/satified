import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 863
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [arc lengths: double-digit (39) and triple-digit (195)]
 * - Difficulty factors: [Understanding minor/major arcs, circumference concept]
 * - Distractor patterns: [A=just minor arc, B=difference of arcs, C=just major arc, D=correct sum]
 * - Constraints: [Minor arc + Major arc = Circumference]
 * - Question type: [Text→Multiple Choice Text]
 * - Figure generation: [None]
 */

export const generator_863 = {
  metadata: {
    id: "863",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },
  
  // Fixed (Q1334): the stem said "the circle shown" but no figure was drawn; wrong choices used
  // "incorrect;" with reasons that named no values (one said the difference "has no geometric
  // significance"); and every draw asked for the circumference with the same letters and units.
  // Now a to-scale figure (arc MN drawn in proportion to its length, currentColor for dark mode)
  // is shown, it asks for the circumference, the major arc or the minor arc, letters and units
  // vary, and each wrong choice is a real slip whose reason names its value.
  generate: (): QuestionData => {
    // STEP 1: Random arc lengths (double digit minor arc, triple digit major arc, as in the original).
    // The minor arc is always shorter than the major arc (80 < 100), so "minor" and "major" stay true.
    const minorArc = getRandomInt(20, 80);
    let majorArc = getRandomInt(100, 250);
    // Guard: in circumference mode the difference choice (major - minor) equals the minor arc
    // exactly when major = 2 * minor. Redraw (bounded) so all four choices are distinct by value.
    let tries = 0;
    while (majorArc === 2 * minorArc && tries++ < 50) {
      majorArc = getRandomInt(100, 250);
    }
    const circumference = minorArc + majorArc;

    const [p1, p2, p3] = getRandomElement([['M', 'N', 'P'], ['F', 'G', 'H'], ['R', 'S', 'T'], ['J', 'K', 'L']]);
    const unit = getRandomElement(['centimeters', 'inches', 'meters', 'feet']);
    const minorName = `minor arc $${p1}${p2}$`;
    const majorName = `major arc $${p1}${p3}${p2}$`;
    const mode = getRandomElement(['circumference', 'major', 'minor'] as const);

    let questionText = '';
    let solution = '';
    let answer = 0;
    let optionsData: { text: string; isCorrect: boolean; reason: string }[] = [];
    const intro = `Points $${p1}$, $${p2}$, and $${p3}$ lie on the circle shown.`;

    if (mode === 'circumference') {
      answer = circumference;
      questionText = `${intro} On this circle, ${minorName} has a length of $${minorArc}$ ${unit} and ${majorName} has a length of $${majorArc}$ ${unit}. What is the circumference, in ${unit}, of the circle?`;
      solution = `The circumference of a circle is the total distance around the circle. Together, ${minorName} and ${majorName} make up the whole circle, so the circumference is the sum of their lengths: $${minorArc} + ${majorArc} = ${circumference}$. The circumference is $${circumference}$ ${unit}.`;
      optionsData = [
        { text: `$${circumference}$`, isCorrect: true, reason: '' },
        { text: `$${minorArc}$`, isCorrect: false, reason: `$${minorArc}$ is the length of ${minorName} alone, which is only part of the circle` },
        { text: `$${majorArc}$`, isCorrect: false, reason: `$${majorArc}$ is the length of ${majorName} alone, which leaves out ${minorName}` },
        { text: `$${majorArc - minorArc}$`, isCorrect: false, reason: `$${majorArc - minorArc}$ is $${majorArc} - ${minorArc}$, which subtracts the length of the minor arc from the length of the major arc instead of adding the two lengths` },
      ];
    } else {
      // Ask for one arc, given the circumference and the other arc.
      const askMajor = mode === 'major';
      const askedName = askMajor ? majorName : minorName;
      const givenName = askMajor ? minorName : majorName;
      const given = askMajor ? minorArc : majorArc;
      answer = askMajor ? majorArc : minorArc;
      questionText = `${intro} The circumference of the circle is $${circumference}$ ${unit}, and ${givenName} has a length of $${given}$ ${unit}. What is the length, in ${unit}, of ${askedName}?`;
      solution = `Together, ${minorName} and ${majorName} make up the whole circle, so their lengths add up to the circumference. The length of ${askedName} is the circumference minus the length of ${givenName}: $${circumference} - ${given} = ${answer}$. The length of ${askedName} is $${answer}$ ${unit}.`;
      optionsData = [
        { text: `$${answer}$`, isCorrect: true, reason: '' },
        { text: `$${circumference + given}$`, isCorrect: false, reason: `$${circumference + given}$ is $${circumference} + ${given}$, which adds the length of ${givenName} to the circumference instead of subtracting it` },
        { text: `$${given}$`, isCorrect: false, reason: `$${given}$ is the length of ${givenName}, not ${askedName}` },
        { text: `$${circumference}$`, isCorrect: false, reason: `$${circumference}$ is the circumference, the distance around the whole circle, which still includes ${givenName}` },
      ];
    }

    // STEP 2: Figure drawn to scale: the central angle of the minor arc is 360 * minor / circumference.
    const W = 240, cx = 120, cy = 120, r = 88;
    const theta = (360 * minorArc) / circumference;           // degrees, between about 26 and 160
    const mid = getRandomElement([90, 30, 150, 210, 270, 330]); // direction of the minor arc's midpoint
    const pt = (deg: number, rad: number) => {
      const t = (deg * Math.PI) / 180;
      return { x: +(cx + rad * Math.cos(t)).toFixed(1), y: +(cy - rad * Math.sin(t)).toFixed(1) };
    };
    const a1 = mid + theta / 2, a2 = mid - theta / 2, a3 = mid + 180; // P sits halfway along the major arc
    const pts = [
      { label: p1, at: pt(a1, r), lab: pt(a1, r + 17) },
      { label: p2, at: pt(a2, r), lab: pt(a2, r + 17) },
      { label: p3, at: pt(a3, r), lab: pt(a3, r + 17) },
    ];
    const figureCode = `<div style="width:100%;max-width:460px;margin:0 auto;">
  <svg viewBox="0 0 ${W} ${W}" style="width:100%;max-width:260px;height:auto;display:block;margin:0 auto;color:inherit;font-family:sans-serif;" role="img" aria-label="A circle with points ${p1}, ${p2}, and ${p3} on it">
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="currentColor" stroke-width="2"/>
${pts.map(p => `    <circle cx="${p.at.x}" cy="${p.at.y}" r="4" fill="currentColor"/>
    <text x="${p.lab.x}" y="${p.lab.y}" text-anchor="middle" dominant-baseline="central" font-size="17" font-style="italic" fill="currentColor">${p.label}</text>`).join('\n')}
  </svg>
</div>`;

    // STEP 3: Shuffle and assign letters
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 4: Return question data
    return {
      questionText,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. ${solution} ` +
        incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')
    };
  }
};

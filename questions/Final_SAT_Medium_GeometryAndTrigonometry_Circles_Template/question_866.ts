import { getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 866
 *
 * ANALYSIS:
 * - Skill: Circle Geometry (Angles, Radians)
 * - Intent:
 *   - Points T, O, P lie on a straight line (a diameter through center O).
 *   - Angles POQ and ROT are given and equal (symmetric about the perpendicular).
 *   - Angle QOR = 180 - (POQ + ROT) = 180 - 2*side.
 *   - Convert QOR to radians.
 * - Repair notes:
 *   - Old distractors collided with the correct answer for two scenarios
 *     (side=45 gave 2*side=90=qor; side=60 gave side=60=qor), producing
 *     DUP_OPTIONS and, downstream, a LETTER_MISMATCH (the duplicated correct
 *     option shifted which index the grader resolved to).
 *   - Rebuilt distractors from a fixed pool of standard radian measures with the
 *     correct answer removed, then shuffled — guaranteeing 4 distinct options
 *     with the correct one unique for every scenario.
 */

// Helper to simplify fractions
const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b));

// Render (num/den) * pi as a reduced radian fraction in LaTeX (no $ wrapper).
const piFracTex = (numIn: number, denIn: number): string => {
  const g = gcd(numIn, denIn);
  const num = numIn / g;
  const den = denIn / g;
  if (den === 1) return num === 1 ? `\\pi` : `${num}\\pi`;
  return num === 1 ? `\\frac{\\pi}{${den}}` : `\\frac{${num}\\pi}{${den}}`;
};

export const generator_866 = {
  metadata: {
    id: "866",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Circles",
    difficulty: "Medium"
  },

  // Fixed (Q1337): the stem said "In the xy-plane above" (there are no axes, and "above" is not
  // used), only four answer values ever appeared with the two given angles always equal, and most
  // wrong choices were random pool values with reasons like "the radian measure of 135 degrees,
  // which is not the measure of QOR" (no real slip, degrees outside math). Now the two given
  // angles are drawn separately (QOR takes many values), the figure is drawn to scale with labels
  // set outside the circle, and every wrong choice is a real slip (sum not subtracted from 180,
  // only one angle subtracted, pi/360 used to convert, or a given angle converted instead) with
  // a reason naming its values.
  generate: (): QuestionData => {
    // STEP 1: Draw the two given angles. QOR = 180 - a - b is at least 30 degrees, and the
    // draw is repeated until at least three distinct slips differ from the answer.
    const angleSet = [15, 30, 45, 60, 75]; // multiples of 15 keep every radian answer in twelfths or simpler
    type Slip = { num: number; den: number; reason: string };
    let a = 0;
    let b = 0;
    let qor = 0;
    let slips: Slip[] = [];
    let guard = 0;
    do {
      a = getRandomElement(angleSet);
      b = getRandomElement(angleSet);
      qor = 180 - a - b;
      if (qor < 30) continue;
      // Each slip is (num/den) * pi radians. Order is the priority used to pick three.
      const candidates: Slip[] = [
        { num: a + b, den: 180, reason: `this is the radian measure of $${a}^\\circ+${b}^\\circ=${a + b}^\\circ$, the sum of the two given angles, which still must be subtracted from $180^\\circ$` },
        ...shuffle([
          { num: 180 - a, den: 180, reason: `this is the radian measure of $\\angle QOT$, which is $180^\\circ-${a}^\\circ=${180 - a}^\\circ$; the measure of $\\angle ROT$ was not subtracted` },
          { num: 180 - b, den: 180, reason: `this is the radian measure of $\\angle POR$, which is $180^\\circ-${b}^\\circ=${180 - b}^\\circ$; the measure of $\\angle POQ$ was not subtracted` }
        ]),
        { num: qor, den: 360, reason: `this results from multiplying $${qor}^\\circ$ by $\\frac{\\pi}{360}$ instead of $\\frac{\\pi}{180}$` },
        { num: a, den: 180, reason: `this is the radian measure of $\\angle POQ$, which is $${a}^\\circ$, not of $\\angle QOR$` },
        { num: b, den: 180, reason: `this is the radian measure of $\\angle ROT$, which is $${b}^\\circ$, not of $\\angle QOR$` }
      ];
      // Keep slips distinct by value from the answer and from each other.
      const seen = new Set<string>([piFracTex(qor, 180)]);
      slips = [];
      for (const c of candidates) {
        const key = piFracTex(c.num, c.den);
        if (seen.has(key)) continue;
        seen.add(key);
        slips.push(c);
      }
    } while ((qor < 30 || slips.length < 3) && guard++ < 200);
    const chosen = slips.slice(0, 3);
    const correctTex = piFracTex(qor, 180);

    const optionsData = [
      { text: `$${correctTex}$`, isCorrect: true, reason: '' },
      ...chosen.map(s => ({ text: `$${piFracTex(s.num, s.den)}$`, isCorrect: false, reason: s.reason }))
    ];

    // STEP 2: Shuffle and assign letters (letters known only after shuffling).
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));
    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    // STEP 3: Figure drawn to scale. P at 0 deg, Q at a deg, R at (180 - b) deg, T at 180 deg,
    // so angle POQ = a, angle ROT = b, and angle QOR = 180 - a - b. Labels sit outside the
    // circle along each radius so they never touch the segments.
    const S = 300;
    const cx = 150;
    const cy = 150;
    const rad = 110;
    const toRad = (d: number) => (d * Math.PI) / 180;
    const ptX = (d: number, rr: number) => (cx + rr * Math.cos(toRad(d))).toFixed(1);
    const ptY = (d: number, rr: number) => (cy - rr * Math.sin(toRad(d))).toFixed(1);
    const pts = [
      { name: 'P', deg: 0 },
      { name: 'Q', deg: a },
      { name: 'R', deg: 180 - b },
      { name: 'T', deg: 180 }
    ];
    let marks = '';
    for (const p of pts) {
      marks += `<circle cx="${ptX(p.deg, rad)}" cy="${ptY(p.deg, rad)}" r="3.5" fill="currentColor"/>`;
      marks += `<text x="${ptX(p.deg, rad + 16)}" y="${(Number(ptY(p.deg, rad + 16)) + 5).toFixed(1)}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">${p.name}</text>`;
    }
    const figureCode = `<div style="width:100%;max-width:300px;margin:0 auto;">` +
      `<svg viewBox="0 0 ${S} ${S}" style="width:100%;height:auto;display:block;font-family:sans-serif;user-select:none;" xmlns="http://www.w3.org/2000/svg">` +
      `<circle cx="${cx}" cy="${cy}" r="${rad}" fill="none" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${ptX(180, rad)}" y1="${ptY(180, rad)}" x2="${ptX(0, rad)}" y2="${ptY(0, rad)}" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${cx}" y1="${cy}" x2="${ptX(a, rad)}" y2="${ptY(a, rad)}" stroke="currentColor" stroke-width="2"/>` +
      `<line x1="${cx}" y1="${cy}" x2="${ptX(180 - b, rad)}" y2="${ptY(180 - b, rad)}" stroke="currentColor" stroke-width="2"/>` +
      `<circle cx="${cx}" cy="${cy}" r="3.5" fill="currentColor"/>` +
      `<text x="${cx}" y="${cy + 22}" text-anchor="middle" font-size="16" font-style="italic" fill="currentColor">O</text>` +
      marks +
      `</svg></div>`;

    // STEP 4: Explanation from the same live values.
    const explanation = `Choice ${correctOption.letter} is correct. Points $P$, $O$, and $T$ lie on a straight line, so $m\\angle POQ+m\\angle QOR+m\\angle ROT=180^\\circ$. Substituting $m\\angle POQ=${a}^\\circ$ and $m\\angle ROT=${b}^\\circ$ gives $m\\angle QOR=180^\\circ-${a}^\\circ-${b}^\\circ=${qor}^\\circ$. To convert degrees to radians, multiply by $\\frac{\\pi}{180}$: $${qor}\\cdot\\frac{\\pi}{180}=${correctTex}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `In the figure, points $P$, $Q$, $R$, and $T$ lie on the circle with center $O$, and points $P$, $O$, and $T$ lie on a straight line. The measure of $\\angle POQ$ is $${a}^\\circ$, and the measure of $\\angle ROT$ is $${b}^\\circ$. What is the measure, in radians, of $\\angle QOR$?`,
      figureCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation
    };
  }
};

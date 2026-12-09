import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1350
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [AB: 10√37, BC: 24√37]
 * - Difficulty factors: [Pythagorean theorem with radicals, simplifying radical expressions]
 * - Constraints: [Must recognize 10-24-26 Pythagorean triple scaled by √37]
 * - Question type: [Figure→Multiple Choice Text]
 * - Figure generation: [Right triangle with right angle at B]
 *
 * FIXED (italicized, crambled-together text — same as Q1333/Q1337/Q1342/
 * Q1345): the stem, explanation, and options wrote LaTeX commands with FOUR
 * backslashes (\\\\sqrt, \\\\cdot) — two at runtime — so inside $...$ the
 * renderer treated \\ as a row break and printed the command names as italic
 * math text ("sqrt"). The four option strings ALSO had no $...$ delimiters
 * at all, so they could never render as math regardless (the Question 1340
 * lesson: options need delimiters; Question 1457's delimited options render
 * fine). Now two-backslash form throughout and every option wrapped in
 * $...$. No question logic changed.
 */

export const generator_1350 = {
  metadata: {
    id: "1350",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Original: AB = 10√37, BC = 24√37
    // AC² = (10√37)² + (24√37)² = 100×37 + 576×37 = 37(676) = 37×26²
    // AC = 26√37
    
    // Generate using Pythagorean triple scaled by radical
    const triple = getRandomElement([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25]
    ]) as [number, number, number];
    
    // Random square-free number for radical
    const squareFreeRadicals = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 17, 19, 23, 29, 31, 37, 41, 43, 47];
    const radicand = getRandomElement(squareFreeRadicals);
    
    const leg1 = triple[0];
    const leg2 = triple[1];
    const hypotenuse = triple[2];

    // ── Figure: proportional right triangle ABC, right angle at B ────────────
    // B bottom-left (right-angle vertex), C bottom-right (BC horizontal =
    // leg2√r), A above B (AB vertical = leg1√r). Legs are scaled so
    // AB : BC = leg1 : leg2, matching the stated side lengths.
    const W = 420, H = 300, P = 46;
    const spanX = W - 2 * P, spanY = H - 2 * P;
    const k = Math.min(spanX / leg2, spanY / leg1);
    const legX = leg2 * k; // horizontal leg BC
    const legY = leg1 * k; // vertical leg AB
    const bx = P, by = H - P;             // B (right-angle vertex)
    const cx = P + legX, cy = by;         // C
    const ax = P, ay = by - legY;         // A
    const rm = 15;                        // right-angle square size
    const vbTop = Math.floor(ay - 28);   // crop the empty space above a flat triangle
    const mafsCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0 ${vbTop} ${W} ${H - vbTop}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">` +
      `<polygon points="${bx},${by} ${cx},${cy} ${ax},${ay}" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>` +
      `<path d="M ${bx + rm} ${by} L ${bx + rm} ${by - rm} L ${bx} ${by - rm}" fill="none" stroke="currentColor" stroke-width="1.5"/>` +
      `<text x="${bx - 12}" y="${by + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">B</text>` +
      `<text x="${cx + 12}" y="${cy + 18}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">C</text>` +
      `<text x="${ax - 12}" y="${ay - 6}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">A</text>` +
      `<text x="${ax - 6}" y="${(by + ay) / 2 + 4}" text-anchor="end" font-size="13" fill="currentColor">${leg1}√${radicand}</text>` +
      `<text x="${(bx + cx) / 2}" y="${by + 20}" text-anchor="middle" font-size="12" fill="currentColor">${leg2}√${radicand}</text>` +
      `</svg></div>`;

    // Generate options — each wrapped in $...$ so the option renderer
    // displays them as math (bare strings render as literal text).
    // FIXED (review of site question 877): one wrong choice subtracted the legs, which
    // showed "1\sqrt{r}" for the 3, 4, 5 triple; reasons were generic ("incorrect radical
    // manipulation") and named no values; 8² + 15² sat outside math; the figure used a
    // blue fill. Now the wrong choices are real slips with their values: adding the
    // legs, squaring a\sqrt{r} as a times r (forgetting to square the coefficient), and
    // squaring \sqrt{r} as r squared; the figure uses currentColor.
    const r = radicand;
    const correctAnswer = `$${hypotenuse}\\sqrt{${r}}$`;
    const optAdd = `$${leg1 + leg2}\\sqrt{${r}}$`;
    const optNoSquare = `$\\sqrt{${leg1 + leg2} \\cdot ${r}}$`;
    const optRSquared = `$${hypotenuse * r}$`;

    const optionsData = [
      { text: correctAnswer, isCorrect: true, reason: '' },
      { text: optAdd, isCorrect: false, reason: `$${leg1 + leg2}\\sqrt{${r}}$ is the sum of the two legs, $${leg1}\\sqrt{${r}} + ${leg2}\\sqrt{${r}}$; the hypotenuse is found with the Pythagorean theorem, not by adding the legs` },
      { text: optNoSquare, isCorrect: false, reason: `$\\sqrt{${leg1 + leg2} \\cdot ${r}}$ comes from squaring $${leg1}\\sqrt{${r}}$ as $${leg1}(${r})$ and $${leg2}\\sqrt{${r}}$ as $${leg2}(${r})$, squaring only the radical and not the coefficients ${leg1} and ${leg2}` },
      { text: optRSquared, isCorrect: false, reason: `$${hypotenuse * r}$ comes from squaring $\\sqrt{${r}}$ as $${r}^2$ instead of ${r}, which gives $AC^2 = ${hypotenuse * hypotenuse}(${r})^2$ and $AC = ${hypotenuse}(${r}) = ${hypotenuse * r}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    const explanation = `Choice ${correctOption.letter} is correct. Since angle $B$ is a right angle, $AC$ is the hypotenuse, and by the Pythagorean theorem $AC^2 = AB^2 + BC^2 = (${leg1}\\sqrt{${r}})^2 + (${leg2}\\sqrt{${r}})^2 = ${leg1 * leg1}(${r}) + ${leg2 * leg2}(${r}) = ${leg1 * leg1 + leg2 * leg2}(${r})$. Since $${leg1 * leg1 + leg2 * leg2} = ${hypotenuse}^2$, it follows that $AC^2 = ${hypotenuse}^2(${r})$, so $AC = ${hypotenuse}\\sqrt{${r}}$. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: `In triangle $ABC$, angle $B$ is a right angle. The length of side $AB$ is $${leg1}\\sqrt{${radicand}}$ and the length of side $BC$ is $${leg2}\\sqrt{${radicand}}$. What is the length of side $AC$?`,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};
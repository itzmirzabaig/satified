import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1365
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [hypotenuse: 26, sin ratio: 5/13 (Pythagorean triple 5-12-13 scaled)]
 * - Difficulty factors: [Trigonometric ratio application, Pythagorean theorem, finding non-hypotenuse side]
 * - Constraints: [Must use scaled 5-12-13 triangle, hypotenuse is 26 = 2×13]
 * - Question type: [Figure→Fill in the blank]
 * - Figure generation: [Right triangle with hypotenuse labeled]
 */

export const generator_1365 = {
  metadata: {
    id: "1365",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Original: sin(B) = 5/13, hypotenuse AB = 26
    // This is a 5-12-13 triangle scaled by 2
    // sin(B) = AC/AB = AC/26 = 5/13 → AC = 10
    // Then BC = sqrt(26² - 10²) = sqrt(676 - 100) = sqrt(576) = 24
    
    // Generate primitive triple and scale
    const primitiveTriples = [
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25]
    ];
    
    const triple = getRandomElement(primitiveTriples) as [number, number, number];
    const scaleFactor = getRandomInt(2, 5);
    
    // Before: sin(B) always used the shorter leg (BC was always the longer leg),
    // the explanation did not open with the answer, and the figure was blue.
    // Now the opposite leg AC is the shorter or the longer leg at random.
    const oppIsShort = Math.random() < 0.5;
    const oppPrim = oppIsShort ? triple[0] : triple[1];
    const acLen = oppPrim * scaleFactor;                                   // AC, opposite angle B
    const bcLen = (oppIsShort ? triple[1] : triple[0]) * scaleFactor;      // BC, adjacent to angle B (the answer)
    const hypotenuse = triple[2] * scaleFactor;

    // Numbers of 1,000 or more inside math get a {,} thousands separator.
    const m = (n: number) => n.toLocaleString('en-US').replace(/,/g, '{,}');
    const numerator = oppPrim;
    const denominator = triple[2];

    // Right triangle ABC: right angle at C. B at bottom-left, C at bottom-right
    // (horizontal leg BC), A directly above C (vertical leg CA), drawn to scale
    // and fitted inside the viewBox. Hypotenuse AB is labeled with its length.
    const W = 450, H = 300;
    const sc = Math.min(320 / bcLen, 220 / acLen);
    const bx = (W - bcLen * sc) / 2, by = 260; // B (bottom-left)
    const cx = bx + bcLen * sc, cy = by;       // C (right angle, end of BC)
    const ax = cx,              ay = by - acLen * sc; // A (top)
    const rm = 14;                            // right-angle marker (px)
    const mafsCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">`
      + `<polygon points="${bx},${by} ${cx},${cy} ${ax},${ay}" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`
      + `<path d="M ${cx - rm},${cy} L ${cx - rm},${cy - rm} L ${cx},${cy - rm}" fill="none" stroke="currentColor" stroke-width="1.2"/>`
      + `<circle cx="${bx}" cy="${by}" r="3" fill="currentColor"/>`
      + `<circle cx="${cx}" cy="${cy}" r="3" fill="currentColor"/>`
      + `<circle cx="${ax}" cy="${ay}" r="3" fill="currentColor"/>`
      + `<text x="${bx - 12}" y="${by + 16}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">B</text>`
      + `<text x="${cx + 12}" y="${cy + 16}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">C</text>`
      + `<text x="${ax + 12}" y="${ay - 4}" text-anchor="middle" font-size="15" font-style="italic" fill="currentColor">A</text>`
      + `<text x="${(bx + ax) / 2 - 6}" y="${(by + ay) / 2 - 8}" text-anchor="end" font-size="14" fill="currentColor">${hypotenuse}</text>`
      + `</svg></div>`;

    return {
      questionText: `In the right triangle $ABC$ shown, the right angle is at $C$ and $\\sin(B) = \\frac{${numerator}}{${denominator}}$. What is the length of side $\\overline{BC}$?`,
      figureCode: mafsCode,
      options: [], // Fill in the blank
      correctAnswer: bcLen.toString(),
      explanation: `The correct answer is ${bcLen}. The sine of angle $B$ is the ratio of the side opposite angle $B$, which is $AC$, to the hypotenuse $AB$. The figure shows $AB = ${hypotenuse}$, so $\\frac{AC}{${hypotenuse}} = \\frac{${numerator}}{${denominator}}$, which gives $AC = ${acLen}$. By the Pythagorean theorem, $BC = \\sqrt{${hypotenuse}^2 - ${acLen}^2} = \\sqrt{${m(hypotenuse * hypotenuse)} - ${m(acLen * acLen)}} = \\sqrt{${m(bcLen * bcLen)}} = ${bcLen}$.`
    };
  }
};

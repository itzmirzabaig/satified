import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1364
 * 
 * FIXES:
 * - Replaced broken/unrelated SVG code with a proper drawing of a square inscribed in a circle.
 * - Fixed option generation to returns strings.
 * - Fixed LaTeX formatting.
 */

export const generator_1364 = {
  metadata: {
    id: "1364",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Right Triangles And Trigonometry",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // Math Logic:
    // Square inscribed in circle.
    // Diagonal of square = Diameter of circle.
    // Let side = s. Diagonal = s√2.
    // Radius r. Diameter = 2r.
    // s√2 = 2r => s = (2r)/√2 = r√2.
    
    // We generate a side length 's' (e.g. 20)
    // Then define radius r = (s * √2) / 2.
    // The question gives r and asks for s.
    
    const side = getRandomInt(10, 30) * 2; // Even number
    // Radius string for display: (side/2)√2
    const radiusLabel = `${side / 2}\\sqrt{2}`;
    
    const k = side / 2;

    // Before: the explanation was a markdown numbered list with bold headings and
    // gave no reason for any wrong choice, and the choices were bare TeX strings.
    // Now each choice is typeset math and each wrong choice names its slip.
    const optionsData = [
      { text: `$${side}$`, isCorrect: true, reason: '' },
      { text: `$${side}\\sqrt{2}$`, isCorrect: false, reason: `$${side}\\sqrt{2}$ is the diameter of the circle, which is the diagonal of the square, not its side length` },
      { text: `$${k}\\sqrt{2}$`, isCorrect: false, reason: `$${k}\\sqrt{2}$ is the radius of the circle, which is half the diagonal of the square, not its side length` },
      { text: `$${side * 2}$`, isCorrect: false, reason: `$${side * 2}$ comes from multiplying the diagonal $${side}\\sqrt{2}$ by $\\sqrt{2}$ instead of dividing it by $\\sqrt{2}$` }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;

    // SVG Generation
    const size = 300;
    const cx = size / 2;
    const cy = size / 2;
    const rDraw = 100;
    
    // Square corners (45, 135, 225, 315 degrees)
    const corners = [45, 135, 225, 315].map(deg => {
      const rad = deg * Math.PI / 180;
      return {
        x: cx + rDraw * Math.cos(rad),
        y: cy + rDraw * Math.sin(rad)
      };
    });

    const svgCode = `
      <svg viewBox="0 0 ${size} ${size}" style="width: 100%; max-width: 300px; height: auto; display: block; margin: 0 auto; font-family: sans-serif;">
        <!-- Circle -->
        <circle cx="${cx}" cy="${cy}" r="${rDraw}" fill="none" stroke="currentColor" stroke-width="2" />
        
        <!-- Square -->
        <polygon points="${corners.map(p => `${p.x},${p.y}`).join(' ')}" 
          fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-width="2" />
          
        <!-- Radius Line -->
        <line x1="${cx}" y1="${cy}" x2="${corners[0].x}" y2="${corners[0].y}" 
          stroke="currentColor" stroke-width="1.5" stroke-dasharray="4" />
          
        <!-- Radius Label -->
        <text x="${cx + 20}" y="${cy - 5}" fill="currentColor" font-size="14">r</text>
        
        <!-- Center Dot -->
        <circle cx="${cx}" cy="${cy}" r="3" fill="currentColor" />
      </svg>
    `;

    return {
      questionText: `A square is inscribed in a circle. The radius of the circle is $${radiusLabel}$ inches. What is the side length, in inches, of the square?`,
      figureCode: svgCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. When a square is inscribed in a circle, each diagonal of the square passes through the center of the circle, so a diagonal of the square is a diameter of the circle. The radius is $${radiusLabel}$ inches, so the diameter is $2(${radiusLabel}) = ${side}\\sqrt{2}$ inches. A diagonal of a square with side length $s$ splits it into two isosceles right triangles, so the diagonal is $s\\sqrt{2}$. Setting $s\\sqrt{2} = ${side}\\sqrt{2}$ gives $s = ${side}$ inches. ${shuffledOptions.filter(o => !o.isCorrect).map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1277
 * 
 * ORIGINAL ANALYSIS:
 * - Number ranges: [edge length: 68, radius: 34 (double-digit)]
 * - Difficulty factors: [Volume formulas, cube-sphere relationship, subtraction]
 * - Distractor patterns: [A: correct, B: sphere volume only, C: calculation error, D: cube volume only]
 * - Constraints: [Sphere touches center of each face means diameter = edge length]
 * - Question type: [Multiple choice text]
 * - Figure generation: [None - conceptual 3D geometry]
 */

export const generator_1277 = {
  metadata: {
    id: "1277",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Area And Vollume",
    difficulty: "Hard"
  },
  
  generate: (): QuestionData => {
    // STEP 1: Generate random values - preserve relationship that sphere fits in cube
    // Original: edge = 68, radius = 34 (so diameter = edge)
    // We need edge = 2 * radius, and both should be reasonable numbers
    const radius = getRandomInt(20, 50); // Double-digit range like original
    const edge = radius * 2;
    
    // STEP 2: Calculate volumes
    const cubeVolume = Math.pow(edge, 3);
    const sphereVolume = (4 / 3) * Math.PI * Math.pow(radius, 3);
    const remainingVolume = cubeVolume - sphereVolume;
    const roundedRemaining = Math.round(remainingVolume);
    
    // STEP 3: Create distractors based on SAT patterns
    // A: correct answer (rounded)
    // B: sphere volume only (rounded)
    // C: some miscalculation
    // D: cube volume only
    
    const sphereVolumeRounded = Math.round(sphereVolume);
    const cubeVolumeRounded = Math.round(cubeVolume);
    // Before: this choice was cube - (2/3)(sphere), explained only as "a
    // calculation error"; the choices had no thousands commas and the math in
    // the explanation used bare commas. Now it is a real slip: leaving the
    // 4/3 out of the sphere formula, cube - pi r^3.
    const noFourThirds = Math.round(cubeVolume - Math.PI * Math.pow(radius, 3));

    const fmt = (n: number) => n.toLocaleString('en-US');
    const mfmt = (n: number) => fmt(n).replace(/,/g, '{,}');

    const optionsData = [
      { text: fmt(roundedRemaining), isCorrect: true, reason: '' },
      { text: fmt(sphereVolumeRounded), isCorrect: false, reason: `${fmt(sphereVolumeRounded)} is the volume of the sphere, not the volume of the space outside it` },
      { text: fmt(noFourThirds), isCorrect: false, reason: `${fmt(noFourThirds)} is the result of leaving the $\\frac{4}{3}$ out of the sphere volume formula, subtracting $\\pi(${radius})^3$ instead of $\\frac{4}{3}\\pi(${radius})^3$` },
      { text: fmt(cubeVolumeRounded), isCorrect: false, reason: `${fmt(cubeVolumeRounded)} is the volume of the whole cube, without subtracting the volume of the sphere` }
    ];

    // STEP 4: Shuffle options
    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(o => o.isCorrect)!;
    const incorrectOptions = shuffledOptions.filter(o => !o.isCorrect);

    return {
      questionText: `A cube has an edge length of $${edge}$ inches. A solid sphere with a radius of $${radius}$ inches is inside the cube, such that the sphere touches the center of each face of the cube. To the nearest cubic inch, what is the volume of the space in the cube not taken up by the sphere?`,
      figureCode: null,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctOption.text,
      explanation: `Choice ${correctOption.letter} is correct. The volume of the cube is $${edge}^3 = ${mfmt(cubeVolume)}$ cubic inches. The volume of the sphere is $\\frac{4}{3}\\pi(${radius})^3 \\approx ${mfmt(sphereVolumeRounded)}$ cubic inches. The volume of the space in the cube not taken up by the sphere is the difference: $${mfmt(cubeVolume)} - \\frac{4}{3}\\pi(${radius})^3 \\approx ${mfmt(roundedRemaining)}$ cubic inches. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`
    };
  }
};

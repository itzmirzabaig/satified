import { getRandomInt } from '../../utils/math';
import type { QuestionData } from '../../study/types';

/**
 * Question 1327
 *
 * FIXES:
 * - Changed double backslash `\\\\overline` to single escape `\\overline` so it renders as `\overline` in LaTeX.
 * - This ensures the line appears over the segment names (e.g., RS) instead of the word "overline".
 * - Review fix: areas of 1,000 or more showed with no comma (3465), the area could be a
 *   decimal ending in .5 (RT and ST both odd), and the explanation did not start with the
 *   answer and was split by raw line breaks. Now RT * ST is always even, the area is shown
 *   with a comma, and the explanation is plain sentences that open with the answer.
 */
export const generator_1327 = {
  metadata: {
    id: "1327",
    assessment: "SAT",
    domain: "Geometry And Trigonometry",
    skill: "Lines Angles And Triangles",
    difficulty: "Hard"
  },

  generate: (): QuestionData => {
    // Triangle RST (right angle at T) is similar to triangle LSK because LK || RT
    // and both share angle S. RT / LK = ratio, so ST / SK = ratio too.
    let ratio = 2, LK = 20, RT = 40, ST = 40;
    do {
      ratio = getRandomInt(2, 4);
      LK = getRandomInt(15, 35);
      RT = LK * ratio;
      ST = getRandomInt(15, 30) * ratio; // a multiple of ratio, so SK is a whole number
    } while ((RT * ST) % 2 !== 0); // keep the area a whole number
    const area = (RT * ST) / 2;
    const SK = ST / ratio;
    const KT = ST - SK;

    const plain = (n: number) => n.toLocaleString('en-US');
    const tex = (n: number) => plain(n).replace(/,/g, '{,}');

    return {
      questionText: `In triangle $RST$, angle $T$ is a right angle, point $L$ lies on $\\overline{RS}$, point $K$ lies on $\\overline{ST}$, and $\\overline{LK}$ is parallel to $\\overline{RT}$. If the length of $\\overline{RT}$ is ${RT} units, the length of $\\overline{LK}$ is ${LK} units, and the area of triangle $RST$ is ${plain(area)} square units, what is the length of $\\overline{KT}$, in units?`,
      figureCode: null,
      options: [],
      correctAnswer: KT.toString(),
      explanation:
        `The correct answer is ${KT}. ` +
        `Since angle $T$ is a right angle, $\\overline{RT}$ and $\\overline{ST}$ are the legs of triangle $RST$, so its area is $\\frac{1}{2}(RT)(ST)$. ` +
        `Substituting the given values gives $${tex(area)} = \\frac{1}{2}(${RT})(ST)$, so $${tex(2 * area)} = ${RT}(ST)$ and $ST = \\frac{${tex(2 * area)}}{${RT}} = ${ST}$. ` +
        `Since $\\overline{LK}$ is parallel to $\\overline{RT}$, angle $LKS$ is also a right angle, and triangles $RST$ and $LSK$ share angle $S$, so the triangles are similar. ` +
        `The ratio of corresponding sides is $\\frac{RT}{LK} = \\frac{${RT}}{${LK}} = ${ratio}$, so $\\frac{ST}{SK} = ${ratio}$ as well, which gives $SK = \\frac{${ST}}{${ratio}} = ${SK}$. ` +
        `Point $K$ lies on $\\overline{ST}$, so $KT = ST - SK = ${ST} - ${SK} = ${KT}$.`
    };
  }
};

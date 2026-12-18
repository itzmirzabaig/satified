import { getRandomInt, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_602 = {
  metadata: {
    id: "602",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the y-axis labeled every unit and the labels ran together, so the y-intercept could
    // not be read; the axes had no titles; the stem said "where ... where" and y-intercept outside
    // math; one wrong choice said "at the end of 1300" (initial times 100, no real slip) and another
    // stacked two slips (a total of 130). Now the y-axis is labeled every 2 with a faint grid line at
    // every unit, the axes are titled, the start year varies, and each wrong choice is one real slip:
    // ignoring "in thousands", multiplying the first year by 10 years, or reading x = 0 as the last year.
    const initial = getRandomInt(5, 15);
    const baseNum = getRandomInt(6, 8);
    const base = baseNum / 10;
    const startYear = getRandomInt(1988, 2008);
    const endYear = startYear + 10;
    const ymax = initial + (initial % 2 === 0 ? 2 : 1); // even top label, at least 1 above the intercept

    const W = 450, H = 320, L = 60, R = 20, T = 15, B = 50;
    const xmin = 0, xmax = 10, ymin = 0;
    const mx = (x: number) => Math.round((L + (x - xmin) / (xmax - xmin) * (W - L - R)) * 10) / 10;
    const my = (y: number) => Math.round((H - B - (y - ymin) / (ymax - ymin) * (H - T - B)) * 10) / 10;

    let s = '';
    // faint grid: every year, every 1 thousand catalogs
    for (let x = 0; x <= 10; x++) {
      s += `<line x1="${mx(x)}" y1="${my(0)}" x2="${mx(x)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="0.5" opacity="0.18"/>`;
    }
    for (let y = 0; y <= ymax; y++) {
      s += `<line x1="${mx(0)}" y1="${my(y)}" x2="${mx(10)}" y2="${my(y)}" stroke="currentColor" stroke-width="0.5" opacity="${y % 2 === 0 ? 0.3 : 0.15}"/>`;
    }
    // axes
    s += `<line x1="${mx(0)}" y1="${my(0)}" x2="${mx(10)}" y2="${my(0)}" stroke="currentColor" stroke-width="1.5"/>`;
    s += `<line x1="${mx(0)}" y1="${my(0)}" x2="${mx(0)}" y2="${my(ymax)}" stroke="currentColor" stroke-width="1.5"/>`;
    // tick labels
    for (let x = 0; x <= 10; x++) {
      s += `<text x="${mx(x)}" y="${my(0) + 15}" text-anchor="middle" font-size="11" fill="currentColor">${x}</text>`;
    }
    for (let y = 0; y <= ymax; y += 2) {
      s += `<text x="${mx(0) - 6}" y="${my(y) + 4}" text-anchor="end" font-size="11" fill="currentColor">${y}</text>`;
    }
    // axis titles
    s += `<text x="${(mx(0) + mx(10)) / 2}" y="${H - 10}" text-anchor="middle" font-size="12" fill="currentColor">Years since the end of ${startYear}</text>`;
    s += `<text transform="translate(16,${(my(0) + my(ymax)) / 2}) rotate(-90)" text-anchor="middle" font-size="12" fill="currentColor">Catalogs (thousands)</text>`;
    // decay curve y = initial * base^x on 0..10
    const pts: string[] = [];
    for (let i = 0; i <= 100; i++) {
      const x = i / 10;
      pts.push(`${mx(x)},${my(initial * Math.pow(base, x))}`);
    }
    s += `<path d="M${pts.join('L')}" fill="none" stroke="#2563eb" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<circle cx="${mx(0)}" cy="${my(initial)}" r="4" fill="#2563eb"/>`;

    const mafsCode = `<div style="width:100%;max-width:460px;margin:0 auto;"><svg viewBox="0,0,${W},${H}" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${s}</svg></div>`;

    const questionText = `The graph gives the estimated number of catalogs $y$, in thousands, a company sent to its customers at the end of each year, where $x$ represents the number of years since the end of ${startYear} and $0 \\leq x \\leq 10$. Which statement is the best interpretation of the $y$-intercept in this context?`;

    const n = (k: number) => k.toLocaleString('en-US');
    const optionsData = [
      { text: `The estimated total number of catalogs the company sent to its customers during the first 10 years was ${n(initial * 10000)}.`, isCorrect: false, reason: `${n(initial * 10000)} is 10 times ${n(initial * 1000)}, as if the company sent ${n(initial * 1000)} catalogs every year, but the $y$-intercept gives the number for the end of ${startYear} only, and the graph shows the number decreasing after that` },
      { text: `The estimated number of catalogs the company sent to its customers at the end of ${startYear} was ${initial}.`, isCorrect: false, reason: `${initial} is the $y$-coordinate read without its unit, but $y$ is in thousands, so it stands for ${n(initial * 1000)} catalogs` },
      { text: `The estimated number of catalogs the company sent to its customers at the end of ${endYear} was ${n(initial * 1000)}.`, isCorrect: false, reason: `the end of ${endYear} is $x = 10$, the right end of the graph, where the value is far below ${initial}, while the $y$-intercept is at $x = 0$, the end of ${startYear}` },
      { text: `The estimated number of catalogs the company sent to its customers at the end of ${startYear} was ${n(initial * 1000)}.`, isCorrect: true, reason: '' }
    ];

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctLetter = correctOption.letter;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctLetter} is correct. The $y$-intercept of the graph is $(0, ${initial})$. Since $x$ is the number of years since the end of ${startYear}, $x = 0$ is the end of ${startYear}. Since $y$ is in thousands, $y = ${initial}$ stands for $${initial} \\times 1{,}000 = ${n(initial * 1000).replace(/,/g, '{,}')}$ catalogs. So the company sent an estimated ${n(initial * 1000)} catalogs at the end of ${startYear}. ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

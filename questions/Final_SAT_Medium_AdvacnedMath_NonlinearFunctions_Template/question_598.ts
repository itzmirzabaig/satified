import { getRandomInt, getRandomElement, shuffle } from '../../utils/math';
import type { QuestionData } from '../../study/types';



export const generator_598 = {
  metadata: {
    id: "598",
    assessment: "SAT",
    domain: "AdvancedMath",
    skill: "Nonlinear Functions",
    difficulty: "Medium"
  },

  generate: (): QuestionData => {
    // Before: the answer was always Three (three roots, one at the origin), the wrong choices had
    // no real slips ("the graph clearly crosses the x-axis at three distinct points") and were joined
    // with "is incorrect;". Now two kinds of graph are drawn: three x-intercepts with one at the
    // origin (answer Three), or a cubic with both turning points on the same side of the x-axis that
    // crosses it once away from the origin (answer One). Each wrong choice is a real counting slip.
    const kind: 'three' | 'one' = getRandomElement(['three', 'three', 'one']);
    const flip = getRandomElement([1, -1]);

    let base: (x: number) => number;
    let xMin: number, xMax: number;
    let roots: number[];
    let a: number;
    let turnSide = '';
    let rootOne = 0;

    if (kind === 'three') {
      // Outer roots of similar size so both humps of the curve are clearly visible
      let r1: number, r3: number;
      do {
        r1 = -getRandomInt(2, 4);
        r3 = getRandomInt(2, 4);
      } while (Math.abs(r1 + r3) > 1);
      roots = [r1, 0, r3];
      base = (x) => (x - r1) * x * (x - r3);
      xMin = r1 - 2;
      xMax = r3 + 2;
      // Scale so the curve's peaks between the outer roots reach about 4
      let peak = 0;
      for (let x = r1; x <= r3; x += 0.02) peak = Math.max(peak, Math.abs(base(x)));
      a = flip * 4 / peak;
    } else {
      // g(x) = (x - r)((x - h)^2 + 1), with r far enough from h that g has two turning points,
      // both on the same side of the x-axis. Mirrored (x -> -x) half the time.
      const h = getRandomElement([-1, 0, 1]);
      const d = getRandomElement([3, 4]);
      const mirror = getRandomElement([1, -1]);
      const g = (x: number) => (x - (h - d)) * ((x - h) ** 2 + 1);
      base = (x) => g(mirror * x);
      rootOne = mirror * (h - d);
      roots = [rootOne];
      // Turning points of g, found numerically where the slope changes sign
      const tps: number[] = [];
      let prev = 0;
      for (let x = -8; x <= 8; x += 0.001) {
        const dv = (g(x + 0.0005) - g(x - 0.0005));
        if (x > -8 && Math.sign(dv) !== Math.sign(prev) && prev !== 0) tps.push(mirror * x);
        prev = dv;
      }
      const lo = Math.min(rootOne, ...tps), hi = Math.max(rootOne, ...tps);
      xMin = Math.floor(lo) - 2;
      xMax = Math.ceil(hi) + 2;
      const ext = Math.max(...tps.map((t) => Math.abs(base(t))));
      a = flip * 5 / ext;
      turnSide = a * base(tps[0]) > 0 ? 'above' : 'below';
    }
    const yMin = -8;
    const yMax = 8;
    const f = (x: number) => a * base(x);

    const mafsCode = `<div style="width:100%;max-width:450px;margin:0 auto;"><svg viewBox="0 0 400 300" style="width:100%;height:auto;display:block;" xmlns="http://www.w3.org/2000/svg">${(() => {
      const xmin=xMin,xmax=xMax;
      const ymin=yMin,ymax=yMax;
      const W=400,H=300,P=45;
      const mx=(x: number)=>P+(x-xmin)/(xmax-xmin)*(W-2*P);
      const my=(y: number)=>H-P-(y-ymin)/(ymax-ymin)*(H-2*P);
      let s='';
      // Border
      s+='<rect x="'+P+'" y="'+P+'" width="'+(W-2*P)+'" height="'+(H-2*P)+'" fill="none" stroke="currentColor" stroke-width="0.5" opacity="0.3"/>';
      // X axis
      s+='<line x1="'+P+'" y1="'+my(0)+'" x2="'+(W-P)+'" y2="'+my(0)+'" stroke="currentColor" stroke-width="1.5"/>';
      // Y axis
      s+='<line x1="'+mx(0)+'" y1="'+P+'" x2="'+mx(0)+'" y2="'+(H-P)+'" stroke="currentColor" stroke-width="1.5"/>';
      // X tick labels (0 skipped: the origin is labeled once, below left of the axes)
      const xstep=Math.ceil((xmax-xmin)/8);
      for(let x=Math.ceil(xmin/xstep)*xstep;x<=xmax;x+=xstep){
        if (x===0) continue;
        s+='<line x1="'+mx(x)+'" y1="'+my(0)+'" x2="'+mx(x)+'" y2="'+(my(0)+4)+'" stroke="currentColor" stroke-width="1"/>';
        s+='<text x="'+mx(x)+'" y="'+(my(0)+15)+'" text-anchor="middle" font-size="10" fill="currentColor">'+x+'</text>';
      }
      // Y tick labels
      for(let y=-6;y<=6;y+=3){
        if (y===0) continue;
        s+='<line x1="'+(mx(0)-4)+'" y1="'+my(y)+'" x2="'+mx(0)+'" y2="'+my(y)+'" stroke="currentColor" stroke-width="1"/>';
        s+='<text x="'+(mx(0)-8)+'" y="'+(my(y)+3)+'" text-anchor="end" font-size="10" fill="currentColor">'+y+'</text>';
      }
      s+='<text x="'+(mx(0)-6)+'" y="'+(my(0)+13)+'" text-anchor="end" font-size="10" fill="currentColor">O</text>';
      // Curve, clipped to the visible y-range
      let pts='';
      const segs: string[] = [];
      for(let x=xmin;x<=xmax+1e-9;x+=0.05){
        const y=f(x);
        if(y<ymin||y>ymax){ if(pts) segs.push(pts.trim()); pts=''; continue; }
        pts+=mx(x).toFixed(2)+','+my(y).toFixed(2)+' ';
      }
      if(pts) segs.push(pts.trim());
      segs.forEach((p)=>{ s+='<polyline points="'+p+'" fill="none" stroke="#2563eb" stroke-width="2"/>'; });
      return s;
    })()}</svg></div>`;

    const questionText = `The graph of $y = f(x)$ is shown, where the function $f$ is defined by $f(x) = ax^3 + bx^2 + cx + d$ and $a$, $b$, $c$, and $d$ are constants. For how many values of $x$ does $f(x) = 0$?`;

    let optionsData: { text: string; isCorrect: boolean; reason: string }[];
    let work: string;
    if (kind === 'three') {
      const [r1, , r3] = roots;
      optionsData = [
        { text: `One`, isCorrect: false, reason: `1 counts only the point where $x = 0$ (the origin) instead of every point where $y = f(x) = 0$` },
        { text: `Two`, isCorrect: false, reason: `2 counts only the $x$-intercepts $(${r1}, 0)$ and $(${r3}, 0)$ and misses the one at the origin` },
        { text: `Three`, isCorrect: true, reason: '' },
        { text: `Four`, isCorrect: false, reason: `4 counts the origin twice, once as an $x$-intercept and once as the $y$-intercept, but it gives only one value of $x$` }
      ];
      work = `The solutions of $f(x) = 0$ are the $x$-coordinates of the points where the graph meets the $x$-axis. The graph crosses the $x$-axis at three points: $(${r1}, 0)$, $(0, 0)$, and $(${r3}, 0)$. So $f(x) = 0$ for the three values $x = ${r1}$, $x = 0$, and $x = ${r3}$.`;
    } else {
      optionsData = [
        { text: `Zero`, isCorrect: false, reason: `0 comes from checking only whether the graph passes through the origin; it does not, but it still crosses the $x$-axis at $(${rootOne}, 0)$` },
        { text: `One`, isCorrect: true, reason: '' },
        { text: `Two`, isCorrect: false, reason: `2 is the number of turning points of the graph, not the number of points where it meets the $x$-axis` },
        { text: `Three`, isCorrect: false, reason: `3 is the degree of $f$, the most zeros a cubic function can have, but this graph meets the $x$-axis only once` }
      ];
      work = `The solutions of $f(x) = 0$ are the $x$-coordinates of the points where the graph meets the $x$-axis. The graph crosses the $x$-axis only at $(${rootOne}, 0)$. Both turning points of the graph lie ${turnSide} the $x$-axis, so the graph never comes back to it. So $f(x) = 0$ for exactly one value of $x$, $x = ${rootOne}$.`;
    }

    const shuffledOptions = shuffle(optionsData).map((opt, index) => ({
      ...opt,
      letter: String.fromCharCode(65 + index)
    }));

    const correctOption = shuffledOptions.find(opt => opt.isCorrect)!;
    const correctAnswer = correctOption.text;

    const incorrectOptions = shuffledOptions.filter(opt => !opt.isCorrect);
    const explanation = `Choice ${correctOption.letter} is correct. ${work} ${incorrectOptions.map(o => `Choice ${o.letter} is incorrect because ${o.reason}.`).join(' ')}`;

    return {
      questionText: questionText,
      figureCode: mafsCode,
      options: shuffledOptions.map(o => ({ text: o.text })),
      correctAnswer: correctAnswer,
      explanation: explanation
    };
  }
};

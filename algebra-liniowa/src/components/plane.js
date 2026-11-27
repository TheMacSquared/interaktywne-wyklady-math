// Rysunki na płaszczyźnie: wektory, wielokąty, siatka przekształcona macierzą.

import * as Plot from "npm:@observablehq/plot";
import * as math from "npm:mathjs";

export const COLORS = {
  u: "#2563eb", // niebieski
  v: "#dc2626", // czerwony
  w: "#16a34a", // zielony
  s: "#7c3aed"  // fioletowy (suma, wynik)
};

// Obraz punktu [x, y] przez macierz A.
export function apply(A, [x, y]) {
  return math.multiply(A, [x, y]);
}

// Kwadrat jednostkowy (0,0)–(1,1) po przekształceniu A, jako wierzchołki {x, y}.
export function transformSquare(A) {
  return [[0, 0], [1, 0], [1, 1], [0, 1]].map((p) => {
    const [x, y] = apply(A, p);
    return {x, y};
  });
}

// Siatka linii całkowitych od -R do R, przekształcona przez A. Każda linia ma własne `id` (dla z).
export function gridData(A = [[1, 0], [0, 1]], R = 4) {
  const data = [];
  const samples = Array.from({length: 41}, (_, i) => -R + (i * 2 * R) / 40);
  for (let k = -R; k <= R; k++) {
    for (const t of samples) {
      const [hx, hy] = apply(A, [t, k]);
      data.push({x: hx, y: hy, id: `h${k}`});
      const [vx, vy] = apply(A, [k, t]);
      data.push({x: vx, y: vy, id: `v${k}`});
    }
  }
  return data;
}

// Rysunek: siatka (opcjonalnie przekształcona), wielokąty, strzałki z wektorami, punkty.
//   grid      — macierz przekształcająca siatkę (null = zwykła siatka)
//   polygons  — [{points: [{x,y}], fill, stroke}]
//   vectors   — [{to: [x,y], from?: [x,y], color, label}]
//   dots      — [{x, y, color}]
//   lines     — [{points: [{x,y}, {x,y}], color}] — odcinki (np. proste z równań)
export function planeFigure({
  grid = null,
  polygons = [],
  vectors = [],
  dots = [],
  lines = [],
  domain = 4,
  width = 460
} = {}) {
  const marks = [
    Plot.line(gridData(grid ?? [[1, 0], [0, 1]], domain), {x: "x", y: "y", z: "id", stroke: "#e2e8f0", strokeWidth: 1}),
    Plot.ruleX([0], {stroke: "#94a3b8"}),
    Plot.ruleY([0], {stroke: "#94a3b8"})
  ];

  for (const p of polygons) {
    marks.push(Plot.hull(p.points, {x: "x", y: "y", fill: p.fill ?? "#dbeafe", fillOpacity: 0.45, stroke: p.stroke ?? "#2563eb", strokeWidth: 1.5}));
  }

  for (const v of vectors) {
    const [x1, y1] = v.from ?? [0, 0];
    const [x2, y2] = v.to;
    const row = [{x1, y1, x2, y2}];
    marks.push(Plot.arrow(row, {x1: "x1", y1: "y1", x2: "x2", y2: "y2", stroke: v.color, strokeWidth: 2.5, strokeDasharray: v.dashed ? "4 3" : null}));
    if (v.label) {
      marks.push(Plot.text([{x: x2, y: y2, t: v.label}], {x: "x", y: "y", text: "t", dx: 10, dy: -10, fill: v.color, fontWeight: "600"}));
    }
  }

  for (const l of lines) {
    marks.push(Plot.line(l.points, {x: "x", y: "y", stroke: l.color, strokeWidth: 2.5}));
  }

  for (const d of dots) {
    marks.push(Plot.dot([{x: d.x, y: d.y}], {x: "x", y: "y", fill: d.color, r: d.r ?? 5}));
  }

  return Plot.plot({
    width,
    height: width,
    x: {domain: [-domain, domain], grid: true},
    y: {domain: [-domain, domain], grid: true},
    marks
  });
}

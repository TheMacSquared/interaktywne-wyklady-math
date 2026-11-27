---
title: Dwie proste na płaszczyźnie
---

# Dwie proste na płaszczyźnie

Każde równanie ${tex`a x + b y = c`} to prosta na płaszczyźnie. Rozwiązanie układu dwóch równań to punkt, w którym obie proste się przecinają.

Są trzy możliwości:
- proste przecinają się w jednym punkcie: jedno rozwiązanie,
- proste są równoległe: brak rozwiązania,
- proste pokrywają się: nieskończenie wiele rozwiązań.

Zmieniaj współczynniki i obserwuj, która sytuacja zachodzi.

```js
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS} from "../components/plane.js";
import {fmt} from "../components/format.js";

const eqView = sliderGroup([
  {name: "a1", label: "a₁", value: 1, min: -4, max: 4, step: 0.5},
  {name: "b1", label: "b₁", value: 1, min: -4, max: 4, step: 0.5},
  {name: "c1", label: "c₁", value: 3, min: -6, max: 6, step: 0.5},
  {name: "a2", label: "a₂", value: 1, min: -4, max: 4, step: 0.5},
  {name: "b2", label: "b₂", value: -1, min: -4, max: 4, step: 0.5},
  {name: "c2", label: "c₂", value: 1, min: -6, max: 6, step: 0.5}
], {columns: 3});
display(eqView);
```

```js
const q = Generators.input(eqView);
```

```js
const det = q.a1 * q.b2 - q.a2 * q.b1;
const x = (q.c1 * q.b2 - q.c2 * q.b1) / det;
const y = (q.a1 * q.c2 - q.a2 * q.c1) / det;
const parallel = Math.abs(det) < 1e-9;
const coincide = parallel && Math.abs(q.a1 * q.c2 - q.a2 * q.c1) < 1e-9 && Math.abs(q.b1 * q.c2 - q.b2 * q.c1) < 1e-9;
```

```js
// Odcinek prostej a·x + b·y = c w zakresie [-6, 6].
function lineSegment({a, b, c}, R = 6) {
  if (Math.abs(b) > 1e-9) return [{x: -R, y: (c + a * R) / b}, {x: R, y: (c - a * R) / b}];
  return [{x: c / a, y: -R}, {x: c / a, y: R}];
}
```

```js
planeFigure({
  domain: 6,
  lines: [
    {points: lineSegment({a: q.a1, b: q.b1, c: q.c1}), color: COLORS.u},
    {points: lineSegment({a: q.a2, b: q.b2, c: q.c2}), color: COLORS.v}
  ],
  dots: parallel ? [] : [{x, y, color: COLORS.s, r: 6}]
})
```

```js
parallel
  ? coincide
    ? html`<p style="color:#b45309;"><strong>Proste pokrywają się.</strong> Nieskończenie wiele rozwiązań.</p>`
    : html`<p style="color:#b91c1c;"><strong>Proste są równoległe.</strong> Brak rozwiązania.</p>`
  : html`<p style="color:#15803d;"><strong>Jedno rozwiązanie:</strong> x = ${fmt(x)}, y = ${fmt(y)}</p>`
```

```js
import {html} from "npm:htl";
```

**Pytanie do przemyślenia:** dlaczego wyznacznik ${tex`a_1 b_2 - a_2 b_1`} mówi, czy proste są równoległe?

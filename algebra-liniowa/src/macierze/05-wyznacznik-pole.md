---
title: Wyznacznik jako pole
---

# Wyznacznik jako pole

Kwadrat jednostkowy o polu 1 przekształcony macierzą ${tex`A`} staje się równoległobokiem. Jego pole to ${tex`|\det A|`}, gdzie

${tex.block`\det\begin{bmatrix} a & b \\ c & d \end{bmatrix} = ad - bc`}

Znak wyznacznika mówi o orientacji. Gdy ${tex`\det A < 0`}, przekształcenie odbija figurę jak w lustrze. Gdy ${tex`\det A = 0`}, figura zapada się do odcinka albo punktu i pole wynosi zero.

```js
import {matrix2Slider, toMatrix2} from "../components/controls.js";
import {planeFigure, COLORS, transformSquare, apply} from "../components/plane.js";
import {fmt} from "../components/format.js";

const matView = matrix2Slider({init: [[1.5, 0.5], [0.5, 1]], min: -2, max: 2, step: 0.1});
display(matView);
```

```js
const matVal = Generators.input(matView);
```

```js
const A = toMatrix2(matVal);
const det = A[0][0] * A[1][1] - A[0][1] * A[1][0];
```

```js
planeFigure({
  grid: A,
  domain: 4,
  polygons: [{points: transformSquare(A), fill: det < 0 ? COLORS.v : COLORS.s, stroke: det < 0 ? COLORS.v : COLORS.s}],
  vectors: [
    {to: apply(A, [1, 0]), color: COLORS.u, label: "A·e₁"},
    {to: apply(A, [0, 1]), color: COLORS.w, label: "A·e₂"}
  ]
})
```

```js
tex.block`\det A = ${fmt(det, 3)} \qquad |\det A| = ${fmt(Math.abs(det), 3)}`
```

```js
Math.abs(det) < 1e-9
  ? html`<p><strong>Pole zero.</strong> Kwadrat zapadł się do odcinka lub punktu.</p>`
  : det < 0
    ? html`<p><strong>Wyznacznik ujemny.</strong> Figura została odbita (orientacja się odwróciła), ale pole nadal wynosi |det A|.</p>`
    : html`<p><strong>Wyznacznik dodatni.</strong> Orientacja zachowana, pole równoległoboku wynosi det A.</p>`
```

```js
import {html} from "npm:htl";
```

**Pytanie do przemyślenia:** ustaw kolumny równoległe (np. drugi wiersz to dwukrotność pierwszego). Co dzieje się z polem i dlaczego?

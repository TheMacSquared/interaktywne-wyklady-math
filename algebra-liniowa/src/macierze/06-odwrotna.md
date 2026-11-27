---
title: Macierz odwrotna 2×2
---

# Macierz odwrotna 2×2

Macierz odwrotna ${tex`A^{-1}`} cofa działanie macierzy ${tex`A`}: ${tex`A^{-1}(A\vec{x}) = \vec{x}`}. Dla macierzy 2×2 istnieje wzór:

${tex.block`A^{-1} = \frac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`}

Wzór działa tylko wtedy, gdy ${tex`ad - bc \neq 0`}. Dlaczego? Jeśli wyznacznik wynosi zero, to kwadrat zapada się do odcinka i różne punkty trafiają w to samo miejsce. Nie da się wtedy jednoznacznie cofnąć przekształcenia.

```js
import {matrix2Slider, toMatrix2} from "../components/controls.js";
import {planeFigure, COLORS, transformSquare} from "../components/plane.js";
import {texMatrix, fmt} from "../components/format.js";
import * as math from "npm:mathjs";
import {html} from "npm:htl";

const matView = matrix2Slider({init: [[2, 1], [1, 2]], min: -3, max: 3, step: 0.5});
display(matView);
```

```js
const matVal = Generators.input(matView);
```

```js
const A = toMatrix2(matVal);
const [[a, b], [c, d]] = A;
const det = a * d - b * c;
const inverse = Math.abs(det) < 1e-9 ? null : [[d / det, -b / det], [-c / det, a / det]];
```

```js
planeFigure({
  grid: A,
  domain: 4,
  polygons: [{points: transformSquare(A), fill: COLORS.s, stroke: COLORS.s}]
})
```

```js
inverse === null
  ? html`<p><strong>Brak macierzy odwrotnej.</strong> det A = 0.</p>`
  : html`<div>
      ${tex.block`\det A = ${fmt(det, 3)}, \qquad A^{-1} = ${texMatrix(inverse)}`}
      ${tex.block`A\cdot A^{-1} = ${texMatrix(math.multiply(A, inverse).map((row) => row.map((x) => Math.round(x * 1e6) / 1e6)))}`}
    </div>`
```

**Co warto zauważyć:** iloczyn ${tex`A\cdot A^{-1}`} daje macierz jednostkową ${tex`I`}. Ustaw wpisy tak, żeby ${tex`ad - bc`} wyszło zero, i sprawdź, że odwrotnej nie ma.

**Pytanie do przemyślenia:** dlaczego w wzorze wyznacznik występuje w mianowniku?

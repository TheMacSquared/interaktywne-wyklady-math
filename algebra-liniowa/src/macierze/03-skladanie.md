---
title: Składanie przekształceń
---

# Składanie przekształceń

Wykonanie najpierw ${tex`B`}, a potem ${tex`A`}, to przekształcenie ${tex`A \cdot B`}. Odwrotna kolejność, ${tex`B \cdot A`}, często daje inny wynik. Mnożenie macierzy nie jest przemienne.

Poniżej obie kolejności działają na ten sam kwadrat. Porównaj, gdzie wyląduje.

```js
import {matrix2Slider, toMatrix2} from "../components/controls.js";
import {planeFigure, COLORS, transformSquare} from "../components/plane.js";
import {texMatrix} from "../components/format.js";
import * as math from "npm:mathjs";
import {html} from "npm:htl";

const viewA = matrix2Slider({init: [[1, 1], [0, 1]], min: -2, max: 2, step: 0.1});
const viewB = matrix2Slider({init: [[0, -1], [1, 0]], min: -2, max: 2, step: 0.1});
display(html`<div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem;"><div><h4>Macierz A</h4>${viewA}</div><div><h4>Macierz B</h4>${viewB}</div></div>`);
```

```js
const valA = Generators.input(viewA);
```

```js
const valB = Generators.input(viewB);
```

```js
const A = toMatrix2(valA);
const B = toMatrix2(valB);
const AB = math.multiply(A, B);
const BA = math.multiply(B, A);
```

```js
html`<div style="display:flex; flex-wrap:wrap; gap:1.5rem;">
  <div><h4>Najpierw B, potem A: A·B</h4>${planeFigure({grid: AB, domain: 4, width: 380, polygons: [{points: transformSquare(AB), fill: COLORS.s, stroke: COLORS.s}]})}</div>
  <div><h4>Najpierw A, potem B: B·A</h4>${planeFigure({grid: BA, domain: 4, width: 380, polygons: [{points: transformSquare(BA), fill: COLORS.w, stroke: COLORS.w}]})}</div>
</div>`
```

```js
tex.block`A\cdot B = ${texMatrix(AB)} \qquad B\cdot A = ${texMatrix(BA)}`
```

**Co warto zauważyć:** jeśli ${tex`A\cdot B = B\cdot A`}, obie figury się pokrywają. Dla większości par macierzy tak nie jest.

**Pytanie do przemyślenia:** ustaw ${tex`A`} na obrót i ${tex`B`} na ścinanie. Czy wynik zależy od kolejności?

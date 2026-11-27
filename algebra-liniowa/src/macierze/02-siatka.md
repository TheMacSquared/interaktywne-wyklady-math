---
title: Siatka i kolumny macierzy
---

# Siatka i kolumny macierzy

Kolumny macierzy to obrazy wektorów bazowych: pierwsza kolumna to obraz ${tex`\vec{e}_1 = (1,0)`}, druga to obraz ${tex`\vec{e}_2 = (0,1)`}. Całe przekształcenie wynika z tych dwóch kolumn.

Fioletowy kwadrat ma wierzchołki w punktach (0,0), (1,0), (1,1), (0,1). Po przekształceniu staje się równoległobokiem. Niebieska strzałka to pierwsza kolumna, czerwona to druga.

```js
import {matrix2Slider, toMatrix2} from "../components/controls.js";
import {planeFigure, COLORS, transformSquare, apply} from "../components/plane.js";
import {texMatrix} from "../components/format.js";

const matView = matrix2Slider({init: [[1, 1], [0, 1]], min: -2, max: 2, step: 0.1});
display(matView);
```

```js
const matVal = Generators.input(matView);
```

```js
const A = toMatrix2(matVal);
const col1 = apply(A, [1, 0]);
const col2 = apply(A, [0, 1]);
```

```js
planeFigure({
  grid: A,
  domain: 4,
  polygons: [{points: transformSquare(A), fill: COLORS.s, stroke: COLORS.s}],
  vectors: [
    {to: col1, color: COLORS.u, label: "A·e₁"},
    {to: col2, color: COLORS.v, label: "A·e₂"}
  ]
})
```

```js
tex.block`A = ${texMatrix(A)}`
```

**Co warto zauważyć:** pole kwadratu zmienia się ze względu na wpisy macierzy. Jeśli kolumny są równoległe, kwadrat zapada się do odcinka.

**Pytanie do przemyślenia:** ustaw ${tex`a_{21} = 0`} i ${tex`a_{12} = 0`}. Dlaczego kwadrat zostaje kwadratem (albo prostokątem)?

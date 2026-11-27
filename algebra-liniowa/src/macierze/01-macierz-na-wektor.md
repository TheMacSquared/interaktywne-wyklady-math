---
title: Macierz działa na wektor
---

# Macierz działa na wektor

Macierz ${tex`A`} to przepis: bierze wektor ${tex`\vec{x}`} i zwraca nowy wektor ${tex`A\vec{x}`}. Każdy wiersz daje jedną współrzędną wyniku: pierwszy wiersz to pierwsza współrzędna, drugi to druga.

Zmieniaj wpisy macierzy ${tex`A`} i współrzędne ${tex`\vec{x}`}. Niebieska strzałka to ${tex`\vec{x}`}, czerwona to ${tex`A\vec{x}`}.

```js
import {matrix2Slider, toMatrix2} from "../components/controls.js";
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS} from "../components/plane.js";
import {texMatrix, texVector} from "../components/format.js";
import * as math from "npm:mathjs";

const matView = matrix2Slider({init: [[2, 1], [0, 1]], min: -3, max: 3, step: 0.5});
display(matView);
```

```js
const xView = sliderGroup([
  {name: "x1", label: "x₁", value: 1, min: -3, max: 3, step: 0.5},
  {name: "x2", label: "x₂", value: 2, min: -3, max: 3, step: 0.5}
]);
display(xView);
```

```js
const matVal = Generators.input(matView);
```

```js
const A = toMatrix2(matVal);
const xs = Generators.input(xView);
```

```js
const x = [xs.x1, xs.x2];
const Ax = math.multiply(A, x);
```

```js
planeFigure({
  grid: A,
  domain: 5,
  vectors: [
    {to: x, color: COLORS.u, label: "x"},
    {to: Ax, color: COLORS.v, label: "Ax"}
  ]
})
```

```js
tex.block`${texMatrix(A)}\,${texVector(x)} = ${texVector(Ax)}`
```

**Co warto zauważyć:** szara siatka pokazuje, jak macierz przekształca całą płaszczyznę. Linie proste pozostają proste, a punkt zero zostaje w miejscu.

**Pytanie do przemyślenia:** ustaw macierz tak, żeby ${tex`A\vec{x} = \vec{0}`} dla ${tex`\vec{x} \neq \vec{0}`}. Co wtedy dzieje się z siatką?

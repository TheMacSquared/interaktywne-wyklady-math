---
title: Obrót o kąt
---

# Obrót o kąt

Macierz obrotu o kąt ${tex`\theta`} przeciwnie do ruchu wskazówek zegara ma postać

${tex.block`R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}`}

Suwak ustawia kąt. Siatka obraca się jako całość, a kwadrat zachowuje kształt i pole. Obrót to przekształcenie, które nie zmienia długości wektorów.

```js
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS, transformSquare, apply} from "../components/plane.js";
import {texMatrix, texVector} from "../components/format.js";

const thetaView = sliderGroup([
  {name: "deg", label: "kąt θ (°)", value: 30, min: -180, max: 180, step: 5}
], {columns: 1});
display(thetaView);
```

```js
const thetaVal = Generators.input(thetaView);
```

```js
const deg = thetaVal.deg;
const theta = (deg * Math.PI) / 180;
const R = [
  [Math.cos(theta), -Math.sin(theta)],
  [Math.sin(theta), Math.cos(theta)]
];
const x = [2, 1];
const Rx = apply(R, x);
```

```js
planeFigure({
  grid: R,
  domain: 4,
  polygons: [{points: transformSquare(R), fill: COLORS.s, stroke: COLORS.s}],
  vectors: [
    {to: x, color: COLORS.u, label: "x", dashed: true},
    {to: Rx, color: COLORS.v, label: "R·x"}
  ]
})
```

```js
tex.block`R_\theta = ${texMatrix(R)}`
```

```js
tex.block`${texMatrix(R)}\,${texVector(x)} = ${texVector(Rx)}`
```

**Co warto zauważyć:** długość wektora ${tex`\vec{x}`} i długość ${tex`R\vec{x}`} są takie same, bo obrót nie zmienia odległości. Pole kwadratu też się nie zmienia.

**Pytanie do przemyślenia:** dla jakiego kąta obrót nie ma żadnego rzeczywistego wektora własnego, czyli żaden wektor nie zostaje na swojej prostej?

---
title: Kombinacja liniowa
---

# Kombinacja liniowa

Kombinacja liniowa wektorów ${tex`\vec{u}`} i ${tex`\vec{v}`} to wyrażenie ${tex`a\vec{u} + b\vec{v}`}, gdzie ${tex`a`} i ${tex`b`} są liczbami.

Szare punkty to kombinacje o współczynnikach całkowitych od −3 do 3. Fioletowy punkt to kombinacja wybrana suwakami ${tex`a`} i ${tex`b`}.

```js
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS} from "../components/plane.js";
import {texVector} from "../components/format.js";

const vecView = sliderGroup([
  {name: "u1", label: "u₁", value: 2, min: -3, max: 3, step: 0.5},
  {name: "u2", label: "u₂", value: 1, min: -3, max: 3, step: 0.5},
  {name: "v1", label: "v₁", value: 1, min: -3, max: 3, step: 0.5},
  {name: "v2", label: "v₂", value: 3, min: -3, max: 3, step: 0.5},
  {name: "a", label: "a", value: 1, min: -2, max: 2, step: 0.5},
  {name: "b", label: "b", value: 1, min: -2, max: 2, step: 0.5}
], {columns: 3});
display(vecView);
```

```js
const p = Generators.input(vecView);
```

```js
const u = [p.u1, p.u2];
const v = [p.v1, p.v2];
const det = u[0] * v[1] - u[1] * v[0];
const point = [p.a * u[0] + p.b * v[0], p.a * u[1] + p.b * v[1]];
const lattice = [];
for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) {
  lattice.push({x: i * u[0] + j * v[0], y: i * u[1] + j * v[1], color: "#cbd5e1", r: 3});
}
```

```js
planeFigure({
  domain: 6,
  vectors: [
    {to: u, color: COLORS.u, label: "u"},
    {to: v, color: COLORS.v, label: "v"},
    {to: point, color: COLORS.s, dashed: true}
  ],
  dots: [...lattice, {x: point[0], y: point[1], color: COLORS.s, r: 6}]
})
```

```js
tex.block`a\vec{u} + b\vec{v} = ${texVector(point)}`
```

```js
Math.abs(det) < 1e-9
  ? html`<p style="color:#b45309;"><strong>Wektory są równoległe.</strong> Wszystkie kombinacje leżą na jednej prostej, więc nie da się nimi dojść do każdego punktu płaszczyzny.</p>`
  : html`<p style="color:#15803d;"><strong>Wektory nie są równoległe.</strong> Ich kombinacjami da się dojść do każdego punktu płaszczyzny.</p>`
```

```js
import {html} from "npm:htl";
```

**Pytanie do przemyślenia:** ustaw ${tex`\vec{v}`} równoległy do ${tex`\vec{u}`} (np. ${tex`u = (2,1)`}, ${tex`v = (4,2)`}). Co się zmienia na siatce szarych punktów?

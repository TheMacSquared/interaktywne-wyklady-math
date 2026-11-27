---
title: Kąt między wektorami
---

# Kąt między wektorami

Iloczyn skalarny dwóch wektorów to liczba:

${tex.block`\vec{u}\cdot\vec{v} = u_1 v_1 + u_2 v_2`}

Z niego wynika kąt między wektorami: ${tex`\cos\varphi = \dfrac{\vec{u}\cdot\vec{v}}{|\vec{u}|\,|\vec{v}|}`}. Gdy iloczyn skalarny wynosi zero, wektory są prostopadłe.

```js
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS} from "../components/plane.js";
import {fmt} from "../components/format.js";

const vecView = sliderGroup([
  {name: "u1", label: "u₁", value: 3, min: -4, max: 4, step: 0.5},
  {name: "u2", label: "u₂", value: 1, min: -4, max: 4, step: 0.5},
  {name: "v1", label: "v₁", value: 1, min: -4, max: 4, step: 0.5},
  {name: "v2", label: "v₂", value: 3, min: -4, max: 4, step: 0.5}
]);
display(vecView);
```

```js
const p = Generators.input(vecView);
```

```js
const u = [p.u1, p.u2];
const v = [p.v1, p.v2];
const dot = u[0] * v[0] + u[1] * v[1];
const normU = Math.hypot(...u);
const normV = Math.hypot(...v);
const zero = normU < 1e-9 || normV < 1e-9;
const angle = zero ? null : (Math.acos(Math.max(-1, Math.min(1, dot / (normU * normV)))) * 180) / Math.PI;
```

```js
planeFigure({
  domain: 5,
  vectors: [
    {to: u, color: COLORS.u, label: "u"},
    {to: v, color: COLORS.v, label: "v"}
  ]
})
```

```js
tex.block`\vec{u}\cdot\vec{v} = ${fmt(dot, 2)} \qquad |\vec{u}| = ${fmt(normU, 2)}, \quad |\vec{v}| = ${fmt(normV, 2)}`
```

```js
zero
  ? html`<p>Jeden z wektorów jest zerowy — kąt nie jest określony.</p>`
  : html`<p>Kąt między wektorami: <strong>${fmt(angle, 1)}°</strong></p>`
```

```js
import {html} from "npm:htl";
```

**Co warto zauważyć:** ostry kąt daje dodatni iloczyn skalarny, rozwarty ujemny, prosty zero.

**Pytanie do przemyślenia:** ustaw ${tex`\vec{v} = 2\vec{u}`}. Ile wynosi kąt i dlaczego?

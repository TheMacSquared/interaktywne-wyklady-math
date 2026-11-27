---
title: Rzut wektora
---

# Rzut wektora na wektor

Rzut wektora ${tex`\vec{v}`} na kierunek wektora ${tex`\vec{u}`} to ten fragment ${tex`\vec{v}`}, który leży wzdłuż ${tex`\vec{u}`}:

${tex.block`\operatorname{proj}_{\vec{u}}\vec{v} = \frac{\vec{u}\cdot\vec{v}}{\vec{u}\cdot\vec{u}}\,\vec{u}`}

Reszta ${tex`\vec{w} = \vec{v} - \operatorname{proj}_{\vec{u}}\vec{v}`} jest prostopadła do ${tex`\vec{u}`}. Zielona strzałka to rzut, przerywana to reszta.

```js
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS} from "../components/plane.js";
import {fmt, texVector} from "../components/format.js";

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
const uu = u[0] * u[0] + u[1] * u[1];
const zero = uu < 1e-9;
const k = zero ? 0 : (u[0] * v[0] + u[1] * v[1]) / uu;
const proj = [k * u[0], k * u[1]];
const w = [v[0] - proj[0], v[1] - proj[1]];
```

```js
planeFigure({
  domain: 5,
  vectors: [
    {to: u, color: COLORS.u, label: "u"},
    {to: v, color: COLORS.v, label: "v"},
    {to: proj, color: COLORS.w, label: "proj"},
    {from: proj, to: v, color: "#64748b", dashed: true}
  ]
})
```

```js
zero
  ? html`<p>Wektor ${"u"} jest zerowy — rzutu nie da się zdefiniować.</p>`
  : tex.block`\vec{w}\cdot\vec{u} = ${fmt(w[0] * u[0] + w[1] * u[1], 2)} \qquad \text{(reszta jest prostopadła do } \vec{u}\text{)}`
```

```js
import {html} from "npm:htl";
```

**Pytanie do przemyślenia:** ustaw ${tex`\vec{v}`} prostopadły do ${tex`\vec{u}`}. Co wychodzi jako rzut?

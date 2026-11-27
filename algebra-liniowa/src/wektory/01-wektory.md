---
title: Wektory na płaszczyźnie
---

# Wektory na płaszczyźnie

Wektor to strzałka zaczepiona w początku układu. Opisują ją dwie liczby: ile idzie w prawo i ile w górę.

Suwaki zmieniają wektory ${tex`\vec{u}`} i ${tex`\vec{v}`}. Ich suma to „najpierw idź wzdłuż u, potem wzdłuż v”. Mnożenie przez liczbę ${tex`k`} wydłuża wektor (dla ${tex`|k| > 1`}), skraca (dla ${tex`|k| < 1`}) albo odwraca zwrot (dla ${tex`k < 0`}).

```js
import {sliderGroup} from "../components/controls.js";
import {planeFigure, COLORS} from "../components/plane.js";
import {fmt, texVector} from "../components/format.js";

const vecView = sliderGroup([
  {name: "u1", label: "u₁", value: 2, min: -4, max: 4, step: 0.5},
  {name: "u2", label: "u₂", value: 1, min: -4, max: 4, step: 0.5},
  {name: "v1", label: "v₁", value: -1, min: -4, max: 4, step: 0.5},
  {name: "v2", label: "v₂", value: 2, min: -4, max: 4, step: 0.5},
  {name: "k", label: "k", value: 1, min: -2, max: 2, step: 0.5}
], {columns: 3});
display(vecView);
```

```js
const p = Generators.input(vecView);
```

```js
const u = [p.u1, p.u2];
const v = [p.v1, p.v2];
const sum = [u[0] + v[0], u[1] + v[1]];
const ku = [p.k * u[0], p.k * u[1]];
```

```js
planeFigure({
  domain: 5,
  vectors: [
    {to: u, color: COLORS.u, label: "u"},
    {to: v, color: COLORS.v, label: "v"},
    {to: sum, color: COLORS.s, label: "u + v"},
    {from: u, to: sum, color: COLORS.v, dashed: true},
    {from: v, to: sum, color: COLORS.u, dashed: true},
    {to: ku, color: COLORS.w, label: "k·u"}
  ]
})
```

```js
tex.block`\vec{u} + \vec{v} = ${texVector(sum)}`
```

```js
tex.block`k\,\vec{u} = ${texVector(ku)}`
```

**Co warto zauważyć:** przerywane linie tworzą równoległobok. Suma ${tex`\vec{u}+\vec{v}`} to jego przekątna, a kolejność dodawania nie ma znaczenia.

**Pytanie do przemyślenia:** jaki wektor dostaniesz, gdy ${tex`k = 0`}? A gdy ${tex`\vec{v} = -\vec{u}`}?

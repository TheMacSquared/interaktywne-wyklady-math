---
title: Wyznacznik 3×3 — Sarrus
---

# Wyznacznik 3×3 — reguła Sarrusa

Dla macierzy 3×3 wyznacznik to suma trzech iloczynów wzdłuż przekątnych (z plusem) minus suma trzech iloczynów wzdłuż przekątnych przeciwnych (z minusem). Reguła Sarrusa pokazuje to schematycznie: dopisz dwie pierwsze kolumny z prawej strony i mnóż po przekątnych.

Zmieniaj wpisy macierzy. Poniżej widzisz sześć iloczynów i wynik. Wynik sprawdzamy też bezpośrednio funkcją `det`.

```js
import {sliderGroup} from "../components/controls.js";
import {fmt, texMatrix} from "../components/format.js";
import * as math from "npm:mathjs";

const init = [[2, 1, -1], [-3, -1, 2], [-2, 1, 2]];
const fields = init.flatMap((row, i) => row.map((v, j) => ({name: `m${i}${j}`, label: `a${i + 1}${j + 1}`, value: v, min: -3, max: 3, step: 1})));
const gView = sliderGroup(fields, {columns: 3});
display(gView);
```

```js
const g = Generators.input(gView);
```

```js
const M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => g[`m${i}${j}`]));
const [[a, b, c], [d, e, f], [h, i, k]] = M;
const plus = [a * e * k, b * f * h, c * d * i];
const minus = [c * e * h, a * f * i, b * d * k];
const detSarrus = plus.reduce((s, x) => s + x, 0) - minus.reduce((s, x) => s + x, 0);
```

```js
tex.block`A = ${texMatrix(M)}`
```

```js
tex.block`\det A = ${plus.map((x) => fmt(x, 0)).join(" + ")} - (${minus.map((x) => fmt(x, 0)).join(" + ")})`
```

```js
tex.block`\det A = ${fmt(detSarrus, 0)}`
```

```js
html`<p style="color:#475569;">Kontrola funkcją <code>math.det</code>: <strong>${fmt(math.det(M), 3)}</strong></p>`
```

```js
import {html} from "npm:htl";
```

**Uwaga:** reguła Sarrusa działa tylko dla macierzy 3×3. Dla większych macierzy stosuje się rozwinięcie Laplace'a albo eliminację Gaussa.

**Pytanie do przemyślenia:** ustaw wiersz drugi jako sumę wierszy pierwszego i trzeciego. Co wychodzi?

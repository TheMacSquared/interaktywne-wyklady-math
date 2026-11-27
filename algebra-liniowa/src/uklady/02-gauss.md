---
title: Eliminacja Gaussa krok po kroku
---

# Eliminacja Gaussa krok po kroku

Układ zapisujemy jako macierz rozszerzoną: wpisujemy współczynniki i wyrazy wolne. Każdy krok to operacja na wierszach, która nie zmienia rozwiązań:
- zamiana dwóch wierszy,
- pomnożenie wiersza przez liczbę różną od zera,
- dodanie do wiersza wielokrotności innego wiersza.

Celem jest macierz, w której pod pivotami są zera (Gauss–Jordan: także nad nimi), a z niej odczytujemy rozwiązanie.

Wybierz rozmiar układu i zmień współczynniki. Poniżej każdy krok jest pokazany osobno.

```js
import {sliderGroup} from "../components/controls.js";
import {gaussJordan} from "../components/gauss.js";
import {texMatrix} from "../components/format.js";
import {html} from "npm:htl";

const sizeView = Inputs.radio([2, 3], {value: 3, format: (d) => `${d} × ${d}`, label: "Rozmiar układu"});
const n = Generators.input(sizeView);
```

```js
display(sizeView);
```

```js
// Domyślne wartości: pierwszy przykład 2×2, drugi 3×3 (rozwiązanie x = 2, y = 3, z = −1).
const defaults = {
  2: [[2, 1, 5], [1, -1, 1]],
  3: [[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]]
};

const fields = defaults[n].flatMap((row, i) => row.map((v, j) => ({
  name: `r${i}c${j}`,
  label: j === n ? `b${i + 1}` : `a${i + 1}${j + 1}`,
  value: v,
  min: -6,
  max: 6,
  step: 1
})));
const eqView = sliderGroup(fields, {columns: n + 1});
display(eqView);
```

```js
const e = Generators.input(eqView);
```

```js
const M = Array.from({length: n}, (_, i) => Array.from({length: n + 1}, (_, j) => e[`r${i}c${j}`]));
const result = gaussJordan(M);
```

```js
html`<div style="display:flex; flex-direction:column; gap:1rem;">
  ${result.steps.map((s, idx) => html`<div style="border-left:3px solid #cbd5e1; padding-left:.75rem;">
    <p style="margin:0 0 .35rem; font-size:.875rem; color:#475569;"><strong>Krok ${idx}:</strong> ${s.text}</p>
    ${tex.block`${texMatrix(s.M, {bar: n})}`}
  </div>`)}
</div>`
```

```js
result.type === "unique"
  ? html`<p style="color:#15803d;"><strong>Rozwiązanie:</strong> ${result.solution.map((x, i) => `x${n === 2 ? ["₁", "₂"][i] : ["₁", "₂", "₃"][i]} = ${Number(x.toFixed(3))}`).join(", ")}</p>`
  : result.type === "none"
    ? html`<p style="color:#b91c1c;"><strong>Układ sprzeczny.</strong> Jeden z wierszy ma postać 0 = c, gdzie c ≠ 0. Brak rozwiązania.</p>`
    : html`<p style="color:#b45309;"><strong>Nieskończenie wiele rozwiązań.</strong> Są zmienne, które można wybrać dowolnie.</p>`
```

**Pytanie do przemyślenia:** w którym kroku widać, że układ ma dokładnie jedno rozwiązanie? Co trzeba zmienić, żeby pojawiła się sprzeczność?

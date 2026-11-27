// Grupa suwaków. Wartość (`.value`) to obiekt {nazwa: liczba}.
// Zdarzenia "input" z suwaków dymią do elementu grupy, więc Generators.input działa bez dodatkowej pracy.

import {html} from "npm:htl";

export function sliderGroup(fields, {columns = 2} = {}) {
  const inputs = fields.map((f) => {
    const input = html`<input type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.value}" style="flex:1; min-width:0;">`;
    const output = html`<output style="min-width:3.5ch; text-align:right; font-variant-numeric:tabular-nums; color:#0f172a;">${f.value}</output>`;
    input.addEventListener("input", () => { output.textContent = input.value; });
    return {field: f, input, output};
  });

  const wrapper = html`<div style="display:grid; grid-template-columns:repeat(${columns}, minmax(0,1fr)); gap:.5rem 1.25rem;">
    ${inputs.map(({field, input, output}) => html`<label style="display:flex; align-items:center; gap:.5rem; font-size:.875rem; color:#475569;">
      <span style="min-width:2.5rem;">${field.label}</span>
      ${input}
      ${output}
    </label>`)}
  </div>`;

  Object.defineProperty(wrapper, "value", {
    get() {
      return Object.fromEntries(inputs.map(({field, input}) => [field.name, +input.value]));
    }
  });

  return wrapper;
}

// Macierz 2×2 z suwaków — zwraca [[a,b],[c,d]].
export function matrix2Slider({init = [[1, 0], [0, 1]], min = -2, max = 2, step = 0.1} = {}) {
  return sliderGroup([
    {name: "a", label: "a₁₁", value: init[0][0], min, max, step},
    {name: "b", label: "a₁₂", value: init[0][1], min, max, step},
    {name: "c", label: "a₂₁", value: init[1][0], min, max, step},
    {name: "d", label: "a₂₂", value: init[1][1], min, max, step}
  ]);
}

export function toMatrix2(v) {
  return [[v.a, v.b], [v.c, v.d]];
}

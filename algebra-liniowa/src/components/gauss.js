// Eliminacja Gaussa–Jordana z zapisem każdego kroku. Liczby zmiennoprzecinkowe, tolerancja EPS.

import {fmt} from "./format.js";

const EPS = 1e-9;
const copy = (M) => M.map((row) => row.slice());

// M — rozszerzona macierz układu (n równań, n zmiennych + kolumna wyrazów wolnych).
// Zwraca {steps: [{M, text}], final, type, solution}.
//   type: "unique" | "none" (sprzeczny) | "infinite" (nieskończenie wiele)
export function gaussJordan(M0) {
  const M = copy(M0);
  const rows = M.length;
  const cols = M[0].length - 1;
  const steps = [{M: copy(M), text: "Macierz wyjściowa"}];
  let r = 0;

  for (let c = 0; c < cols && r < rows; c++) {
    let p = r;
    while (p < rows && Math.abs(M[p][c]) < EPS) p++;
    if (p === rows) continue; // w tej kolumnie nie ma pivotu — przechodzimy dalej

    if (p !== r) {
      [M[r], M[p]] = [M[p], M[r]];
      steps.push({M: copy(M), text: `Zamieniamy wiersze ${r + 1} i ${p + 1}`});
    }

    const pivot = M[r][c];
    if (Math.abs(pivot - 1) > EPS) {
      M[r] = M[r].map((x) => x / pivot);
      steps.push({M: copy(M), text: `Dzielimy wiersz ${r + 1} przez ${fmt(pivot)}`});
    }

    for (let i = 0; i < rows; i++) {
      if (i === r || Math.abs(M[i][c]) < EPS) continue;
      const f = M[i][c];
      M[i] = M[i].map((x, j) => x - f * M[r][j]);
      steps.push({M: copy(M), text: `Wiersz ${i + 1} ← wiersz ${i + 1} − (${fmt(f)})·wiersz ${r + 1}`});
    }
    r++;
  }

  const inconsistent = M.some((row) => row.slice(0, cols).every((x) => Math.abs(x) < EPS) && Math.abs(row[cols]) > EPS);
  if (inconsistent) return {steps, final: M, type: "none", solution: null};
  if (r < cols) return {steps, final: M, type: "infinite", solution: null};
  return {steps, final: M, type: "unique", solution: M.map((row) => row[cols])};
}

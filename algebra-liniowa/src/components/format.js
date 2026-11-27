// Formatowanie liczb i macierzy do wyświetlania (tekst i LaTeX).

// Liczba zaokrąglona do `digits` miejsc po przecinku, bez zbędnych zer. Bliskie zeru → "0".
export function fmt(x, digits = 2) {
  if (Math.abs(x) < 1e-9) return "0";
  return Number(x.toFixed(digits)).toString();
}

// Macierz jako string LaTeX (do tex.block`${texMatrix(M)}`).
// `bar` — indeks kolumny, przed którą rysujemy pionową kreskę (np. macierz rozszerzona).
export function texMatrix(M, {bar = null} = {}) {
  const cols = M[0].length;
  const spec = Array.from({length: cols}, (_, j) => (j === bar ? "|" : "") + "c").join("");
  const body = M.map((row) => row.map((x) => fmt(x)).join(" & ")).join(" \\\\ ");
  return `\\left[\\begin{array}{${spec}} ${body} \\end{array}\\right]`;
}

// Wektor kolumnowy jako string LaTeX.
export function texVector(v) {
  return texMatrix(v.map((x) => [x]));
}

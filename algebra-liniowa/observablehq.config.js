// See https://observablehq.com/framework/config for documentation.
export default {
  title: "Algebra liniowa — galeria",
  theme: "light",

  pages: [
    {name: "Strona główna", path: "/index"},
    {
      name: "Wektory",
      pages: [
        {name: "Wektory na płaszczyźnie", path: "/wektory/01-wektory"},
        {name: "Kombinacja liniowa", path: "/wektory/02-kombinacja"}
      ]
    },
    {
      name: "Macierz jako przekształcenie",
      pages: [
        {name: "Macierz działa na wektor", path: "/macierze/01-macierz-na-wektor"},
        {name: "Siatka i kolumny macierzy", path: "/macierze/02-siatka"},
        {name: "Składanie przekształceń", path: "/macierze/03-skladanie"},
        {name: "Obrót o kąt", path: "/macierze/04-obrot"},
        {name: "Wyznacznik jako pole", path: "/macierze/05-wyznacznik-pole"},
        {name: "Macierz odwrotna 2×2", path: "/macierze/06-odwrotna"},
        {name: "Wyznacznik 3×3 — Sarrus", path: "/macierze/07-sarrus"}
      ]
    },
    {
      name: "Iloczyn skalarny",
      pages: [
        {name: "Kąt między wektorami", path: "/iloczyn/01-kat"},
        {name: "Rzut wektora", path: "/iloczyn/02-rzut"}
      ]
    },
    {
      name: "Układy równań",
      pages: [
        {name: "Dwie proste na płaszczyźnie", path: "/uklady/01-proste"},
        {name: "Eliminacja Gaussa krok po kroku", path: "/uklady/02-gauss"}
      ]
    }
  ],

  head: `
    <html lang="pl">
    <link rel="icon" href="observable.png" type="image/png" sizes="32x32">
  `,

  root: "src",

  footer: "Galeria prototypów — algebra liniowa, rok I.",
  pager: false,
  toc: true
};

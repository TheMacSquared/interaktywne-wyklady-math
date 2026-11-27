// Pakuje każdą stronę galerii z dist/ do jednego pliku HTML (strona = plik).
// JS (wraz z mathjs, d3, Plot, KaTeX), CSS i ikona są wbudowane w plik.
// Wyjątek: Three.js (jeśli strona 3D wróci do galerii) ładowany jest z esm.sh — potrzebuje internetu.
// Uruchomienie: npm run standalone (buduje dist/ i pakuje). Wynik: dist-standalone/.

import {readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, existsSync} from "node:fs";
import {join, dirname, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import * as esbuild from "esbuild";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const outDir = join(root, "dist-standalone");

const toDataUri = (path, mime) => `data:${mime};base64,${readFileSync(path).toString("base64")}`;

// KaTeX deklaruje po trzy formaty czcionki; zostawiamy woff2 (wszystkie współczesne przeglądarki).
function inlineKatexFonts(css, cssDir) {
  return css.replace(
    /url\((fonts\/[^)]+\.woff2)\) format\("woff2"\),url\([^)]+\) format\("woff"\),url\([^)]+\) format\("truetype"\)/g,
    (_, rel) => `url(${toDataUri(join(cssDir, rel), "font/woff2")}) format("woff2")`
  );
}

// Runtime Frameworka ma leniwe importy (lodash, arquero, duckdb, xlsx…), których galeria nie używa
// i które nie trafiły do dist/. Zamiast przerywać build, podmieniamy je na moduł rzucający błąd —
// wywoła się tylko, gdyby ktoś użył tej funkcji.
const missingModulesStub = {
  name: "missing-modules-stub",
  setup(build) {
    build.onResolve({filter: /^\.\.?\//}, (args) => {
      const target = resolve(args.resolveDir, args.path);
      if (existsSync(target)) return null;
      return {path: target, namespace: "missing-stub"};
    });
    build.onLoad({filter: /.*/, namespace: "missing-stub"}, (args) => ({
      contents: `throw new Error("Ta funkcja nie jest dostępna w wersji standalone: ${args.path.split(/[\\/]/).pop()}");`,
      loader: "js"
    }));
  }
};

async function bundleModules(modules, htmlDir) {
  // Wpis leży w katalogu strony, żeby względne importy ../_observablehq/... trafiły dobrze.
  const entry = join(htmlDir, ".standalone-entry.js");
  writeFileSync(entry, modules.join("\n"));
  try {
    const result = await esbuild.build({
      entryPoints: [entry],
      bundle: true,
      format: "esm",
      minify: true,
      target: "es2022",
      write: false,
      external: ["https://*"],
      logLevel: "warning",
      plugins: [missingModulesStub]
    });
    return result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
  } finally {
    rmSync(entry);
  }
}

async function packPage(htmlPath, outPath) {
  const htmlDir = dirname(htmlPath);
  let html = readFileSync(htmlPath, "utf8");

  // Moduły inline (kod strony) — pójdą do jednego bundla.
  const modules = [...html.matchAll(/<script type="module">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  html = html.replace(/<script type="module">[\s\S]*?<\/script>/g, "");

  // Preload/preconnect nie są potrzebne, gdy wszystko jest wbudowane.
  html = html.replace(/<link rel="(?:module)?preload"[^>]*>|<link rel="modulepreload"[^>]*>|<link rel="preconnect"[^>]*>/g, "");

  // Arkusze stylów lokalne → wbudowane <style>. Zewnętrzne (Google Fonts) zostają.
  html = html.replace(/<link rel="stylesheet" type="text\/css" href="([^"]+)"\s*\/?>/g, (tag, href) => {
    if (/^https?:/.test(href)) return tag;
    const cssPath = join(htmlDir, href);
    if (!existsSync(cssPath)) throw new Error(`Brak pliku CSS: ${cssPath}`);
    return `<style>${inlineKatexFonts(readFileSync(cssPath, "utf8"), dirname(cssPath))}</style>`;
  });

  // Ikona Observable → data URI.
  html = html.replace(/href="\.\.\/_file\/([^"]+\.png)"/g, (_, name) => `href="${toDataUri(join(distDir, "_file", name), "image/png")}"`);
  html = html.replace(/href="(?:\.\/)?_file\/([^"]+\.png)"/g, (_, name) => `href="${toDataUri(join(distDir, "_file", name), "image/png")}"`);

  // Nawigacja: adresy Frameworka (bez rozszerzenia, np. ../macierze/02-siatka) → pliki .html obok siebie.
  // Struktura katalogów zostaje, więc względne ścieżki nadal pasują. Adresy katalogów → ich index.html.
  html = html.replace(/href="([^"#:]*)"/g, (tag, href) => {
    if (href === "" || href.startsWith("_") || href.startsWith("../_") || href.startsWith("./_")) return tag;
    const target = join(htmlDir, href);
    if (href.endsWith("/") || existsSync(join(target, "index.html"))) {
      return `href="${join(href, "index.html").replace(/\\/g, "/")}"`;
    }
    if (existsSync(`${target}.html`)) return `href="${href}.html"`;
    return tag;
  });

  const bundle = await bundleModules(modules, htmlDir);
  // Funkcja zamiast stringa: w stringu zamiany `$&`, `$'` itd. zostałyby podmienione w kodzie bundla.
  html = html.replace("</body>", () => `<script type="module">${bundle}</script>\n</body>`);

  mkdirSync(dirname(outPath), {recursive: true});
  writeFileSync(outPath, html);

  const leftovers = [...html.matchAll(/(?:href|src)="(\.\.\/_[^"]*)"/g)].map((m) => m[1]);
  if (leftovers.length) console.warn(`  UWAGA: pozostały odwołania do plików zewnętrznych: ${leftovers.join(", ")}`);
  return html.length;
}

const pages = readdirSync(distDir, {recursive: true}).filter((f) => f.endsWith(".html"));

for (const page of pages) {
  const size = await packPage(join(distDir, page), join(outDir, page));
  console.log(`standalone: ${page} — ${(size / 1024 / 1024).toFixed(2)} MB`);
}

// Copia os logos usados pelo site para public/ e gera a imagem Open Graph (1200×630).
// Rode depois de `npm run build` nesta pasta.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { svgDocument, renderPng, fmt } from "./lib.mjs";
import { monogram, wordmark, lineName, place, paint, colors } from "./marks.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const brand = path.join(root, "brand");
const publicBrand = path.join(root, "public/brand");
const appDir = path.join(root, "src/app");
fs.mkdirSync(publicBrand, { recursive: true });

const copies = [
  ["logo/izzaloh/izzaloh-horizontal-preto.svg", "izzaloh-horizontal-preto.svg"],
  ["logo/izzaloh/izzaloh-horizontal-branco.svg", "izzaloh-horizontal-branco.svg"],
  ["logo/izzaloh/izzaloh-principal-gradiente.svg", "izzaloh-principal-gradiente.svg"],
  ["logo/izzaloh/izzaloh-principal-branco.svg", "izzaloh-principal-branco.svg"],
  ["logo/izzaloh/izzaloh-monograma-branco.svg", "izzaloh-monograma-branco.svg"],
  ["logo/izzaloh/izzaloh-monograma-compacto-preto.svg", "izzaloh-monograma-compacto-preto.svg"],
  ["logo/izzaloh/izzaloh-monograma-compacto-branco.svg", "izzaloh-monograma-compacto-branco.svg"],
  ["logo/lingerie/izzaloh-lingerie-gradiente.svg", "izzaloh-lingerie-gradiente.svg"],
  ["logo/lingerie/izzaloh-lingerie-branco.svg", "izzaloh-lingerie-branco.svg"],
  ["logo/home/izzaloh-home-preto.svg", "izzaloh-home-preto.svg"],
  ["logo/home/izzaloh-home-branco.svg", "izzaloh-home-branco.svg"],
  ["icons/avatar-izzaloh.png", "logo-quadrado.png"],
  ["elementos/padrao-coracoes-linho.svg", "padrao-coracoes.svg"],
  ["elementos/padrao-grade-home.svg", "padrao-grade-home.svg"],
];
for (const [from, to] of copies) fs.copyFileSync(path.join(brand, from), path.join(publicBrand, to));

// Ícones do App Router (convenção de arquivos: app/icon.svg e app/apple-icon.png)
fs.copyFileSync(path.join(brand, "icons/favicon.svg"), path.join(appDir, "icon.svg"));
fs.copyFileSync(path.join(brand, "icons/apple-touch-icon.png"), path.join(appDir, "apple-icon.png"));

// Imagem Open Graph: linho à esquerda com o logo, faixa degradê à direita.
const W = 1200;
const H = 630;
const gradient = paint("gradient", "og", 0, W);
const mark = monogram({ size: 300 });
const word = wordmark({ size: 92 });
const sub = lineName("LINGERIE  ·  HOME", { size: 24, letterSpacing: 0.5 });
const blockHeight = mark.height + 36 + word.height + 34 + sub.height;
const top = (H - blockHeight) / 2;
const body = [
  `<rect width="${W}" height="${H}" fill="${colors.linen}"/>`,
  `<rect y="${H - 14}" width="${W}" height="14" fill="${gradient.fill}"/>`,
  place(mark, (W - mark.width) / 2, top, gradient.fill),
  place(word, (W - word.width) / 2, top + mark.height + 36, colors.ink),
  place(sub, (W - sub.width) / 2, top + mark.height + 36 + word.height + 34, colors.stone),
].join("\n");
const og = svgDocument({ width: W, height: H, body, defs: gradient.defs, title: "IZZALOH" });
fs.writeFileSync(path.join(appDir, "opengraph-image.png"), renderPng(og, W));
fs.writeFileSync(path.join(appDir, "opengraph-image.alt.txt"), "IZZALOH — Lingerie e Home");
console.log("Assets do site atualizados.", fmt(blockHeight));

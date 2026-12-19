// Gera as imagens das lojas nos marketplaces (Shopee e Mercado Livre) em brand/marketplaces/.
// Rode depois de `npm run build` nesta pasta: `npm run marketplaces`.
// Regras da Shopee: logotipo sem contato nem redes sociais; capa 2:1, até 2 MB, de preferência sem texto.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { svgDocument, renderPng } from "./lib.mjs";
import { monogram, wordmark, lineName, place, paint, colors } from "./marks.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const brand = path.join(root, "brand");
const output = path.join(brand, "marketplaces");
fs.mkdirSync(output, { recursive: true });

/** Padrão de corações em contorno, o mesmo de brand/elementos, como <pattern> repetível. */
function heartPattern(id, stroke, background, scale = 1) {
  const heart = "M0 0.36C-0.52 0.02-0.54-0.42-0.26-0.46C-0.11-0.48-0.02-0.38 0-0.27C0.02-0.38 0.11-0.48 0.26-0.46C0.54-0.42 0.52 0.02 0 0.36Z";
  const tile = 240 * scale;
  const shape = (x, y) => `<path d="${heart}" transform="translate(${x * scale} ${y * scale}) scale(${18 * scale})" fill="none" stroke="${stroke}" stroke-width="0.09"/>`;
  const dot = (x, y) => `<circle cx="${x * scale}" cy="${y * scale}" r="${2 * scale}" fill="${stroke}"/>`;
  return `<pattern id="${id}" width="${tile}" height="${tile}" patternUnits="userSpaceOnUse"><rect width="${tile}" height="${tile}" fill="${background}"/>${shape(60, 60)}${shape(180, 180)}${dot(180, 60)}${dot(60, 180)}</pattern>`;
}

/** Grade fina da linha 3D, como <pattern>. */
function gridPattern(id, stroke, background, cell = 48) {
  return `<pattern id="${id}" width="${cell}" height="${cell}" patternUnits="userSpaceOnUse"><rect width="${cell}" height="${cell}" fill="${background}"/><path d="M${cell} 0H0V${cell}" fill="none" stroke="${stroke}" stroke-width="1.2" opacity="0.55"/></pattern>`;
}

function save(name, svg, width) {
  const png = renderPng(svg, width);
  fs.writeFileSync(path.join(output, `${name}.png`), png);
  fs.writeFileSync(path.join(output, `${name}.svg`), svg);
  const kb = Math.round(png.length / 1024);
  console.log(`${name}.png  ${width}px  ${kb} KB`);
  if (kb > 2048) throw new Error(`${name}.png passa de 2 MB`);
}

// 1. Logotipo quadrado (Shopee e Mercado Livre): o avatar da marca em 1024 px.
const avatar = fs.readFileSync(path.join(brand, "icons/avatar-izzaloh.svg"), "utf8");
fs.writeFileSync(path.join(output, "logo-loja-1024.png"), renderPng(avatar, 1024));
console.log("logo-loja-1024.png  1024px");

// 2. Capa da loja na Shopee: 2:1, sem texto. Padrão de corações com o monograma ao centro.
{
  const W = 1600;
  const H = 800;
  const gradient = paint("gradient", "capa", W * 0.3, W * 0.7);
  const mark = monogram({ size: 340 });
  const body = [
    `<rect width="${W}" height="${H}" fill="url(#coracoes)"/>`,
    `<circle cx="${W / 2}" cy="${H / 2}" r="250" fill="${colors.linen}"/>`,
    `<circle cx="${W / 2}" cy="${H / 2}" r="250" fill="none" stroke="${colors.sand}" stroke-width="3"/>`,
    place(mark, (W - mark.width) / 2, (H - mark.height) / 2, gradient.fill),
    `<rect y="${H - 16}" width="${W}" height="16" fill="url(#faixa)"/>`,
  ].join("\n");
  const defs = gradient.defs + heartPattern("coracoes", colors.taupe, colors.linen, 1.2) + paint("gradient", "faixa", 0, W).defs;
  save("capa-loja-1600x800", svgDocument({ width: W, height: H, body, defs, title: "Capa IZZALOH" }), W);
}

// 3. Banners por linha para a Decoração da Loja (2:1). Texto curto, sem contato, preço ou promoção.
function lineBanner({ name, title, tagline, background, ink, accent, patternDefs }) {
  const W = 1600;
  const H = 800;
  const gradient = paint("gradient", `g-${name}`, 0, W);
  const word = wordmark({ size: 150 });
  const line = lineName(title, { size: 46, letterSpacing: 0.62 });
  const sub = lineName(tagline, { size: 34, letterSpacing: 0.04 });
  const gap1 = 30;
  const gap2 = 54;
  const block = word.height + gap1 + line.height + gap2 + sub.height;
  const top = (H - block) / 2;
  const card = { x: 170, y: top - 80, w: W - 340, h: block + 160 };
  const body = [
    `<rect width="${W}" height="${H}" fill="url(#p-${name})"/>`,
    `<rect x="${card.x}" y="${card.y}" width="${card.w}" height="${card.h}" rx="28" fill="${background}"/>`,
    place(word, (W - word.width) / 2, top, accent === "gradient" ? gradient.fill : accent),
    place(line, (W - line.width) / 2, top + word.height + gap1, ink),
    place(sub, (W - sub.width) / 2, top + word.height + gap1 + line.height + gap2, colors.stone),
    `<rect y="${H - 16}" width="${W}" height="16" fill="${gradient.fill}"/>`,
  ].join("\n");
  save(`banner-${name}-1600x800`, svgDocument({ width: W, height: H, body, defs: gradient.defs + patternDefs, title: `Banner ${title}` }), W);
}

lineBanner({
  name: "lingerie",
  title: "LINGERIE",
  tagline: "Algodão, renda e conforto para todos os dias.",
  background: colors.paper,
  ink: colors.ink,
  accent: "gradient",
  patternDefs: heartPattern("p-lingerie", colors.taupe, colors.linen, 1),
});

lineBanner({
  name: "3d",
  title: "3D",
  tagline: "Organizadores, utilidades e acessórios em impressão 3D.",
  background: colors.paper,
  ink: colors.ink,
  accent: colors.ink,
  patternDefs: gridPattern("p-3d", colors.taupe, colors.linen),
});

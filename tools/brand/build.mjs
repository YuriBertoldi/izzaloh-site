// Gera todos os arquivos de logotipo da IZZALOH em brand/logo e os ícones do site.
// Uso: node build.mjs   (a partir de tools/brand)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { svgDocument, writeSvgAndPng, fmt } from "./lib.mjs";
import { monogram, wordmark, lineName, place, paint, colors } from "./marks.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const logoDir = path.join(root, "brand/logo");
const iconDir = path.join(root, "brand/icons");
fs.rmSync(logoDir, { recursive: true, force: true });
fs.rmSync(iconDir, { recursive: true, force: true });

const MARGIN = 24;

/** Logo vertical: monograma, wordmark e (opcional) nome da linha, centralizados. */
function vertical({ compact = false, line, color, lineColor }) {
  const mark = monogram({ size: 260, compact, weight: compact ? 0.008 : 0.012 });
  const word = wordmark({ size: 92 });
  const sub = line ? lineName(line, lineStyle(line, 26)) : null;
  const width = Math.max(mark.width, word.width, sub ? sub.width : 0) + MARGIN * 2;
  let y = MARGIN;
  const parts = [];
  const { fill, defs } = paint(color, "brandGradient", 0, width);
  parts.push(place(mark, (width - mark.width) / 2, y, fill));
  y += mark.height + 34;
  parts.push(place(word, (width - word.width) / 2, y, fill));
  y += word.height;
  if (sub) {
    y += 30;
    parts.push(place(sub, (width - sub.width) / 2, y, lineColor ?? fill));
    y += sub.height;
  }
  return svgDocument({ width, height: y + MARGIN, body: parts.join("\n"), defs, title: title(line) });
}

/** Logo horizontal: monograma | filete | wordmark (+ nome da linha alinhado à esquerda). */
function horizontal({ compact = false, line, color, lineColor }) {
  const mark = monogram({ size: 200, compact, weight: compact ? 0.008 : 0.014 });
  const word = wordmark({ size: 84 });
  const sub = line ? lineName(line, lineStyle(line, 22)) : null;
  const textBlock = word.height + (sub ? 24 + sub.height : 0);
  const height = Math.max(mark.height, textBlock) + MARGIN * 2;
  const ruleX = MARGIN + mark.width + 34;
  const textX = ruleX + 38;
  const width = textX + Math.max(word.width, sub ? sub.width : 0) + MARGIN;
  const { fill, defs } = paint(color, "brandGradient", 0, width);
  const textY = (height - textBlock) / 2;
  const parts = [
    place(mark, MARGIN, (height - mark.height) / 2, fill),
    `<rect x="${fmt(ruleX)}" y="${fmt(height * 0.22)}" width="2" height="${fmt(height * 0.56)}" fill="${fill}"/>`,
    place(word, textX, textY, fill),
  ];
  if (sub) parts.push(place(sub, textX + 3, textY + word.height + 24, lineColor ?? fill));
  return svgDocument({ width, height, body: parts.join("\n"), defs, title: title(line) });
}

/** Só o monograma (versão reduzida). */
function markOnly({ compact = false, color }) {
  const mark = monogram({ size: 400, compact, weight: compact ? 0.01 : 0.016 });
  const width = mark.width + MARGIN * 2;
  const height = mark.height + MARGIN * 2;
  const { fill, defs } = paint(color, "brandGradient", 0, width);
  return svgDocument({ width, height, body: place(mark, MARGIN, MARGIN, fill), defs, title: "IZZALOH monograma" });
}

/** Ícone quadrado (avatar de redes, marketplaces, favicon). shape: circle | square. */
function icon({ compact = true, background, foreground, shape = "circle", size = 512 }) {
  const mark = monogram({ size: size * (compact ? 0.56 : 0.6), compact, weight: compact ? 0.012 : 0.02 });
  const scale = Math.min((size * 0.66) / mark.width, (size * 0.62) / mark.height, 1);
  const { fill, defs } = paint(background, "iconGradient", 0, size);
  const backdrop =
    shape === "circle"
      ? `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${fill}"/>`
      : `<rect width="${size}" height="${size}" rx="${size * 0.18}" fill="${fill}"/>`;
  const x = (size - mark.width * scale) / 2;
  const y = (size - mark.height * scale) / 2;
  const body = `${backdrop}<g transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt(scale)})">${mark.draw(foreground)}</g>`;
  return svgDocument({ width: size, height: size, body, defs, title: "IZZALOH" });
}

/** Nomes curtos (3D) ficam maiores e menos espaçados para ter o mesmo peso visual de LINGERIE. */
function lineStyle(line, size) {
  return line.length <= 3 ? { size: size * 1.35, letterSpacing: 0.3 } : { size, letterSpacing: 0.62 };
}

function title(line) {
  return line ? `IZZALOH ${line}` : "IZZALOH";
}

const out = (name, svg, widths = [1200]) => writeSvgAndPng(path.join(logoDir, name), svg, widths);
const variants = [
  ["gradiente", "gradient"],
  ["preto", colors.ink],
  ["branco", colors.paper],
];

// Marca-mãe
for (const [suffix, color] of variants) {
  out(`izzaloh/izzaloh-principal-${suffix}`, vertical({ color }));
  out(`izzaloh/izzaloh-horizontal-${suffix}`, horizontal({ color }));
  out(`izzaloh/izzaloh-monograma-${suffix}`, markOnly({ color }), [1024]);
  out(`izzaloh/izzaloh-monograma-compacto-${suffix}`, markOnly({ color, compact: true }), [1024]);
}

// IZZALOH LINGERIE — script + degradê
for (const [suffix, color] of variants) {
  const lineColor = suffix === "gradiente" ? colors.stone : undefined;
  out(`lingerie/izzaloh-lingerie-${suffix}`, vertical({ color, line: "LINGERIE", lineColor }));
  out(`lingerie/izzaloh-lingerie-horizontal-${suffix}`, horizontal({ color, line: "LINGERIE", lineColor }));
}

// IZZALOH 3D — monograma compacto, preto/branco/taupe, sem degradê
const variants3d = [
  ["preto", colors.ink],
  ["branco", colors.paper],
  ["taupe", colors.taupe],
];
for (const [suffix, color] of variants3d) {
  out(`3d/izzaloh-3d-${suffix}`, vertical({ color, compact: true, line: "3D" }));
  out(`3d/izzaloh-3d-horizontal-${suffix}`, horizontal({ color, compact: true, line: "3D" }));
}

// Ícones / avatares
const iconOut = (name, svg, widths) => writeSvgAndPng(path.join(iconDir, name), svg, widths);
iconOut("avatar-izzaloh", icon({ background: "gradient", foreground: colors.paper, compact: false }), [1024]);
iconOut("avatar-lingerie", icon({ background: "gradient", foreground: colors.paper, compact: true }), [1024]);
iconOut("avatar-3d", icon({ background: colors.ink, foreground: colors.paper }), [1024]);
iconOut("avatar-3d-areia", icon({ background: colors.sand, foreground: colors.ink }), [1024]);
iconOut("favicon", icon({ background: "gradient", foreground: colors.paper, shape: "square", size: 64 }), [32, 192, 512]);
iconOut("apple-touch-icon", icon({ background: "gradient", foreground: colors.paper, shape: "square", size: 180 }), [180]);

console.log("Marca gerada em", path.relative(process.cwd(), path.join(root, "brand")));

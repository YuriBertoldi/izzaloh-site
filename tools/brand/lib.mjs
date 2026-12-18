// Utilidades para gerar a marca IZZALOH: carrega fontes OFL (Fontsource),
// converte texto em contornos SVG e renderiza PNG com fundo transparente.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import { Resvg } from "@resvg/resvg-js";

const here = path.dirname(fileURLToPath(import.meta.url));

export function loadFont(family, weight = 400, style = "normal") {
  const file = path.join(
    here,
    "node_modules/@fontsource",
    family,
    "files",
    `${family}-latin-${weight}-${style}.woff`,
  );
  const buffer = fs.readFileSync(file);
  return opentype.parse(buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength));
}

/**
 * Converte um texto em contorno. letterSpacing em unidades de em (0.2 = 20% do tamanho).
 * Retorna { d, box } com a caixa delimitadora real do desenho.
 */
export function textPath(font, text, { size, x = 0, y = 0, letterSpacing = 0 } = {}) {
  let cursor = x;
  const parts = [];
  const glyphs = font.stringToGlyphs(text);
  glyphs.forEach((glyph, index) => {
    const glyphPath = glyph.getPath(cursor, y, size);
    parts.push(glyphPath);
    let advance = (glyph.advanceWidth / font.unitsPerEm) * size;
    if (index < glyphs.length - 1) {
      advance += (font.getKerningValue(glyph, glyphs[index + 1]) / font.unitsPerEm) * size;
      advance += letterSpacing * size;
    }
    cursor += advance;
  });
  const merged = new opentype.Path();
  parts.forEach((part) => merged.extend(part));
  const box = merged.getBoundingBox();
  return { d: merged.toPathData(2), box, width: cursor - x };
}

/** Largura do texto já com espaçamento, para centralizar antes de desenhar. */
export function textWidth(font, text, size, letterSpacing = 0) {
  return textPath(font, text, { size, letterSpacing }).width;
}

export function svgDocument({ width, height, body, defs = "", title = "IZZALOH" }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${fmt(width)} ${fmt(height)}" width="${fmt(width)}" height="${fmt(height)}" role="img" aria-label="${title}">
<title>${title}</title>
${defs ? `<defs>${defs}</defs>\n` : ""}${body}
</svg>
`;
}

export function fmt(value) {
  return Number(value.toFixed(2)).toString();
}

export function writeSvgAndPng(outputBase, svg, pngWidths = [1024]) {
  fs.mkdirSync(path.dirname(outputBase), { recursive: true });
  fs.writeFileSync(`${outputBase}.svg`, svg);
  for (const width of pngWidths) {
    const png = new Resvg(svg, {
      fitTo: { mode: "width", value: width },
      background: "rgba(0,0,0,0)",
    })
      .render()
      .asPng();
    const suffix = pngWidths.length > 1 ? `@${width}` : "";
    fs.writeFileSync(`${outputBase}${suffix}.png`, png);
  }
}

export function renderPng(svg, width) {
  return new Resvg(svg, { fitTo: { mode: "width", value: width } }).render().asPng();
}

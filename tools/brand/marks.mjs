// Peças da marca IZZALOH: monograma IL com coração, wordmark e assinaturas de linha.
// Tudo vira contorno (path), então os SVG não dependem de fontes instaladas.
import { loadFont, textPath, fmt } from "./lib.mjs";

export const colors = {
  coral: "#F5576C",
  rose: "#D14FA0",
  violet: "#9150E8",
  ink: "#151515",
  paper: "#FFFFFF",
  linen: "#F7F3EE",
  sand: "#E6D9C6",
  taupe: "#A8957C",
  stone: "#6B6560",
};

const scriptFont = loadFont("pinyon-script");
const serifFont = loadFont("cormorant-garamond", 600);
const sansFont = loadFont("jost", 400);
// Versão reduzida: itálico serifado, legível em favicon e avatar pequeno.
const compactFont = loadFont("cormorant-garamond", 700, "italic");

const HEART =
  "M0 0.36C-0.52 0.02-0.54-0.42-0.26-0.46C-0.11-0.48-0.02-0.38 0-0.27C0.02-0.38 0.11-0.48 0.26-0.46C0.54-0.42 0.52 0.02 0 0.36Z";

/** Cor sólida ou degradê da linha LINGERIE (aplicado em toda a largura da peça). */
export function paint(kind, id, x1, x2) {
  if (kind !== "gradient") return { fill: kind, defs: "" };
  return {
    fill: `url(#${id})`,
    defs: `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${fmt(x1)}" y1="0" x2="${fmt(x2)}" y2="0"><stop offset="0" stop-color="${colors.coral}"/><stop offset="0.5" stop-color="${colors.rose}"/><stop offset="1" stop-color="${colors.violet}"/></linearGradient>`,
  };
}

/**
 * Monograma IL na origem (0,0) = canto superior esquerdo da caixa.
 * `weight` engrossa o traço do script (contorno da mesma cor) para leitura em tamanhos pequenos.
 */
export function monogram({ size = 200, weight = 0.012, compact = false, shiftL = 0.1 } = {}) {
  const font = compact ? compactFont : scriptFont;
  const letterI = textPath(font, "I", { size, x: 0, y: size * 0.78 });
  const letterL = textPath(font, "L", {
    size,
    x: size * (compact ? 0.24 : shiftL),
    y: size * (compact ? 0.78 : 0.86),
  });
  const minX = Math.min(letterI.box.x1, letterL.box.x1);
  const minY = Math.min(letterI.box.y1, letterL.box.y1);
  const maxX = Math.max(letterI.box.x2, letterL.box.x2);
  const maxY = Math.max(letterI.box.y2, letterL.box.y2);
  const heartSize = size * 0.15;
  // Coração apoiado no alto da haste, levemente à direita do centro, como no logo original.
  const heartX = compact ? (letterI.box.x1 + letterI.box.x2) / 2 + size * 0.03 : minX + (maxX - minX) * 0.62;
  const heartY = minY - heartSize * 0.2;
  const top = heartY - heartSize * 0.48;
  const stroke = size * weight;
  const pad = stroke;
  const offsetX = -minX + pad;
  const offsetY = -top + pad;
  const width = maxX - minX + pad * 2;
  const height = maxY - top + pad * 2;
  const draw = (fill) =>
    `<g transform="translate(${fmt(offsetX)} ${fmt(offsetY)})" fill="${fill}" stroke="${fill}" stroke-width="${fmt(stroke)}" stroke-linejoin="round">` +
    `<path d="${letterI.d}"/><path d="${letterL.d}"/>` +
    `<path d="${HEART}" transform="translate(${fmt(heartX)} ${fmt(heartY)}) scale(${fmt(heartSize)})" stroke-width="${fmt(stroke / heartSize)}"/>` +
    `</g>`;
  return { width, height, draw };
}

/** Wordmark IZZALOH em serifa de alto contraste com espaçamento largo. */
export function wordmark({ size = 100, letterSpacing = 0.2 } = {}) {
  const word = textPath(serifFont, "IZZALOH", { size, x: 0, y: 0, letterSpacing });
  const offsetX = -word.box.x1;
  const offsetY = -word.box.y1;
  const width = word.box.x2 - word.box.x1;
  const height = word.box.y2 - word.box.y1;
  const draw = (fill) => `<path transform="translate(${fmt(offsetX)} ${fmt(offsetY)})" fill="${fill}" d="${word.d}"/>`;
  return { width, height, draw };
}

/** Assinatura da linha (LINGERIE / HOME) em sans geométrica, caixa alta, bem espaçada. */
export function lineName(text, { size = 40, letterSpacing = 0.5 } = {}) {
  const word = textPath(sansFont, text, { size, x: 0, y: 0, letterSpacing });
  const offsetX = -word.box.x1;
  const offsetY = -word.box.y1;
  const width = word.box.x2 - word.box.x1;
  const height = word.box.y2 - word.box.y1;
  const draw = (fill) => `<path transform="translate(${fmt(offsetX)} ${fmt(offsetY)})" fill="${fill}" d="${word.d}"/>`;
  return { width, height, draw };
}

export function place(piece, x, y, fill) {
  return `<g transform="translate(${fmt(x)} ${fmt(y)})">${piece.draw(fill)}</g>`;
}

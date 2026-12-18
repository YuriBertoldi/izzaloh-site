// Gera modelos de etiquetas, embalagens e elementos gráficos em brand/aplicacoes e brand/elementos.
// Medidas reais: 1 mm = 10 unidades do viewBox. Campos entre colchetes são para preencher.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeSvgAndPng, fmt } from "./lib.mjs";
import { monogram, wordmark, lineName, place, paint, colors } from "./marks.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const appDir = path.join(root, "brand/aplicacoes");
const elementDir = path.join(root, "brand/elementos");
fs.rmSync(appDir, { recursive: true, force: true });
fs.rmSync(elementDir, { recursive: true, force: true });

const HEART =
  "M0 0.36C-0.52 0.02-0.54-0.42-0.26-0.46C-0.11-0.48-0.02-0.38 0-0.27C0.02-0.38 0.11-0.48 0.26-0.46C0.54-0.42 0.52 0.02 0 0.36Z";

function doc(widthMm, heightMm, body, defs = "", label = "IZZALOH") {
  const w = widthMm * 10;
  const h = heightMm * 10;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${widthMm}mm" height="${heightMm}mm" role="img" aria-label="${label}">
<title>${label}</title>
${defs ? `<defs>${defs}</defs>\n` : ""}${body}
</svg>
`;
}

/** Texto em contorno centralizado em x. */
function centered(text, { size, y, width, color, spacing = 0.3 }) {
  const piece = lineName(text, { size, letterSpacing: spacing });
  return place(piece, (width - piece.width) / 2, y, color);
}

function left(text, { size, x, y, color, spacing = 0.12 }) {
  return place(lineName(text, { size, letterSpacing: spacing }), x, y, color);
}

function scaled(piece, targetWidth, x, y, fill) {
  const scale = targetWidth / piece.width;
  return {
    svg: `<g transform="translate(${fmt(x)} ${fmt(y)}) scale(${fmt(scale)})">${piece.draw(fill)}</g>`,
    height: piece.height * scale,
  };
}

function save(dir, name, svg, width = 1200) {
  writeSvgAndPng(path.join(dir, name), svg, [width]);
}

// 1) Tag de papel LINGERIE 50×90 mm — frente (degradê) e verso (dados do produto)
{
  const W = 500;
  const H = 900;
  const gradient = paint("gradient", "tagGradient", 0, W);
  const hole = `<circle cx="${W / 2}" cy="70" r="28" fill="none" stroke="${colors.paper}" stroke-width="3"/>`;
  const mark = scaled(monogram({ size: 300 }), 300, 100, 220, colors.paper);
  const word = scaled(wordmark({ size: 100 }), 340, 80, 220 + mark.height + 50, colors.paper);
  const front =
    `<rect width="${W}" height="${H}" rx="24" fill="${gradient.fill}"/>${hole}` +
    mark.svg +
    word.svg +
    centered("LINGERIE", { size: 22, y: 220 + mark.height + 50 + word.height + 30, width: W, color: colors.paper, spacing: 0.62 }) +
    centered("@IZZALOH_LINGERIE", { size: 18, y: 820, width: W, color: colors.paper, spacing: 0.2 });
  save(appDir, "tag-lingerie-frente", doc(50, 90, front, gradient.defs, "Tag IZZALOH LINGERIE — frente"), 600);

  const rows = ["CÓDIGO  [LING-000]", "TAMANHO  [ ]", "COR  [ ]", "COMPOSIÇÃO  [ ]", "LAVAGEM  [ ]"];
  const back =
    `<rect width="${W}" height="${H}" rx="24" fill="${colors.paper}" stroke="${colors.line ?? "#E4DED6"}" stroke-width="3"/>` +
    `<circle cx="${W / 2}" cy="70" r="28" fill="none" stroke="${colors.taupe}" stroke-width="3"/>` +
    scaled(monogram({ size: 200, compact: true }), 110, 195, 150, colors.ink).svg +
    rows
      .map(
        (row, index) =>
          left(row, { size: 19, x: 50, y: 400 + index * 80, color: colors.ink }) +
          `<rect x="50" y="${440 + index * 80}" width="400" height="1.5" fill="${colors.sand}"/>`,
      )
      .join("") +
    centered("OBRIGADA PELA ESCOLHA", { size: 16, y: 830, width: W, color: colors.stone, spacing: 0.3 });
  save(appDir, "tag-lingerie-verso", doc(50, 90, back, "", "Tag IZZALOH LINGERIE — verso"), 600);
}

// 2) Selo adesivo redondo 50 mm (fechamento de embalagem) — LINGERIE e HOME
{
  const S = 500;
  const gradient = paint("gradient", "sealGradient", 0, S);
  const sealLingerie =
    `<circle cx="250" cy="250" r="250" fill="${gradient.fill}"/>` +
    `<circle cx="250" cy="250" r="225" fill="none" stroke="${colors.paper}" stroke-width="2"/>` +
    scaled(monogram({ size: 300 }), 250, 125, 120, colors.paper).svg +
    centered("IZZALOH", { size: 30, y: 360, width: S, color: colors.paper, spacing: 0.5 });
  save(appDir, "selo-lingerie-50mm", doc(50, 50, sealLingerie, gradient.defs, "Selo IZZALOH LINGERIE"), 600);

  const sealHome =
    `<circle cx="250" cy="250" r="250" fill="${colors.ink}"/>` +
    `<circle cx="250" cy="250" r="225" fill="none" stroke="${colors.sand}" stroke-width="2"/>` +
    scaled(monogram({ size: 300, compact: true }), 150, 175, 110, colors.paper).svg +
    centered("IZZALOH", { size: 30, y: 340, width: S, color: colors.paper, spacing: 0.5 }) +
    centered("HOME", { size: 20, y: 390, width: S, color: colors.sand, spacing: 0.6 });
  save(appDir, "selo-home-50mm", doc(50, 50, sealHome, "", "Selo IZZALOH HOME"), 600);
}

// 3) Etiqueta de caixa HOME 100×50 mm (produto impresso em 3D)
{
  const W = 1000;
  const H = 500;
  const mark = scaled(monogram({ size: 300, compact: true }), 120, 60, 70, colors.ink);
  const word = scaled(wordmark({ size: 100 }), 300, 60, 70 + mark.height + 30, colors.ink);
  const fields = ["PRODUTO  [NOME DO PRODUTO]", "CÓDIGO  [HOME-000]", "MATERIAL  [PLA / PETG]", "COR  [PRETO / BRANCO / BEGE]", "MEDIDAS  [L × P × A MM]"];
  const body =
    `<rect width="${W}" height="${H}" fill="${colors.paper}" stroke="${colors.ink}" stroke-width="3"/>` +
    mark.svg +
    word.svg +
    left("HOME", { size: 20, x: 62, y: 70 + mark.height + 30 + word.height + 22, color: colors.taupe, spacing: 0.6 }) +
    `<rect x="420" y="60" width="2" height="380" fill="${colors.sand}"/>` +
    fields.map((field, index) => left(field, { size: 22, x: 460, y: 80 + index * 75, color: colors.ink })).join("") +
    left("FEITO NO BRASIL COM IMPRESSÃO 3D", { size: 15, x: 60, y: 430, color: colors.stone, spacing: 0.2 });
  save(appDir, "etiqueta-caixa-home-100x50mm", doc(100, 50, body, "", "Etiqueta de caixa IZZALOH HOME"), 1200);
}

// 4) Cartão de agradecimento 90×50 mm (frente)
{
  const W = 900;
  const H = 500;
  const gradient = paint("gradient", "cardGradient", 0, W);
  const body =
    `<rect width="${W}" height="${H}" fill="${colors.linen}"/>` +
    `<rect y="${H - 16}" width="${W}" height="16" fill="${gradient.fill}"/>` +
    scaled(monogram({ size: 300 }), 140, 380, 50, colors.ink).svg +
    centered("OBRIGADA POR ESCOLHER A IZZALOH", { size: 24, y: 250, width: W, color: colors.ink, spacing: 0.25 }) +
    centered("MARQUE A GENTE NO INSTAGRAM", { size: 17, y: 320, width: W, color: colors.stone, spacing: 0.25 }) +
    centered("@IZZALOH_LINGERIE", { size: 20, y: 370, width: W, color: colors.rose, spacing: 0.25 });
  save(appDir, "cartao-agradecimento-90x50mm", doc(90, 50, body, gradient.defs, "Cartão de agradecimento IZZALOH"), 1200);
}

// 5) Elementos gráficos
{
  // Padrão de corações (papel de seda, fundo de banner) — módulo 60×60
  const heart = (x, y, s, color) =>
    `<path d="${HEART}" transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${color}" stroke-width="${fmt(1.6 / s)}"/>`;
  const tile = (color, bg) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240"><title>Padrão de corações IZZALOH</title>` +
    (bg ? `<rect width="240" height="240" fill="${bg}"/>` : "") +
    heart(60, 60, 18, color) +
    heart(180, 180, 18, color) +
    `<circle cx="180" cy="60" r="2" fill="${color}"/><circle cx="60" cy="180" r="2" fill="${color}"/></svg>\n`;
  save(elementDir, "padrao-coracoes-rose", tile(colors.rose), 480);
  save(elementDir, "padrao-coracoes-linho", tile(colors.taupe, colors.linen), 480);

  // Grade de pontos HOME (minimal, remete à camada da impressão 3D)
  const dots = [];
  for (let x = 20; x < 240; x += 40) for (let y = 20; y < 240; y += 40) dots.push(`<circle cx="${x}" cy="${y}" r="2.2" fill="${colors.taupe}"/>`);
  save(
    elementDir,
    "padrao-grade-home",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240"><title>Grade de pontos IZZALOH HOME</title>${dots.join("")}</svg>\n`,
    480,
  );

  // Faixa de degradê e coração isolado
  const band = paint("gradient", "bandGradient", 0, 1200);
  save(
    elementDir,
    "faixa-degrade",
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 24" width="1200" height="24"><title>Faixa degradê IZZALOH</title><defs>${band.defs}</defs><rect width="1200" height="24" fill="${band.fill}"/></svg>\n`,
    1200,
  );
  for (const [suffix, color] of [["rose", colors.rose], ["preto", colors.ink], ["branco", colors.paper]]) {
    save(
      elementDir,
      `coracao-${suffix}`,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-0.6 -0.55 1.2 1" width="120" height="100"><title>Coração IZZALOH</title><path d="${HEART}" fill="${color}"/></svg>\n`,
      240,
    );
  }
}

console.log("Aplicações e elementos gerados.");

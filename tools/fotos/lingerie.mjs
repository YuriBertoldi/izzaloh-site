// Prepara as fotos das peças (publicadas no Instagram da marca) para o site:
// apaga a palavra "Frente" do fundo e completa o tecido até a imagem ficar quadrada.
// A peça em si não é alterada.
// Uso: node tools/fotos/lingerie.mjs <pasta com as fotos originais> <pasta de saída>
import path from "node:path";
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("../../node_modules/sharp");
const [origem, saida] = process.argv.slice(2);
if (!origem || !saida) throw new Error("Informe a pasta de origem e a de saída.");

const LADO = 1000;
const GRADE = 24; // tamanho do bloco usado para medir a luz do fundo

// texto: [x0, y0, x1, y1] da palavra "Frente"; topo: linhas cortadas em cima
const fotos = [
  { post: "DJ1mQsaAQQL", nome: "ling-001-vinho", texto: [97, 792, 322, 872] },
  { post: "DJ1kF-qAkvo", nome: "ling-002-verde-agua", texto: [83, 655, 308, 731] },
  { post: "DJ1nBajgmm1", nome: "ling-003-preto" },
  { post: "DKSTEMsgvvp", nome: "ling-004-coracoes" },
  { post: "DJ1mmRZAPfr", nome: "ling-005-cupcakes", texto: [79, 566, 300, 641] },
  { post: "DKPigBsgK27", nome: "ling-006-rosa", texto: [74, 629, 300, 704] },
  { post: "DJ1mFh2AHwj", nome: "ling-007-pink", texto: [101, 639, 326, 713] },
  { post: "DJ1nOmZgsy6", nome: "ling-008-bege", topo: 12, texto: [72, 812, 297, 891] },
  { post: "DJ1khzTA3Vt", nome: "ling-009-preto", texto: [810, 569, 1035, 644] },
  { post: "DJ1kSOHAKWb", nome: "ling-010-branco", texto: [130, 511, 355, 587] },
  { post: "DJ1lzg5gSU0", nome: "ling-011-verde-agua", texto: [169, 502, 394, 580] },
  { post: "DJ1lajMgKw7", nome: "ling-012-vermelho", texto: [108, 578, 333, 657] },
  { post: "DJ1itdTAcoA", nome: "ling-013-branco", texto: [114, 370, 321, 441] },
  { post: "DJ1iXbPAhoB", nome: "ling-014-branco", texto: [79, 666, 308, 740] },
  { post: "DJ1j1g8A3kN", nome: "ling-015-roxo", texto: [844, 99, 1069, 178] },
];

const luz = (d, i) => 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];

/** A sombra das letras é escura como a peça: descarta as manchas que cabem inteiras na área do texto. */
function tirarSombraDoTexto(bruto, w, h, [x0, y0, x1, y1]) {
  const m = 12;
  const visto = new Uint8Array(w * h);
  for (let y = Math.max(0, y0 - m); y <= Math.min(h - 1, y1 + m); y++)
    for (let x = Math.max(0, x0 - m); x <= Math.min(w - 1, x1 + m); x++) {
      if (!bruto[y * w + x] || visto[y * w + x]) continue;
      const mancha = [y * w + x];
      visto[y * w + x] = 1;
      let dentro = true;
      for (let k = 0; k < mancha.length; k++) {
        const X = mancha[k] % w,
          Y = (mancha[k] / w) | 0;
        if (X < x0 - m || X > x1 + m || Y < y0 - m || Y > y1 + m) dentro = false;
        for (const [a, b] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const i = (Y + b) * w + X + a;
          if (X + a < 0 || X + a >= w || Y + b < 0 || Y + b >= h || !bruto[i] || visto[i]) continue;
          visto[i] = 1;
          mancha.push(i);
        }
      }
      if (dentro) for (const i of mancha) bruto[i] = 0;
    }
}

/** Marca o que é peça (bem mais escuro ou colorido que o tecido do fundo), com uma folga em volta. */
function acharPeca(d, w, h, folga, texto) {
  const amostra = [];
  for (let i = 0; i < w * h; i += 37) amostra.push(luz(d, i * 3));
  amostra.sort((x, y) => x - y);
  const claro = amostra[(amostra.length * 0.8) | 0];
  const bruto = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const p = i * 3;
    const cor = Math.max(d[p], d[p + 1], d[p + 2]) - Math.min(d[p], d[p + 1], d[p + 2]);
    if (luz(d, p) < claro - 60 || cor > 38) bruto[i] = 1;
  }
  if (texto) tirarSombraDoTexto(bruto, w, h, texto);
  const peca = new Uint8Array(w * h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (bruto[y * w + x])
        for (let k = -folga; k <= folga; k++) {
          if (x + k >= 0 && x + k < w) peca[y * w + x + k] = 1;
          if (y + k >= 0 && y + k < h) peca[(y + k) * w + x] = 1;
        }
  return peca;
}

/** Relevo do tecido (sem a luz geral) de um pedaço limpo da própria foto, para completar o fundo. */
function acharTextura(d, w, h, peca, evitar) {
  const t = 110;
  let melhor = null;
  for (let y = 4; y + t < h - 4; y += 14)
    for (let x = 4; x + t < w - 4; x += 14) {
      if (evitar && x < evitar[2] + 25 && x + t > evitar[0] - 25 && y < evitar[3] + 25 && y + t > evitar[1] - 25) continue;
      let ruim = 0,
        soma = 0,
        soma2 = 0,
        n = 0;
      for (let b = 0; b < t; b += 3)
        for (let a = 0; a < t; a += 3) {
          const i = (y + b) * w + x + a;
          const l = luz(d, i * 3);
          ruim += peca[i];
          soma += l;
          soma2 += l * l;
          n++;
        }
      const nota = ruim * 50 + (soma2 / n - (soma / n) ** 2);
      if (!melhor || nota < melhor.nota) melhor = { x, y, nota };
    }
  const l = new Float32Array(t * t);
  for (let i = 0; i < l.length; i++) l[i] = luz(d, ((melhor.y + ((i / t) | 0)) * w + melhor.x + (i % t)) * 3);
  const r = 12;
  const relevo = l.map((v, i) => {
    const x = i % t,
      y = (i / t) | 0;
    let soma = 0,
      n = 0;
    for (let b = -r; b <= r; b += 2)
      for (let a = -r; a <= r; a += 2)
        if (x + a >= 0 && x + a < t && y + b >= 0 && y + b < t) {
          soma += l[(y + b) * t + x + a];
          n++;
        }
    return Math.max(-14, Math.min(14, v - soma / n));
  });
  const dobra = (v) => {
    const m = ((v % (2 * t)) + 2 * t) % (2 * t);
    return m < t ? m : 2 * t - 1 - m;
  };
  return (x, y) => relevo[dobra(y) * t + dobra(x)];
}

function apagarTexto(d, w, h, [x0, y0, x1, y1], peca, textura) {
  const m = 24;
  const X0 = Math.max(0, x0 - m),
    Y0 = Math.max(0, y0 - m),
    X1 = Math.min(w - 1, x1 + m),
    Y1 = Math.min(h - 1, y1 + m);
  const bw = X1 - X0 + 1,
    bh = Y1 - Y0 + 1;
  const g = (x, y) => (Y0 + y) * w + X0 + x;
  // Moldura: média local do tecido em volta da caixa; dentro, transição suave entre as bordas.
  const media = (x, y, c) => {
    let soma = 0,
      n = 0;
    for (let b = -9; b <= 9; b += 2)
      for (let a = -9; a <= 9; a += 2) {
        const X = X0 + x + a,
          Y = Y0 + y + b;
        if (X < 0 || Y < 0 || X >= w || Y >= h || peca[Y * w + X]) continue;
        soma += d[(Y * w + X) * 3 + c];
        n++;
      }
    return n ? soma / n : null;
  };
  const livre = new Uint8Array(bw * bh);
  for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) livre[y * bw + x] = peca[g(x, y)] ? 0 : 1;
  const canais = [0, 1, 2].map((c) => {
    const f = new Float32Array(bw * bh);
    const fixo = new Uint8Array(bw * bh);
    let soma = 0,
      n = 0;
    for (let y = 0; y < bh; y++)
      for (let x = 0; x < bw; x++)
        if ((x === 0 || y === 0 || x === bw - 1 || y === bh - 1) && livre[y * bw + x]) {
          const v = media(x, y, c);
          if (v === null) continue;
          f[y * bw + x] = v;
          fixo[y * bw + x] = 1;
          soma += v;
          n++;
        }
    for (let i = 0; i < f.length; i++) if (!fixo[i]) f[i] = soma / n;
    for (let k = 0; k < 900; k++)
      for (let y = 0; y < bh; y++)
        for (let x = 0; x < bw; x++) {
          const i = y * bw + x;
          if (fixo[i] || !livre[i]) continue;
          let s = 0,
            q = 0;
          const vizinhos = [
            [x > 0, i - 1],
            [x < bw - 1, i + 1],
            [y > 0, i - bw],
            [y < bh - 1, i + bw],
          ];
          for (const [dentro, j] of vizinhos) {
            if (!dentro || !livre[j]) continue;
            s += f[j];
            q++;
          }
          if (q) f[i] = s / q;
        }
    return f;
  });
  for (let y = 0; y < bh; y++)
    for (let x = 0; x < bw; x++) {
      const i = y * bw + x;
      if (!livre[i]) continue;
      const borda = Math.min(x, y, bw - 1 - x, bh - 1 - y, 12) / 12;
      const p = g(x, y) * 3;
      for (let c = 0; c < 3; c++) d[p + c] = Math.max(0, Math.min(255, d[p + c] * (1 - borda) + (canais[c][i] + textura(X0 + x, Y0 + y)) * borda));
    }
}

/** Cor suave do fundo ao longo da linha `y`, ignorando a peça (escura ou colorida). */
function bordaSuave(d, w, y0, y1) {
  const amostras = [];
  for (let gx = 0; gx * GRADE < w; gx++) {
    const px = [];
    for (let y = y0; y < y1; y++)
      for (let x = gx * GRADE; x < Math.min(w, (gx + 1) * GRADE); x++) {
        const i = (y * w + x) * 3;
        px.push([luz(d, i), d[i], d[i + 1], d[i + 2]]);
      }
    px.sort((a, b) => a[0] - b[0]);
    amostras.push(px[(px.length * 0.6) | 0].slice(1));
  }
  const claro = amostras.map((a) => luz(a, 0)).sort((a, b) => a - b)[(amostras.length / 2) | 0];
  const ok = amostras.map((a) => Math.abs(luz(a, 0) - claro) < 30 && Math.max(...a) - Math.min(...a) < 45);
  return Array.from({ length: w }, (_, x) => {
    const soma = [0, 0, 0];
    let peso = 0;
    amostras.forEach((a, g) => {
      if (!ok[g]) return;
      const k = Math.exp(-(((x - (g + 0.5) * GRADE) / 90) ** 2)) + 1e-6;
      peso += k;
      for (let c = 0; c < 3; c++) soma[c] += a[c] * k;
    });
    return soma.map((v) => v / peso);
  });
}

for (const { post, nome, texto, topo: corte = 0 } of fotos) {
  const arquivo = path.join(origem, `${post}.jpg`);
  const meta = await sharp(arquivo).metadata();
  // Foto em pé é deitada para completar as laterais e volta no final.
  const emPe = meta.height > meta.width;
  const entrada = sharp(arquivo).extract({ left: 0, top: corte, width: meta.width, height: meta.height - corte });
  const { data, info } = await (emPe ? entrada.rotate(90) : entrada).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const peca = acharPeca(data, w, h, 5, texto);
  const textura = acharTextura(data, w, h, peca, texto);
  if (texto) apagarTexto(data, w, h, texto, peca, textura);

  const topo = (w - h) >> 1;
  const quadro = Buffer.alloc(w * w * 3);
  data.copy(quadro, topo * w * 3);
  const cima = bordaSuave(data, w, 0, 10);
  const baixo = bordaSuave(data, w, h - 10, h);
  const mistura = 26;
  const pinta = (y, x, cor, forca) => {
    const i = (y * w + x) * 3;
    const relevo = textura(x, y) * 0.4; // leve, para a repetição do tecido não aparecer
    for (let c = 0; c < 3; c++) quadro[i + c] = Math.max(0, Math.min(255, quadro[i + c] * (1 - forca) + (cor[c] + relevo) * forca));
  };
  for (let x = 0; x < w; x++) {
    for (let y = 0; y < topo; y++) pinta(y, x, cima[x], 1);
    for (let y = topo + h; y < w; y++) pinta(y, x, baixo[x], 1);
    for (let k = 0; k < mistura; k++) {
      if (!peca[k * w + x]) pinta(topo + k, x, cima[x], 1 - k / mistura);
      if (!peca[(h - 1 - k) * w + x]) pinta(topo + h - 1 - k, x, baixo[x], 1 - k / mistura);
    }
  }
  const pronto = sharp(quadro, { raw: { width: w, height: w, channels: 3 } });
  await (emPe ? pronto.rotate(-90) : pronto)
    .resize(LADO, LADO)
    .webp({ quality: 84 })
    .toFile(path.join(saida, `${nome}.webp`));
}
console.log(`${fotos.length} fotos prontas.`);

// Corrige o export estático do Next 16.5 para hospedagem simples (GitHub Pages):
// o build grava os payloads de prefetch em pastas (`home/__next.home/__PAGE__.txt`),
// mas o roteador do navegador pede o nome achatado (`home/__next.home.__PAGE__.txt`).
// Sem isso a navegação funciona, porém cada prefetch gera um 404 e a troca de página fica mais lenta.
// Este script cria a cópia com o nome achatado ao lado da pasta. Nada é removido.
import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.argv[2] ?? "out");
let created = 0;

function listFiles(directory, prefix = "") {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const relative = prefix ? `${prefix}/${entry.name}` : entry.name;
    return entry.isDirectory() ? listFiles(path.join(directory, entry.name), relative) : [relative];
  });
}

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(directory, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of listFiles(full)) {
        const flatName = `${entry.name}.${file.split("/").join(".")}`;
        const target = path.join(directory, flatName);
        if (!fs.existsSync(target)) {
          fs.copyFileSync(path.join(full, file), target);
          created += 1;
        }
      }
    } else {
      walk(full);
    }
  }
}

if (!fs.existsSync(outDir)) {
  console.error(`Pasta ${outDir} não encontrada. Rode "next build" antes.`);
  process.exit(1);
}
walk(outDir);
console.log(`Prefetch: ${created} arquivo(s) com nome achatado criados em ${path.relative(process.cwd(), outDir) || "."}.`);

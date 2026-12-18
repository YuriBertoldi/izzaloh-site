/** Caminho de arquivo em /public respeitando o basePath (GitHub Pages sem domínio próprio). */
export function asset(path: string): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

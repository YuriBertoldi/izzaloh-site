/**
 * Catálogo IZZALOH — fonte única para o site e, depois, para os anúncios dos marketplaces.
 *
 * Regras:
 * - Só entram produtos que aparecem nas publicações da marca. Nada é inventado.
 * - `price: null` = preço não confirmado ("Consulte pelo WhatsApp").
 * - `images: []` = sem foto autorizada ainda; o site mostra um marcador neutro.
 * - `pending` lista o que a proprietária ainda precisa confirmar.
 */

export type ProductLine = "lingerie" | "3d";

export type ProductStatus =
  | "sob-consulta" // aparece no Instagram, disponibilidade a confirmar
  | "disponivel" // estoque e preço confirmados
  | "em-breve"; // em desenvolvimento (linha 3D)

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  code: string; // LING-### ou 3D-###
  slug: string;
  line: ProductLine;
  category: string; // slug da categoria
  name: string;
  summary: string;
  description: string;
  features: string[];
  material: string | null;
  colors: string[];
  sizes: string[];
  dimensions: string | null;
  price: number | null;
  status: ProductStatus;
  images: ProductImage[];
  marketplaces: { shopee: string | null; mercadoLivre: string | null };
  source: string; // de onde veio a informação
  pending: string[];
}

export interface Category {
  slug: string;
  line: ProductLine;
  name: string;
  description: string;
}

export const categories: Category[] = [
  { slug: "calcinhas", line: "lingerie", name: "Calcinhas", description: "Modelos em algodão, com e sem renda." },
  { slug: "sutias-e-bralettes", line: "lingerie", name: "Sutiãs e bralettes", description: "Sustentação leve e acabamento em renda." },
  { slug: "pijamas", line: "lingerie", name: "Pijamas e camisolas", description: "Para dormir com conforto." },
  { slug: "infantil", line: "lingerie", name: "Infantil", description: "Calcinhas infantis de algodão." },
  { slug: "organizadores", line: "3d", name: "Organizadores", description: "Maquiagem, joias, perfumes e gavetas." },
  { slug: "cozinha", line: "3d", name: "Cozinha", description: "Descanso de colher, suporte para esponja e sacolas." },
  { slug: "utilidades", line: "3d", name: "Utilidades domésticas", description: "Dispenser de sacos de lixo, ganchos e suportes." },
  { slug: "chaveiros-e-acessorios", line: "3d", name: "Chaveiros e acessórios", description: "Chaveiros, lembrancinhas e pequenos presentes." },
  { slug: "personalizados", line: "3d", name: "Personalizados", description: "Peças sob encomenda: nomes, medidas e cores do seu jeito." },
];

const noMarketplace = { shopee: null, mercadoLivre: null };
const lingeriePending = ["Preço", "Tamanhos e estoque", "Fotos autorizadas"];

export const products: Product[] = [
  {
    code: "LING-001",
    slug: "calcinha-cos-renda-duplo",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha com cós de renda duplo",
    summary: "Algodão com cós largo de renda dupla.",
    description: "Calcinha de algodão com cós de renda dupla, que acompanha o corpo sem marcar. Uma peça para o dia a dia, com acabamento delicado.",
    features: ["Cós de renda dupla", "Corpo em algodão"],
    material: "100% algodão (segundo a publicação da marca)",
    colors: ["Vinho", "Pink"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: [...lingeriePending, "Composição exata do cós de renda"],
  },
  {
    code: "LING-002",
    slug: "calcola-algodao",
    line: "lingerie",
    category: "calcinhas",
    name: "Calçola de algodão",
    summary: "Modelagem confortável, cobertura total.",
    description: "Calçola 100% algodão, com cobertura total e toque macio, pensada para conforto o dia inteiro.",
    features: ["Cobertura total", "Toque macio"],
    material: "100% algodão",
    colors: [],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 23/06/2025",
    pending: [...lingeriePending, "Cores disponíveis"],
  },
  {
    code: "LING-003",
    slug: "bralette-renda",
    line: "lingerie",
    category: "sutias-e-bralettes",
    name: "Bralette de renda",
    summary: "Renda com alças finas, sem aro.",
    description: "Bralette de renda com alças finas e sem aro, para usar por baixo da roupa ou aparecendo.",
    features: ["Sem aro", "Alças finas"],
    material: null,
    colors: ["Preto"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie (foto sem legenda)",
    pending: [...lingeriePending, "Composição", "Se tem bojo removível"],
  },
  {
    code: "LING-004",
    slug: "short-doll-coracoes",
    line: "lingerie",
    category: "pijamas",
    name: "Short-doll estampa corações",
    summary: "Regata de alcinha e short com estampa de corações.",
    description: "Pijama de regata de alcinha e short com estampa de corações e viés contrastante.",
    features: ["Regata de alcinha", "Short com viés"],
    material: null,
    colors: ["Branco com corações pink"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie (foto sem legenda)",
    pending: [...lingeriePending, "Composição do tecido"],
  },
  {
    code: "LING-005",
    slug: "calcinha-box-infantil",
    line: "lingerie",
    category: "infantil",
    name: "Calcinha box infantil",
    summary: "Algodão com forro de algodão, estampas divertidas.",
    description: "Calcinha box infantil 96% algodão, com forro 100% algodão. Conforto e qualidade para as crianças.",
    features: ["Forro 100% algodão", "Estampas variadas"],
    material: "96% algodão; forro 100% algodão",
    colors: ["Estampas sortidas"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 29/09/2025",
    pending: [...lingeriePending, "Se a linha infantil continua"],
  },
  {
    code: "LING-006",
    slug: "calcinha-infantil-algodao",
    line: "lingerie",
    category: "infantil",
    name: "Calcinha infantil de algodão",
    summary: "Algodão com lacinho, modelagem tradicional.",
    description: "Calcinha infantil 100% algodão, com lacinho na frente e elástico macio.",
    features: ["Lacinho frontal"],
    material: "100% algodão",
    colors: ["Rosa"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 29/05/2025",
    pending: [...lingeriePending, "Se a linha infantil continua"],
  },
];

export const lineInfo: Record<ProductLine, { name: string; path: string; tagline: string }> = {
  lingerie: {
    name: "IZZALOH LINGERIE",
    path: "/lingerie/",
    tagline: "Algodão, renda e conforto para todos os dias.",
  },
  "3d": {
    name: "IZZALOH 3D",
    path: "/3d/",
    tagline: "Organizadores, utilidades e acessórios feitos em impressão 3D.",
  },
};

export function productsByLine(line: ProductLine): Product[] {
  return products.filter((product) => product.line === line);
}

export function categoriesByLine(line: ProductLine): Category[] {
  return categories.filter((category) => category.line === line);
}

export function findProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function findCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function productPath(product: Product): string {
  return `/produtos/${product.slug}/`;
}

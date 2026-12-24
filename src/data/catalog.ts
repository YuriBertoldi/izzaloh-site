/**
 * Catálogo IZZALOH — fonte única para o site e, depois, para os anúncios dos marketplaces.
 *
 * Regras:
 * - Só entram produtos que aparecem nas publicações da marca ou nas lojas dela. Nada é inventado.
 * - `price: null` = preço não confirmado ("Consulte pelo WhatsApp").
 * - `images: []` = sem foto autorizada ainda; o site mostra um marcador neutro.
 * - `pending` lista o que a proprietária ainda precisa confirmar.
 */

export type ProductLine = "lingerie" | "3d";

export type ProductStatus =
  | "sob-consulta" // aparece no Instagram, disponibilidade a confirmar
  | "disponivel" // à venda: preço confirmado aqui ou anúncio ativo em um marketplace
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
const shopeeUrl = (itemId: string) => `https://shopee.com.br/product/1939292562/${itemId}/`;
const mercadoLivreUrl = (itemId: string) => `https://produto.mercadolivre.com.br/MLB-${itemId}-_JM`;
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
  {
    code: "3D-009",
    slug: "organizador-de-bancada-5-divisoes",
    line: "3d",
    category: "organizadores",
    name: "Organizador de bancada 5 divisões",
    summary: "Maquiagem, pincéis e itens de banheiro à mão e no lugar.",
    description: "Organizador de bancada com cinco divisões para deixar maquiagem, pincéis e itens de banheiro à mão e no lugar.",
    features: ["1 divisão comprida atrás, 2 no meio e 2 na frente", "Peça única, sem montagem", "Lateral canelada"],
    material: "PLA (plástico de origem vegetal)",
    colors: ["Branco", "Preto"],
    sizes: [],
    dimensions: "15,5 × 10,5 × 6,5 cm (largura × profundidade × altura); 143 g",
    price: null,
    status: "disponivel",
    images: [
      { src: "/produtos/3d-009-branco-1.webp", alt: "Organizador de bancada branco visto de cima, com cinco divisões" },
      { src: "/produtos/3d-009-branco-2.webp", alt: "Organizador de bancada branco visto de trás, com a lateral canelada" },
      { src: "/produtos/3d-009-preto.webp", alt: "Organizador de bancada preto (imagem ilustrativa)" },
      { src: "/produtos/3d-009-cores.webp", alt: "Organizador de bancada nas cores preto e branco (imagem ilustrativa)" },
    ],
    marketplaces: { shopee: shopeeUrl("58276036231"), mercadoLivre: mercadoLivreUrl("8233093340") },
    source: "Loja IZZALOH na Shopee, 24/12/2026. Design original: The Print Drawer (CC0)",
    pending: ["Foto real da peça preta"],
  },
  {
    code: "3D-002",
    slug: "alca-para-sacolas",
    line: "3d",
    category: "cozinha",
    name: "Alça ergonômica para sacolas",
    summary: "Junta as sacolas de mercado e deixa carregar mais confortável.",
    description:
      "Alça de mão para juntar e carregar sacolas de mercado com mais conforto. Na Shopee, venda com 1 ou 2 unidades; no Mercado Livre, o par.",
    features: ["Sulco para encaixar as alças das sacolas", "4 apoios para os dedos", "Pequena, cabe na bolsa"],
    material: "PLA (plástico de origem vegetal)",
    colors: ["Branco", "Preto"],
    sizes: [],
    dimensions: "11 × 2,5 × 2,5 cm (comprimento × largura × altura); 17 g cada",
    price: null,
    status: "disponivel",
    images: [
      { src: "/produtos/3d-002-branco-1.webp", alt: "Alça para sacolas branca em pé, com os apoios para os dedos" },
      { src: "/produtos/3d-002-branco-2.webp", alt: "Alça para sacolas branca deitada" },
      { src: "/produtos/3d-002-preto.webp", alt: "Duas alças para sacolas pretas (imagem ilustrativa)" },
      { src: "/produtos/3d-002-cores.webp", alt: "Alças para sacolas nas cores preto e branco (imagem ilustrativa)" },
    ],
    marketplaces: { shopee: shopeeUrl("58276032585"), mercadoLivre: mercadoLivreUrl("8233131740") },
    source: "Loja IZZALOH na Shopee, 24/12/2026. Design original: vila (CC0)",
    pending: ["Foto real da peça preta"],
  },
  {
    code: "3D-001",
    slug: "descanso-de-colher-4-vagas",
    line: "3d",
    category: "cozinha",
    name: "Descanso de colher com bandeja",
    summary: "Apoio para 4 colheres ou espátulas, com bandeja para os respingos.",
    description:
      "Apoio de bancada para colheres e espátulas, com bandeja que segura os respingos enquanto você cozinha. Não apoie utensílio que acabou de sair da panela ou do fogo: o PLA pode deformar com o calor.",
    features: ["4 vagas para apoiar os cabos", "Bandeja com ranhuras que recolhe os respingos", "Lavar à mão com água fria"],
    material: "PLA (plástico de origem vegetal)",
    colors: ["Branco", "Preto"],
    sizes: [],
    dimensions: "10 × 15 × 3,5 cm (largura × comprimento × altura); 69 g",
    price: null,
    status: "disponivel",
    images: [
      { src: "/produtos/3d-001-branco-1.webp", alt: "Descanso de colher branco com bandeja e quatro vagas" },
      { src: "/produtos/3d-001-preto.webp", alt: "Descanso de colher preto (imagem ilustrativa)" },
      { src: "/produtos/3d-001-cores.webp", alt: "Descanso de colher nas cores preto e branco (imagem ilustrativa)" },
    ],
    marketplaces: { shopee: shopeeUrl("58276032502"), mercadoLivre: mercadoLivreUrl("8233131582") },
    source: "Loja IZZALOH na Shopee, 24/12/2026. Design original: The Print Drawer (CC0)",
    pending: ["Foto real da peça preta"],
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

/**
 * Catálogo IZZALOH — fonte única para o site e, depois, para os anúncios dos marketplaces.
 *
 * Regras:
 * - Só entram produtos que aparecem nas publicações da marca ou nas lojas dela. Nada é inventado.
 * - `price: null` = preço não confirmado ("Consulte pelo WhatsApp").
 * - Fotos de lingerie: publicadas no Instagram da marca e autorizadas pela proprietária (24/12/2026). Só fotos da peça, sem pessoas.
 * - `pending` lista o que a proprietária ainda precisa confirmar.
 */

export type ProductLine = "lingerie" | "3d";

export type ProductStatus =
  | "sob-consulta" // aparece no Instagram, disponibilidade a confirmar
  | "disponivel"; // à venda: preço confirmado aqui ou anúncio ativo em um marketplace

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
  { slug: "sutias-e-bralettes", line: "lingerie", name: "Tops e conjuntos", description: "Peças em renda para usar por baixo ou aparecendo." },
  { slug: "pijamas", line: "lingerie", name: "Pijamas e shorts", description: "Para dormir e ficar em casa com conforto." },
  { slug: "infantil", line: "lingerie", name: "Infantil", description: "Algodão macio, com lacinho e estampas." },
  { slug: "organizadores", line: "3d", name: "Organizadores", description: "Para maquiagem, pincéis e itens de banheiro." },
  { slug: "cozinha", line: "3d", name: "Cozinha", description: "Descanso de colher e alça para sacolas." },
];

const noMarketplace = { shopee: null, mercadoLivre: null };
const shopeeUrl = (itemId: string) => `https://shopee.com.br/product/1939292562/${itemId}/`;
const mercadoLivreUrl = (itemId: string) => `https://produto.mercadolivre.com.br/MLB-${itemId}-_JM`;
const lingeriePending = ["Preço", "Tamanhos e estoque", "Cores ainda disponíveis"];

export const products: Product[] = [
  {
    code: "LING-001",
    slug: "calcinha-cos-renda-duplo",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha com cós de renda duplo",
    summary: "Algodão com cós largo de renda dupla.",
    description: "Calcinha de algodão com cós largo de renda dupla. Uma peça para o dia a dia, com acabamento delicado.",
    features: ["Cós de renda dupla", "Corpo em algodão"],
    material: "100% algodão",
    colors: ["Vinho", "Branco"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-001-vinho.webp", alt: "Calcinha vinho com cós largo de renda floral" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025 e 17/06/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-007",
    slug: "calcinha-tifany",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha Tifany",
    summary: "Algodão com laterais e cós de renda.",
    description: "Calcinha Tifany em algodão, com laterais e cós de renda.",
    features: ["Laterais de renda", "Cós de renda"],
    material: "100% algodão",
    colors: ["Pink", "Vermelho"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-007-pink.webp", alt: "Calcinha Tifany pink com laterais e cós de renda" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025 e 05/06/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-010",
    slug: "calcinha-asa-delta",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha Asa Delta",
    summary: "Algodão liso, cavada nas pernas.",
    description: "Calcinha Asa Delta em algodão liso, com modelagem mais cavada nas pernas.",
    features: ["Modelagem cavada", "Algodão liso"],
    material: "100% algodão",
    colors: ["Branco", "Rosa"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-010-branco.webp", alt: "Calcinha Asa Delta branca de algodão liso" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025 e 29/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-002",
    slug: "calcola-algodao",
    line: "lingerie",
    category: "calcinhas",
    name: "Calçola de algodão",
    summary: "Modelagem confortável, mais cobertura.",
    description: "Calçola em algodão, com mais cobertura, pensada para o conforto do dia inteiro.",
    features: ["Mais cobertura", "Algodão liso"],
    material: "100% algodão",
    colors: ["Verde-água", "Preto"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-002-verde-agua.webp", alt: "Calçola verde-água de algodão" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025 e 23/06/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-009",
    slug: "calcinha-box-cotton",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha box de cotton",
    summary: "Modelo shortinho em cotton com elastano.",
    description: "Calcinha box em cotton com elastano, no modelo shortinho, que acompanha o movimento.",
    features: ["Modelo shortinho", "Cotton com elastano"],
    material: "96% algodão, 4% elastano",
    colors: ["Preto"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-009-preto.webp", alt: "Calcinha box preta de cotton" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-011",
    slug: "calcinha-fio-asa-delta",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha Fio Asa Delta",
    summary: "Fio em algodão liso.",
    description: "Calcinha fio Asa Delta em algodão liso, cavada nas pernas.",
    features: ["Modelo fio", "Algodão liso"],
    material: "100% algodão",
    colors: ["Verde-água"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-011-verde-agua.webp", alt: "Calcinha Fio Asa Delta verde-água" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-012",
    slug: "calcinha-fio-pop",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha Fio Pop",
    summary: "Algodão com renda nas laterais e atrás.",
    description: "Calcinha Fio Pop em algodão, com renda nas laterais e na parte de trás.",
    features: ["Modelo fio", "Laterais e parte de trás em renda"],
    material: "100% algodão",
    colors: ["Vermelho"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-012-vermelho.webp", alt: "Calcinha Fio Pop vermelha com laterais de renda" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-013",
    slug: "calcinha-fio-camila",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha Fio Camila",
    summary: "Algodão com renda e laterais reguláveis.",
    description: "Calcinha Fio Camila em algodão, com renda e regulagem nas laterais.",
    features: ["Modelo fio", "Regulagem nas laterais", "Detalhe em renda"],
    material: "100% algodão",
    colors: ["Branco"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-013-branco.webp", alt: "Calcinha Fio Camila branca com laterais reguláveis e lacinhos" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-014",
    slug: "calcinha-fio-eva",
    line: "lingerie",
    category: "calcinhas",
    name: "Calcinha Fio Eva",
    summary: "Algodão com cós de renda.",
    description: "Calcinha Fio Eva em algodão, com cós largo de renda.",
    features: ["Modelo fio", "Cós de renda"],
    material: "100% algodão",
    colors: ["Branco"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-014-branco.webp", alt: "Calcinha Fio Eva branca com cós largo de renda" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-003",
    slug: "bralette-renda",
    line: "lingerie",
    category: "sutias-e-bralettes",
    name: "Top Iza de renda",
    summary: "Top de renda com alças e base larga.",
    description: "Top Iza em renda, com alças e base larga, para usar por baixo da roupa ou aparecendo.",
    features: ["Todo em renda", "Base larga de renda"],
    material: null,
    colors: ["Preto"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-003-preto.webp", alt: "Top Iza preto de renda" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: [...lingeriePending, "Composição do tecido"],
  },
  {
    code: "LING-015",
    slug: "conjunto-segredo",
    line: "lingerie",
    category: "sutias-e-bralettes",
    name: "Conjunto Segredo",
    summary: "Sutiã e calcinha em renda, com alças reguláveis.",
    description: "Conjunto Segredo: sutiã e calcinha em renda, com lacinhos e alças reguláveis.",
    features: ["Sutiã e calcinha", "Alças reguláveis", "Lacinhos no acabamento"],
    material: null,
    colors: ["Roxo"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-015-roxo.webp", alt: "Conjunto Segredo roxo com sutiã e calcinha de renda" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: [...lingeriePending, "Composição do tecido"],
  },
  {
    code: "LING-004",
    slug: "short-doll-coracoes",
    line: "lingerie",
    category: "pijamas",
    name: "Baby-doll estampa corações",
    summary: "Blusinha de alcinha e short com estampa de corações.",
    description: "Baby-doll com blusinha de alcinha e short, estampa de corações e viés pink.",
    features: ["Blusinha de alcinha", "Short com viés"],
    material: null,
    colors: ["Branco com corações pink"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-004-coracoes.webp", alt: "Baby-doll branco com estampa de corações pink" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 30/05/2025",
    pending: [...lingeriePending, "Composição do tecido"],
  },
  {
    code: "LING-008",
    slug: "short-segunda-pele",
    line: "lingerie",
    category: "pijamas",
    name: "Short segunda pele",
    summary: "Cotton com elastano, liso.",
    description: "Short segunda pele em cotton com elastano, liso, para usar por baixo de vestidos e saias ou em casa.",
    features: ["Cotton com elastano", "Liso"],
    material: "96% algodão, 4% elastano",
    colors: ["Bege"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-008-bege.webp", alt: "Short segunda pele bege" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-005",
    slug: "calcinha-box-infantil",
    line: "lingerie",
    category: "infantil",
    name: "Calcinha box infantil",
    summary: "Cotton com forro de algodão, estampas divertidas.",
    description: "Calcinha box infantil em cotton, com forro 100% algodão. Conforto e qualidade para as crianças.",
    features: ["Forro 100% algodão", "Lacinho na frente"],
    material: "96% algodão, 4% elastano; forro 100% algodão",
    colors: ["Estampas variadas"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-005-cupcakes.webp", alt: "Calcinha box infantil rosa com estampa de cupcakes" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 19/05/2025 e 29/09/2025",
    pending: lingeriePending,
  },
  {
    code: "LING-006",
    slug: "calcinha-infantil-algodao",
    line: "lingerie",
    category: "infantil",
    name: "Calcinha infantil de algodão",
    summary: "Algodão com lacinho, modelagem tradicional.",
    description: "Calcinha infantil em algodão, com lacinho na frente.",
    features: ["Lacinho na frente", "Modelagem tradicional"],
    material: "100% algodão",
    colors: ["Rosa"],
    sizes: [],
    dimensions: null,
    price: null,
    status: "sob-consulta",
    images: [{ src: "/produtos/ling-006-rosa.webp", alt: "Calcinha infantil rosa com lacinho" }],
    marketplaces: noMarketplace,
    source: "Instagram @izzaloh_lingerie, 29/05/2025",
    pending: lingeriePending,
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
    tagline: "Organizadores e utilidades feitos em impressão 3D.",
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

/** Outras peças da linha, da mesma categoria primeiro. Infantil e adulto nunca se misturam. */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const isKids = (item: Product) => item.category === "infantil";
  const sameCategory = (item: Product) => Number(item.category === product.category);
  return products
    .filter((item) => item.line === product.line && item.code !== product.code && isKids(item) === isKids(product))
    .sort((a, b) => sameCategory(b) - sameCategory(a))
    .slice(0, limit);
}

export function findCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}

export function productPath(product: Product): string {
  return `/produtos/${product.slug}/`;
}

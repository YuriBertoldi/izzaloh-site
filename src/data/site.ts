/**
 * Dados institucionais da IZZALOH.
 * Somente informações já públicas ou confirmadas. O que falta fica em `pendingConfirmation`
 * e NÃO aparece no site como se fosse verdade.
 */
export const site = {
  name: "IZZALOH",
  legalName: null as string | null, // [CONFIRMAR] razão social / MEI
  description: "IZZALOH é uma marca de família: lingerie de algodão confortável e, em breve, objetos funcionais para organizar a casa.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",
  // Número público na bio do Instagram (@izzaloh_lingerie). [CONFIRMAR se continua o oficial]
  whatsappNumber: "5527997221510",
  whatsappDisplay: "(27) 99722-1510",
  instagram: {
    handle: "@izzaloh_lingerie",
    url: "https://www.instagram.com/izzaloh_lingerie/",
  },
  // Lojas ainda não abertas: links ficam ocultos até existirem.
  marketplaces: {
    shopee: null as string | null,
    mercadoLivre: null as string | null,
  },
  email: null as string | null, // [CONFIRMAR]
  pendingConfirmation: [
    "Razão social, CNPJ/MEI e endereço",
    "E-mail de contato",
    "Prazos de troca e devolução, frete e formas de pagamento",
    "Links das lojas Shopee e Mercado Livre",
  ],
} as const;

export const navigation = [
  { href: "/", label: "Início" },
  { href: "/lingerie/", label: "Lingerie" },
  { href: "/home/", label: "Home" },
  { href: "/sobre/", label: "Sobre" },
  { href: "/contato/", label: "Contato" },
] as const;

export const legalNavigation = [
  { href: "/politica-de-privacidade/", label: "Política de privacidade" },
  { href: "/trocas-e-devolucoes/", label: "Trocas e devoluções" },
  { href: "/termos-de-uso/", label: "Termos de uso" },
] as const;

export const staticPages = ["/", "/lingerie/", "/home/", "/sobre/", "/contato/"] as const;

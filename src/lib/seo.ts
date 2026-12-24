import type { Metadata } from "next";
import { site } from "@/data/site";
import { lineInfo, productPath, type Product } from "@/data/catalog";

export function absoluteUrl(path: string): string {
  const base = `${site.url}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export const defaultOgImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: "IZZALOH — Lingerie e 3D" };

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", locale: site.locale, siteName: site.name, images: [defaultOgImage] },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/brand/logo-quadrado.png"),
    sameAs: [site.instagram.url],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      telephone: `+${site.whatsappNumber}`,
      availableLanguage: "Portuguese",
    },
  };
}

export function websiteJsonLd() {
  return { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: absoluteUrl("/") };
}

/** Product só recebe `offers` quando o preço estiver confirmado. */
export function productJsonLd(product: Product) {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.code,
    description: product.description,
    brand: { "@type": "Brand", name: lineInfo[product.line].name },
    url: absoluteUrl(productPath(product)),
  };
  if (product.images.length) data.image = product.images.map((image) => absoluteUrl(image.src));
  if (product.material) data.material = product.material;
  if (product.colors.length) data.color = product.colors.join(", ");
  if (product.price !== null) {
    data.offers = {
      "@type": "Offer",
      price: product.price.toFixed(2),
      priceCurrency: "BRL",
      availability: product.status === "disponivel" ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      url: absoluteUrl(productPath(product)),
    };
  }
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** Texto no lugar do preço: produto só com anúncio ativo aponta para a loja, onde o preço é mantido. */
export function priceLabel(product: Product): string {
  const { shopee, mercadoLivre } = product.marketplaces;
  if (product.price !== null || (!shopee && !mercadoLivre)) return formatPrice(product.price);
  if (shopee && mercadoLivre) return "À venda na Shopee e no Mercado Livre";
  return shopee ? "À venda na Shopee" : "À venda no Mercado Livre";
}

export function formatPrice(price: number | null): string {
  if (price === null) return "Preço sob consulta";
  return price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

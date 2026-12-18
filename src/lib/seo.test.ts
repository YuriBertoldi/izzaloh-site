import { describe, expect, it } from "vitest";
import { formatPrice, productJsonLd } from "@/lib/seo";
import { products, type Product } from "@/data/catalog";
import sitemap from "@/app/sitemap";

describe("dados estruturados de produto", () => {
  it("não publica oferta quando o preço não está confirmado", () => {
    const product = products.find((item) => item.price === null)!;
    expect(productJsonLd(product)).not.toHaveProperty("offers");
  });

  it("publica oferta em reais quando há preço", () => {
    const product: Product = { ...products[0], price: 39.9, status: "disponivel" };
    expect(productJsonLd(product).offers).toMatchObject({ price: "39.90", priceCurrency: "BRL", availability: "https://schema.org/InStock" });
  });
});

describe("formatPrice", () => {
  it("mostra 'sob consulta' sem preço e moeda brasileira com preço", () => {
    expect(formatPrice(null)).toBe("Preço sob consulta");
    expect(formatPrice(39.9).replace(/\s/g, " ")).toBe("R$ 39,90");
  });
});

describe("sitemap", () => {
  it("inclui todas as páginas de produto", () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const product of products) expect(urls.some((url) => url.endsWith(`/produtos/${product.slug}/`))).toBe(true);
  });
});

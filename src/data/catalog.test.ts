import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import path from "node:path";
import { categories, products, relatedProducts } from "@/data/catalog";

describe("catálogo", () => {
  it("usa códigos internos únicos no padrão da linha (LING-### / 3D-###)", () => {
    const codes = products.map((product) => product.code);
    expect(new Set(codes).size).toBe(codes.length);
    for (const product of products) {
      const prefix = product.line === "lingerie" ? "LING" : "3D";
      expect(product.code).toMatch(new RegExp(`^${prefix}-\\d{3}$`));
    }
  });

  it("tem slugs únicos e seguros para URL", () => {
    const slugs = products.map((product) => product.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("liga cada produto a uma categoria da mesma linha", () => {
    for (const product of products) {
      const category = categories.find((item) => item.slug === product.category);
      expect(category, product.code).toBeDefined();
      expect(category?.line).toBe(product.line);
    }
  });

  it("só marca como disponível o produto com foto e com preço ou anúncio ativo", () => {
    for (const product of products.filter((item) => item.status === "disponivel")) {
      expect(product.price ?? product.marketplaces.shopee ?? product.marketplaces.mercadoLivre, product.code).not.toBeNull();
      expect(product.images.length, product.code).toBeGreaterThan(0);
    }
  });

  it("tem foto com texto alternativo e arquivo existente em todo produto", () => {
    for (const product of products) {
      expect(product.images.length, product.code).toBeGreaterThan(0);
      for (const image of product.images) {
        expect(image.alt.length, image.src).toBeGreaterThan(0);
        expect(existsSync(path.join(process.cwd(), "public", image.src)), image.src).toBe(true);
      }
    }
  });

  it("sugere peças da mesma linha sem misturar infantil e adulto", () => {
    for (const product of products) {
      for (const item of relatedProducts(product)) {
        expect(item.code).not.toBe(product.code);
        expect(item.line).toBe(product.line);
        expect(item.category === "infantil", `${product.code} → ${item.code}`).toBe(product.category === "infantil");
      }
    }
  });

  it("registra a origem de toda informação de produto", () => {
    for (const product of products) expect(product.source.trim().length, product.code).toBeGreaterThan(0);
  });
});

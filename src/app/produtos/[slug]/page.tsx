import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { findCategory, lineInfo, productPath, products, findProduct } from "@/data/catalog";
import { ProductVisual } from "@/components/product-visual";
import { ProductCard } from "@/components/product-card";
import { BuyOptions } from "@/components/buy-options";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, Container } from "@/components/ui";
import { breadcrumbJsonLd, defaultOgImage, formatPrice, productJsonLd } from "@/lib/seo";
import { asset } from "@/lib/asset";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/produtos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) return {};
  const title = `${product.name} | ${lineInfo[product.line].name}`;
  return {
    title: { absolute: title },
    description: `${product.description} Código ${product.code}.`,
    alternates: { canonical: productPath(product) },
    openGraph: {
      title,
      description: product.summary,
      url: productPath(product),
      type: "website",
      images: product.images.length ? [{ url: product.images[0].src, width: 1200, height: 1200, alt: product.images[0].alt }] : [defaultOgImage],
    },
  };
}

const statusLabel = {
  "sob-consulta": "Disponibilidade sob consulta",
  disponivel: "Disponível",
  "em-breve": "Em breve",
} as const;

export default async function ProductPage({ params }: PageProps<"/produtos/[slug]">) {
  const { slug } = await params;
  const product = findProduct(slug);
  if (!product) notFound();

  const line = lineInfo[product.line];
  const category = findCategory(product.category);
  const crumbs = [
    { name: "Início", path: "/" },
    { name: product.line === "lingerie" ? "Lingerie" : "Home", path: line.path },
    { name: product.name, path: productPath(product) },
  ];
  const related = products.filter((item) => item.line === product.line && item.code !== product.code).slice(0, 3);

  const specs: [string, string][] = [
    ["Código", product.code],
    ["Linha", line.name],
    ...(category ? [["Categoria", category.name] as [string, string]] : []),
    ["Material", product.material ?? "A confirmar"],
    ["Cores", product.colors.length ? product.colors.join(", ") : "A confirmar"],
    ["Tamanhos", product.sizes.length ? product.sizes.join(", ") : "Consulte pelo WhatsApp"],
    ...(product.line === "home" ? [["Dimensões", product.dimensions ?? "A confirmar"] as [string, string]] : []),
  ];

  return (
    <>
      <JsonLd data={[productJsonLd(product), breadcrumbJsonLd(crumbs)]} />
      <Container className="py-8 md:py-12">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-3xl border border-line">
              <ProductVisual product={product} priority />
            </div>
            {product.images.length > 1 && (
              <ul className="grid grid-cols-4 gap-3" aria-label="Mais fotos">
                {product.images.slice(1).map((image) => (
                  <li key={image.src} className="overflow-hidden rounded-xl border border-line">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={asset(image.src)} alt={image.alt} loading="lazy" className="aspect-square w-full object-cover" />
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <p className="eyebrow">{line.name}</p>
            <h1 className="mt-3 text-4xl md:text-5xl">{product.name}</h1>
            <p className="mt-4 font-label text-xl font-medium">{formatPrice(product.price)}</p>
            <p className="mt-1 text-sm text-stone">{statusLabel[product.status]}</p>
            <p className="mt-6 text-lg leading-relaxed text-stone">{product.description}</p>

            {product.features.length > 0 && (
              <ul className="mt-6 space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <Check className="size-4 text-rose-deep" aria-hidden="true" /> {feature}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8">
              <BuyOptions product={product} />
            </div>

            <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
              {specs.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[120px_1fr] gap-4 py-3">
                  <dt className="font-label tracking-wide text-stone uppercase">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Container>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="bg-linen py-16">
          <Container>
            <h2 id="relacionados" className="text-4xl">
              Você também pode gostar
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.code} product={item} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

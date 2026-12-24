/* eslint-disable @next/next/no-img-element */
import { categoriesByLine, lineInfo, productsByLine } from "@/data/catalog";
import { WhatsAppIcon } from "@/components/icons";
import { ProductCard } from "@/components/product-card";
import { InstagramCta } from "@/components/instagram-cta";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, ButtonLink, Container } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export const metadata = pageMetadata({
  title: "IZZALOH LINGERIE: calcinhas, tops e pijamas",
  description:
    "Lingerie de algodão IZZALOH: calcinhas lisas e com renda, calçolas, tops, conjuntos, pijamas e linha infantil. Consulte tamanhos e preços pelo WhatsApp.",
  path: "/lingerie/",
});

export default function LingeriePage() {
  const categories = categoriesByLine("lingerie");
  const products = productsByLine("lingerie");
  const crumbs = [
    { name: "Início", path: "/" },
    { name: "Lingerie", path: "/lingerie/" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="bg-brand-gradient-deep text-paper">
        <Container className="grid items-center gap-8 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
          <div>
            <div className="[&_*]:!text-paper">
              <Breadcrumbs items={crumbs} />
            </div>
            <h1 className="mt-6 text-5xl md:text-6xl">{lineInfo.lingerie.name}</h1>
            <p className="mt-4 max-w-lg text-lg text-paper">
              Calcinhas, tops, conjuntos e pijamas com foco em conforto, com muito algodão e detalhes em renda. Consulte tamanhos, cores e preços pelo
              WhatsApp.
            </p>
            <ButtonLink href={whatsappUrl("Olá! Quero saber mais sobre a linha IZZALOH LINGERIE.")} variant="light" external className="mt-8">
              <WhatsAppIcon className="size-5" aria-hidden="true" /> Atendimento no WhatsApp
            </ButtonLink>
          </div>
          <img src={asset("/brand/izzaloh-lingerie-branco.svg")} alt="" className="mx-auto hidden w-72 md:block" width={300} height={240} />
        </Container>
      </section>

      <Container className="py-14">
        <nav aria-label="Categorias">
          <ul className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <li key={category.slug}>
                <a
                  href={`#${category.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line px-5 font-label text-sm tracking-wide hover:border-ink"
                >
                  {category.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {categories.map((category) => {
          const items = products.filter((product) => product.category === category.slug);
          return (
            <section key={category.slug} id={category.slug} aria-labelledby={`${category.slug}-titulo`} className="scroll-mt-28 pt-16">
              <div className="flex flex-col gap-1 border-b border-line pb-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <h2 id={`${category.slug}-titulo`} className="text-4xl">
                  {category.name}
                </h2>
                <p className="text-sm text-stone">{category.description}</p>
              </div>
              {items.length ? (
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((product) => (
                    <ProductCard key={product.code} product={product} />
                  ))}
                </div>
              ) : (
                <p className="mt-8 text-stone">Consulte pelo WhatsApp as peças desta categoria.</p>
              )}
            </section>
          );
        })}
      </Container>

      <InstagramCta />
    </>
  );
}

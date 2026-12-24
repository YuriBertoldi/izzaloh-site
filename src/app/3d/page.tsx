/* eslint-disable @next/next/no-img-element */
import { Flame, Layers, MessageCircle, Palette, Ruler, Sparkles, Store } from "lucide-react";
import { categoriesByLine, lineInfo, productsByLine } from "@/data/catalog";
import { site } from "@/data/site";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, ButtonLink, Container, SectionHeading } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export const metadata = pageMetadata({
  title: "IZZALOH 3D: organizadores, utilidades e acessórios em impressão 3D",
  description: "Organizador de bancada, descanso de colher, alça para sacolas e outras utilidades impressas em 3D em PLA, nas cores preto e branco.",
  path: "/3d/",
});

export default function Line3dPage() {
  const categories = categoriesByLine("3d");
  const products = productsByLine("3d");
  const crumbs = [
    { name: "Início", path: "/" },
    { name: "3D", path: "/3d/" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="bg-ink text-paper" style={{ backgroundImage: `url(${asset("/brand/padrao-grade-3d.svg")})`, backgroundSize: "80px" }}>
        <Container className="grid items-center gap-8 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
          <div>
            <div className="[&_*]:!text-paper/80">
              <Breadcrumbs items={crumbs} />
            </div>
            <p className="mt-6 font-label text-xs tracking-[0.3em] text-sand uppercase">À venda na Shopee e no Mercado Livre</p>
            <h1 className="mt-2 text-5xl md:text-6xl">{lineInfo["3d"].name}</h1>
            <p className="mt-4 max-w-lg text-lg text-paper/85">
              Organizadores e utilidades impressos em 3D em preto ou branco. Peças compactas, com medidas claras e acabamento cuidadoso.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {site.marketplaces.shopee && (
                <ButtonLink href={site.marketplaces.shopee} variant="light" external>
                  <Store className="size-5" aria-hidden="true" /> Shopee
                </ButtonLink>
              )}
              {site.marketplaces.mercadoLivre && (
                <ButtonLink href={site.marketplaces.mercadoLivre} variant="light" external>
                  <Store className="size-5" aria-hidden="true" /> Mercado Livre
                </ButtonLink>
              )}
            </div>
          </div>
          <img src={asset("/brand/izzaloh-3d-branco.svg")} alt="" className="mx-auto hidden w-64 md:block" width={280} height={240} />
        </Container>
      </section>

      {products.length > 0 && (
        <section className="pt-20">
          <Container>
            <SectionHeading eyebrow="Produtos" title="Já à venda" />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.code} product={product} />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Categorias" title="O que fazemos em 3D" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.slug} id={category.slug} className="rounded-2xl border border-line bg-paper p-6">
                <h2 className="text-2xl">{category.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">{category.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="impressao-3d" className="bg-sand/50 py-20">
        <Container>
          <SectionHeading eyebrow="Como é feito" title="Impressão 3D, camada por camada">
            <span id="impressao-3d" className="sr-only">
              Sobre a impressão 3D
            </span>
            Cada peça é produzida por nós em uma impressora 3D, a partir de filamento plástico derretido e depositado em camadas finas. Isso permite
            produzir sob demanda, sem estoque parado, e ajustar cores e tamanhos.
          </SectionHeading>
          <div className="mt-10 rounded-2xl bg-paper p-6">
            <Sparkles className="size-6" aria-hidden="true" />
            <h3 className="mt-3 text-3xl">PLA</h3>
            <p className="mt-2 leading-relaxed text-stone">
              Todas as peças são feitas em PLA, um plástico de origem vegetal com acabamento bonito e cores firmes. Ele deforma com calor: mantenha
              longe do fogo, do sol forte e do carro quente.
            </p>
          </div>
          <ul className="mt-10 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex gap-3">
              <Layers className="size-5 shrink-0" aria-hidden="true" /> As linhas finas na superfície são marca do processo, não defeito.
            </li>
            <li className="flex gap-3">
              <Ruler className="size-5 shrink-0" aria-hidden="true" /> Peças de até 18 × 18 × 18 cm por impressão.
            </li>
            <li className="flex gap-3">
              <Palette className="size-5 shrink-0" aria-hidden="true" /> Cores: preto e branco.
            </li>
            <li className="flex gap-3">
              <Flame className="size-5 shrink-0" aria-hidden="true" /> Não use em lava-louças, micro-ondas ou perto do fogo.
            </li>
          </ul>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-8 rounded-3xl border border-line p-8 md:grid-cols-[1.5fr_1fr] md:items-center md:p-12">
          <SectionHeading eyebrow="Personalizados" title="Precisa de uma peça na medida?">
            Conte o que você imagina: um organizador na medida do espaço, um chaveiro com nome ou outra peça, e a cor. Avaliamos se é possível
            produzir e passamos o orçamento pelo WhatsApp.
          </SectionHeading>
          <ButtonLink href={whatsappUrl("Olá! Gostaria de um orçamento de peça personalizada IZZALOH 3D.")} variant="whatsapp" external>
            <MessageCircle className="size-5" aria-hidden="true" /> Pedir orçamento
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}

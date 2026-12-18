/* eslint-disable @next/next/no-img-element */
import { Droplets, Flame, Layers, MessageCircle, Palette, Ruler, Sparkles } from "lucide-react";
import { categoriesByLine, lineInfo, productsByLine } from "@/data/catalog";
import { ProductCard } from "@/components/product-card";
import { JsonLd } from "@/components/json-ld";
import { Breadcrumbs, ButtonLink, Container, SectionHeading } from "@/components/ui";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export const metadata = pageMetadata({
  title: "IZZALOH HOME: organizadores e utilidades em impressão 3D",
  description:
    "Organizadores de maquiagem, porta-joias, suportes para cozinha e utilidades domésticas impressos em 3D em PLA e PETG, nas cores preto, branco e bege.",
  path: "/home/",
});

const materials = [
  {
    name: "PLA",
    icon: Sparkles,
    text: "Acabamento bonito e cores firmes. Ideal para organizadores de penteadeira, porta-joias e peças que ficam longe de calor.",
  },
  {
    name: "PETG",
    icon: Droplets,
    text: "Mais resistente à umidade e a variações de temperatura. Indicado para cozinha, banheiro e peças de uso intenso.",
  },
];

export default function HomeLinePage() {
  const categories = categoriesByLine("home");
  const products = productsByLine("home");
  const crumbs = [
    { name: "Início", path: "/" },
    { name: "Home", path: "/home/" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <section className="bg-ink text-paper" style={{ backgroundImage: `url(${asset("/brand/padrao-grade-home.svg")})`, backgroundSize: "80px" }}>
        <Container className="grid items-center gap-8 py-14 md:grid-cols-[1.3fr_1fr] md:py-20">
          <div>
            <div className="[&_*]:!text-paper/80">
              <Breadcrumbs items={crumbs} />
            </div>
            <p className="mt-6 font-label text-xs tracking-[0.3em] text-sand uppercase">Em breve</p>
            <h1 className="mt-2 text-5xl md:text-6xl">{lineInfo.home.name}</h1>
            <p className="mt-4 max-w-lg text-lg text-paper/85">
              Organizadores e utilidades para a casa, impressos em 3D em preto, branco e bege. Peças compactas, com medidas claras e acabamento
              cuidadoso.
            </p>
            <ButtonLink
              href={whatsappUrl("Olá! Quero ser avisada quando a linha IZZALOH HOME for lançada.")}
              variant="light"
              external
              className="mt-8"
            >
              <MessageCircle className="size-5" aria-hidden="true" /> Quero ser avisada
            </ButtonLink>
          </div>
          <img src={asset("/brand/izzaloh-home-branco.svg")} alt="" className="mx-auto hidden w-64 md:block" width={280} height={240} />
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Categorias" title="O que vem por aí" />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <li key={category.slug} id={category.slug} className="rounded-2xl border border-line bg-paper p-6">
                <h2 className="text-2xl">{category.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">{category.description}</p>
              </li>
            ))}
          </ul>
          {products.length > 0 && (
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.code} product={product} />
              ))}
            </div>
          )}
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
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {materials.map(({ name, icon: Icon, text }) => (
              <div key={name} className="rounded-2xl bg-paper p-6">
                <Icon className="size-6" aria-hidden="true" />
                <h3 className="mt-3 text-3xl">{name}</h3>
                <p className="mt-2 leading-relaxed text-stone">{text}</p>
              </div>
            ))}
          </div>
          <ul className="mt-10 grid gap-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
            <li className="flex gap-3">
              <Layers className="size-5 shrink-0" aria-hidden="true" /> As linhas finas na superfície são marca do processo, não defeito.
            </li>
            <li className="flex gap-3">
              <Ruler className="size-5 shrink-0" aria-hidden="true" /> Peças de até 18 × 18 × 18 cm por impressão.
            </li>
            <li className="flex gap-3">
              <Palette className="size-5 shrink-0" aria-hidden="true" /> Cores principais: preto, branco e bege.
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
            Conte o que você quer organizar, as medidas do espaço e a cor. Avaliamos se é possível produzir e passamos o orçamento pelo WhatsApp.
          </SectionHeading>
          <ButtonLink href={whatsappUrl("Olá! Gostaria de um orçamento de peça personalizada IZZALOH HOME.")} variant="whatsapp" external>
            <MessageCircle className="size-5" aria-hidden="true" /> Pedir orçamento
          </ButtonLink>
        </Container>
      </section>
    </>
  );
}

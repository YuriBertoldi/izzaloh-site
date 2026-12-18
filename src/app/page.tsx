/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Heart, Layers, MessageCircle, Ruler, Store } from "lucide-react";
import { categoriesByLine, lineInfo, productsByLine } from "@/data/catalog";
import { ProductCard } from "@/components/product-card";
import { InstagramCta } from "@/components/instagram-cta";
import { ButtonLink, Container, SectionHeading } from "@/components/ui";
import { whatsappUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export const metadata: Metadata = {
  title: { absolute: "IZZALOH | Lingerie de algodão e peças em impressão 3D" },
  description:
    "Lingerie de algodão confortável e, em breve, organizadores, utilidades e acessórios feitos em impressão 3D. Atendimento pelo WhatsApp.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featured = productsByLine("lingerie").slice(0, 4);
  const categories3d = categoriesByLine("3d");

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-linen">
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: `url(${asset("/brand/padrao-coracoes.svg")})`, backgroundSize: "160px" }}
          aria-hidden="true"
        />
        <Container className="relative grid items-center gap-10 py-16 md:grid-cols-2 md:py-28">
          <div>
            <p className="eyebrow">Marca de família · desde o Instagram</p>
            <h1 className="mt-4 text-5xl leading-[1.05] md:text-7xl">
              Cuidado com o que é <span className="text-brand-gradient">seu</span>, todos os dias.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-stone">
              Lingerie de algodão confortável e, em breve, peças em impressão 3D que facilitam o dia a dia. Feito com capricho, atendido de perto.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/lingerie/">Ver Lingerie</ButtonLink>
              <ButtonLink href="/3d/" variant="outline">
                Conhecer a linha 3D
              </ButtonLink>
            </div>
          </div>
          <div className="flex justify-center">
            <img
              src={asset("/brand/izzaloh-principal-gradiente.svg")}
              alt="Logotipo IZZALOH: monograma IL com coração"
              className="w-64 md:w-96"
              width={400}
              height={300}
              fetchPriority="high"
            />
          </div>
        </Container>
      </section>

      {/* Apresentação */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
          <SectionHeading eyebrow="Sobre a marca" title="Do Instagram para o seu dia a dia" />
          <p className="text-lg leading-relaxed text-stone">
            A IZZALOH começou vendendo lingerie de algodão pelo Instagram e pelo WhatsApp, com atendimento próximo. Agora a marca cresce em duas
            linhas: <strong className="text-ink">LINGERIE</strong>, para vestir com conforto, e <strong className="text-ink">3D</strong>, para o dia a
            dia: organizadores, utilidades e acessórios bonitos e funcionais, feitos em impressão 3D.
          </p>
        </Container>
      </section>

      {/* As duas linhas */}
      <section aria-label="Linhas IZZALOH" className="pb-20">
        <Container className="grid gap-6 md:grid-cols-2">
          <Link
            href="/lingerie/"
            className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-brand-gradient p-8 text-paper"
          >
            <img
              src={asset("/brand/izzaloh-lingerie-branco.svg")}
              alt=""
              className="absolute top-10 left-1/2 w-56 -translate-x-1/2 opacity-95"
              width={240}
              height={200}
            />
            <h2 className="text-4xl">{lineInfo.lingerie.name}</h2>
            <p className="mt-2 max-w-sm text-paper/90">{lineInfo.lingerie.tagline}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-label text-sm tracking-[0.2em] uppercase">
              Ver coleção <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
          <Link
            href="/3d/"
            className="group relative flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-8 text-paper"
            style={{ backgroundImage: `url(${asset("/brand/padrao-grade-3d.svg")})`, backgroundSize: "80px" }}
          >
            <img
              src={asset("/brand/izzaloh-3d-branco.svg")}
              alt=""
              className="absolute top-10 left-1/2 w-56 -translate-x-1/2"
              width={240}
              height={200}
            />
            <h2 className="text-4xl">{lineInfo["3d"].name}</h2>
            <p className="mt-2 max-w-sm text-paper/85">{lineInfo["3d"].tagline}</p>
            <span className="mt-6 inline-flex items-center gap-2 font-label text-sm tracking-[0.2em] text-sand uppercase">
              Em breve · conheça <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Container>
      </section>

      {/* Produtos em evidência */}
      <section className="bg-linen py-20 md:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="IZZALOH LINGERIE" title="Peças em destaque">
              Preço e tamanhos sob consulta. Fale com a gente no WhatsApp.
            </SectionHeading>
            <ButtonLink href="/lingerie/" variant="outline">
              Ver todas
            </ButtonLink>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
              <ProductCard key={product.code} product={product} />
            ))}
          </div>
        </Container>
      </section>

      {/* Prévia da linha 3D */}
      <section className="py-20 md:py-28">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading eyebrow="IZZALOH 3D · em breve" title="Peças funcionais, feitas sob medida para o dia a dia">
              Peças funcionais impressas em 3D, em PLA e PETG, nas cores preto, branco e bege. De organizadores a chaveiros, compactas e pensadas para
              o uso real.
            </SectionHeading>
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              <li className="flex flex-col gap-2 rounded-2xl border border-line p-4">
                <Ruler className="size-5" aria-hidden="true" />
                <span className="text-sm">Medidas sempre informadas</span>
              </li>
              <li className="flex flex-col gap-2 rounded-2xl border border-line p-4">
                <Layers className="size-5" aria-hidden="true" />
                <span className="text-sm">Produzido por nós, sob demanda</span>
              </li>
              <li className="flex flex-col gap-2 rounded-2xl border border-line p-4">
                <Heart className="size-5" aria-hidden="true" />
                <span className="text-sm">Cores neutras que combinam com tudo</span>
              </li>
            </ul>
          </div>
          <ul className="grid grid-cols-2 gap-4">
            {categories3d.map((category) => (
              <li key={category.slug} className="rounded-2xl bg-sand/60 p-5">
                <h3 className="text-2xl">{category.name}</h3>
                <p className="mt-2 text-sm text-stone">{category.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Como comprar */}
      <section aria-labelledby="como-comprar" className="border-y border-line py-20">
        <Container>
          <SectionHeading eyebrow="Como comprar" title="Escolha o canal que preferir" align="center" />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-line p-6 text-center">
              <MessageCircle className="mx-auto size-8 text-whatsapp" aria-hidden="true" />
              <h3 id="como-comprar" className="mt-4 text-2xl">
                WhatsApp
              </h3>
              <p className="mt-2 text-sm text-stone">Atendimento direto, tira-dúvidas sobre tamanho e disponibilidade.</p>
              <ButtonLink href={whatsappUrl("Olá! Vim pelo site da IZZALOH e quero fazer um pedido.")} variant="whatsapp" external className="mt-6">
                Chamar agora
              </ButtonLink>
            </div>
            <div className="rounded-2xl border border-dashed border-line p-6 text-center">
              <Store className="mx-auto size-8 text-stone" aria-hidden="true" />
              <h3 className="mt-4 text-2xl">Shopee</h3>
              <p className="mt-2 text-sm text-stone">Loja oficial em preparação.</p>
              <p className="mt-6 font-label text-xs tracking-[0.2em] text-stone uppercase">Em breve</p>
            </div>
            <div className="rounded-2xl border border-dashed border-line p-6 text-center">
              <Store className="mx-auto size-8 text-stone" aria-hidden="true" />
              <h3 className="mt-4 text-2xl">Mercado Livre</h3>
              <p className="mt-2 text-sm text-stone">Loja oficial em preparação.</p>
              <p className="mt-6 font-label text-xs tracking-[0.2em] text-stone uppercase">Em breve</p>
            </div>
          </div>
        </Container>
      </section>

      <InstagramCta />
    </>
  );
}

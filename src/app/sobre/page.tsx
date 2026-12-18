/* eslint-disable @next/next/no-img-element */
import { Breadcrumbs, ButtonLink, Container, DraftNotice } from "@/components/ui";
import { InstagramCta } from "@/components/instagram-cta";
import { pageMetadata } from "@/lib/seo";
import { asset } from "@/lib/asset";

export const metadata = pageMetadata({
  title: "Sobre a IZZALOH",
  description: "Conheça a IZZALOH, uma marca de família de lingerie de algodão que agora também cria peças de organização para a casa.",
  path: "/sobre/",
});

const values = [
  { title: "Conforto", text: "Algodão no corpo da peça e acabamentos que não incomodam." },
  { title: "Proximidade", text: "Atendimento direto, por quem conhece cada produto." },
  { title: "Capricho", text: "Do tecido à embalagem, cada detalhe importa." },
  { title: "Organização", text: "Objetos simples que facilitam a rotina da casa." },
];

export default function AboutPage() {
  return (
    <>
      <Container className="py-10 md:py-16">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Sobre", path: "/sobre/" },
          ]}
        />
        <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.3fr] md:items-center">
          <img
            src={asset("/brand/izzaloh-principal-gradiente.svg")}
            alt="Logotipo IZZALOH"
            className="mx-auto w-64 md:w-80"
            width={320}
            height={240}
          />
          <div>
            <p className="eyebrow">Nossa história</p>
            <h1 className="mt-3 text-5xl md:text-6xl">Uma marca de família</h1>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone">
              <p>
                A IZZALOH nasceu como loja on-line de lingerie, vendendo pelo Instagram e pelo WhatsApp. O foco sempre foi o mesmo: peças de algodão,
                confortáveis, e atendimento próximo.
              </p>
              <p>
                Agora a marca cresce com a <strong className="text-ink">IZZALOH HOME</strong>, uma linha de organizadores e utilidades para a casa,
                produzidos em impressão 3D. São dois universos com o mesmo cuidado com o que é pessoal e cotidiano.
              </p>
            </div>
            <div className="mt-6">
              <DraftNotice>
                <strong>Texto provisório:</strong> a história da fundação (quem criou, quando, de onde vem o nome) será completada com a proprietária.
              </DraftNotice>
            </div>
          </div>
        </div>
      </Container>

      <section className="bg-linen py-20">
        <Container>
          <h2 className="text-4xl md:text-5xl">O que nos guia</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <li key={value.title} className="rounded-2xl bg-paper p-6">
                <h3 className="text-2xl">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">{value.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/lingerie/">Ver Lingerie</ButtonLink>
            <ButtonLink href="/home/" variant="outline">
              Conhecer a linha Home
            </ButtonLink>
          </div>
        </Container>
      </section>
      <InstagramCta />
    </>
  );
}

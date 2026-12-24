import { site } from "@/data/site";
import { InstagramIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";

export function InstagramCta() {
  return (
    <section aria-labelledby="instagram-titulo" className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-gradient-deep px-6 py-14 text-center text-paper md:px-16">
          <InstagramIcon className="mx-auto size-10" aria-hidden="true" />
          <h2 id="instagram-titulo" className="mt-4 text-4xl md:text-5xl">
            Acompanhe a IZZALOH no Instagram
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-paper">Peças novas e novidades da marca. Você também pode pedir pelo direct.</p>
          <ButtonLink href={site.instagram.url} variant="light" external className="mt-8">
            Seguir {site.instagram.handle}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

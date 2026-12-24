import type { ReactNode } from "react";
import { Breadcrumbs, Container } from "@/components/ui";

/** Página de texto (políticas, termos). Atualize `lastUpdate` sempre que o texto mudar. */
export function LegalPage({ title, path, lastUpdate, children }: { title: string; path: string; lastUpdate: string; children: ReactNode }) {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: title, path },
        ]}
      />
      <article className="mt-8 max-w-3xl">
        <h1 className="text-5xl">{title}</h1>
        <p className="mt-3 text-sm text-stone">Última atualização: {lastUpdate}</p>
        <div className="mt-10 space-y-6 leading-relaxed text-ink/90 [&_h2]:mt-10 [&_h2]:text-3xl [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
          {children}
        </div>
      </article>
    </Container>
  );
}

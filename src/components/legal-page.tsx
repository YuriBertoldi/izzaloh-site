import type { ReactNode } from "react";
import { Breadcrumbs, Container, DraftNotice } from "@/components/ui";

/** Página de texto (políticas, termos). `lastUpdate` só quando o texto for aprovado. */
export function LegalPage({ title, path, lastUpdate, children }: { title: string; path: string; lastUpdate: string | null; children: ReactNode }) {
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
        {lastUpdate ? (
          <p className="mt-3 text-sm text-stone">Última atualização: {lastUpdate}</p>
        ) : (
          <div className="mt-6">
            <DraftNotice>
              <strong>Texto provisório.</strong> Esta página ainda está sendo revisada pela IZZALOH. Os trechos marcados como{" "}
              <mark className="bg-[#FCE7B2] px-1">[a confirmar]</mark> dependem de definição e não devem ser considerados finais.
            </DraftNotice>
          </div>
        )}
        <div className="mt-10 space-y-6 leading-relaxed text-ink/90 [&_h2]:mt-10 [&_h2]:text-3xl [&_li]:ml-5 [&_li]:list-disc [&_mark]:bg-[#FCE7B2] [&_mark]:px-1 [&_ul]:space-y-2">
          {children}
        </div>
      </article>
    </Container>
  );
}

export function ToConfirm({ children }: { children: ReactNode }) {
  return <mark>[a confirmar: {children}]</mark>;
}

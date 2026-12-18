import { MessageCircle } from "lucide-react";
import { Breadcrumbs, Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { InstagramIcon } from "@/components/icons";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contato",
  description: "Fale com a IZZALOH pelo WhatsApp ou pelo Instagram: dúvidas, pedidos, trocas e peças personalizadas.",
  path: "/contato/",
});

export default function ContactPage() {
  return (
    <Container className="py-10 md:py-16">
      <Breadcrumbs
        items={[
          { name: "Início", path: "/" },
          { name: "Contato", path: "/contato/" },
        ]}
      />
      <div className="mt-8 grid gap-12 md:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">Atendimento</p>
          <h1 className="mt-3 text-5xl md:text-6xl">Fale com a gente</h1>
          <p className="mt-4 text-lg leading-relaxed text-stone">
            Dúvidas sobre tamanho, disponibilidade, pedidos ou peças personalizadas: respondemos pelo WhatsApp e pelo Instagram.
          </p>
          <ul className="mt-8 space-y-4">
            <li>
              <a
                href={whatsappUrl("Olá! Vim pelo site da IZZALOH.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-line p-5 hover:border-ink"
              >
                <MessageCircle className="size-6 text-whatsapp" aria-hidden="true" />
                <span>
                  <span className="block font-label text-xs tracking-[0.2em] text-stone uppercase">WhatsApp</span>
                  <span className="text-lg">{site.whatsappDisplay}</span>
                </span>
              </a>
            </li>
            <li>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 rounded-2xl border border-line p-5 hover:border-ink"
              >
                <InstagramIcon className="size-6 text-rose-deep" aria-hidden="true" />
                <span>
                  <span className="block font-label text-xs tracking-[0.2em] text-stone uppercase">Instagram</span>
                  <span className="text-lg">{site.instagram.handle}</span>
                </span>
              </a>
            </li>
          </ul>
        </div>
        <div className="rounded-3xl bg-linen p-6 md:p-10">
          <h2 className="text-3xl">Envie uma mensagem</h2>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>
      </div>
    </Container>
  );
}

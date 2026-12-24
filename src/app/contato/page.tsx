import { Breadcrumbs, Container } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";
import { InstagramIcon, MercadoLivreIcon, ShopeeIcon, WhatsAppIcon } from "@/components/icons";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata = pageMetadata({
  title: "Contato",
  description: "Fale com a IZZALOH pelo WhatsApp ou pelo Instagram: dúvidas, pedidos, trocas e peças personalizadas.",
  path: "/contato/",
});

const { shopee, mercadoLivre } = site.marketplaces;
const channels = [
  { label: "WhatsApp", text: site.whatsappDisplay, href: whatsappUrl("Olá! Vim pelo site da IZZALOH."), Icon: WhatsAppIcon, color: "text-whatsapp" },
  { label: "Instagram", text: site.instagram.handle, href: site.instagram.url, Icon: InstagramIcon, color: "text-rose-deep" },
  ...(shopee ? [{ label: "Shopee", text: "Loja da linha 3D", href: shopee, Icon: ShopeeIcon, color: "" }] : []),
  ...(mercadoLivre ? [{ label: "Mercado Livre", text: "Anúncios da linha 3D", href: mercadoLivre, Icon: MercadoLivreIcon, color: "" }] : []),
];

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
            {channels.map(({ label, text, href, Icon, color }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-line p-5 hover:border-ink"
                >
                  <Icon className={`size-6 shrink-0 ${color}`} aria-hidden="true" />
                  <span>
                    <span className="block font-label text-xs tracking-[0.2em] text-stone uppercase">{label}</span>
                    <span className="text-lg">{text}</span>
                  </span>
                </a>
              </li>
            ))}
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

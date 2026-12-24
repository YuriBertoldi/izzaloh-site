import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { legalNavigation, navigation, site } from "@/data/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { asset } from "@/lib/asset";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-12 bg-ink text-paper">
      <div className="h-1 bg-brand-gradient" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset("/brand/izzaloh-horizontal-branco.svg")} alt="IZZALOH" className="h-12 w-auto" width={260} height={60} />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/75">{site.description}</p>
          <div className="mt-6 flex gap-3">
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink"
              aria-label={`Instagram ${site.instagram.handle} (abre em nova aba)`}
            >
              <InstagramIcon className="size-5" aria-hidden="true" />
            </a>
            <a
              href={whatsappUrl("Olá! Vim pelo site da IZZALOH.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-ink"
              aria-label="WhatsApp (abre em nova aba)"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-label text-xs font-medium tracking-[0.3em] text-paper/60 uppercase">Navegue</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/85 hover:text-paper hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-label text-xs font-medium tracking-[0.3em] text-paper/60 uppercase">Atendimento</h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={whatsappUrl("Olá! Vim pelo site da IZZALOH.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-paper/85 hover:text-paper hover:underline"
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="text-paper/85 hover:text-paper hover:underline">
                {site.instagram.handle}
              </a>
            </li>
            {site.marketplaces.shopee && (
              <li>
                <a
                  href={site.marketplaces.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/85 hover:text-paper hover:underline"
                >
                  Loja na Shopee
                </a>
              </li>
            )}
            {site.marketplaces.mercadoLivre && (
              <li>
                <a
                  href={site.marketplaces.mercadoLivre}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-paper/85 hover:text-paper hover:underline"
                >
                  Loja no Mercado Livre
                </a>
              </li>
            )}
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/85 hover:text-paper hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/15">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-paper/60">
          © {year} IZZALOH. Todos os direitos reservados. As compras são feitas pelo WhatsApp e pelos marketplaces oficiais.
        </p>
      </div>
    </footer>
  );
}

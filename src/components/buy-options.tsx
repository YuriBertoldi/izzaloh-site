import { MessageCircle, Store } from "lucide-react";
import type { Product } from "@/data/catalog";
import { productInquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui";

/** Botões de compra: WhatsApp sempre; Shopee e Mercado Livre só quando houver link real. */
export function BuyOptions({ product }: { product: Product }) {
  const shopee = product.marketplaces.shopee ?? null;
  const mercadoLivre = product.marketplaces.mercadoLivre ?? null;
  const hasMarketplace = Boolean(shopee || mercadoLivre);

  return (
    <div className="flex flex-col gap-3">
      {shopee && (
        <ButtonLink href={shopee} external aria-label={`Comprar ${product.name} na Shopee (abre em nova aba)`}>
          <Store className="size-5" aria-hidden="true" /> Comprar na Shopee
        </ButtonLink>
      )}
      <ButtonLink
        href={whatsappUrl(productInquiryMessage(product))}
        variant="whatsapp"
        external
        aria-label={`${product.price === null ? "Consultar" : "Comprar"} ${product.name} pelo WhatsApp (abre em nova aba)`}
      >
        <MessageCircle className="size-5" aria-hidden="true" />
        {product.price === null ? "Consultar no WhatsApp" : "Comprar pelo WhatsApp"}
      </ButtonLink>
      {mercadoLivre && (
        <ButtonLink href={mercadoLivre} variant="outline" external aria-label={`Comprar ${product.name} no Mercado Livre (abre em nova aba)`}>
          <Store className="size-5" aria-hidden="true" /> Comprar no Mercado Livre
        </ButtonLink>
      )}
      {!hasMarketplace && <p className="text-center text-sm text-stone">Em breve também na Shopee e no Mercado Livre.</p>}
    </div>
  );
}

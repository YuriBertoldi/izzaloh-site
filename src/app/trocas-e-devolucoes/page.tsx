import { LegalPage, ToConfirm } from "@/components/legal-page";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trocas e devoluções",
  description: "Como pedir troca ou devolução de produtos IZZALOH.",
  path: "/trocas-e-devolucoes/",
});

export default function ReturnsPage() {
  return (
    <LegalPage title="Trocas e devoluções" path="/trocas-e-devolucoes/" lastUpdate={null}>
      <h2>Direito de arrependimento</h2>
      <p>
        Compras feitas fora da loja física (WhatsApp, Instagram, site ou marketplaces) podem ser desistidas em até <strong>7 dias corridos</strong> a
        partir do recebimento, conforme o artigo 49 do Código de Defesa do Consumidor. O valor pago é devolvido integralmente.
      </p>

      <h2>Troca por tamanho ou cor</h2>
      <p>
        Prazo para pedir troca: <ToConfirm>prazo em dias</ToConfirm>. Frete da troca: <ToConfirm>quem paga o envio e o reenvio</ToConfirm>.
      </p>

      <h2>Condições para lingerie</h2>
      <p>
        Por higiene, a peça deve voltar <ToConfirm>sem uso, com etiqueta e na embalagem original, com o forro protetor intacto</ToConfirm>.
      </p>

      <h2>Produtos IZZALOH HOME</h2>
      <p>
        Peças impressas em 3D têm linhas de camada visíveis, que são características do processo. Defeitos de fabricação (quebra, falha de impressão,
        medida diferente da anunciada) são trocados ou reembolsados. <ToConfirm>prazo e forma de envio da reposição</ToConfirm>
      </p>
      <p>Peças personalizadas, feitas sob medida a pedido do cliente, seguem as condições combinadas no orçamento.</p>

      <h2>Compras nos marketplaces</h2>
      <p>Pedidos feitos na Shopee ou no Mercado Livre seguem o processo de devolução da própria plataforma, que intermedia o reembolso.</p>

      <h2>Como pedir</h2>
      <p>
        Fale com a gente pelo WhatsApp {site.whatsappDisplay} com o número do pedido e fotos da peça. Respondemos em{" "}
        <ToConfirm>prazo de resposta</ToConfirm>.
      </p>
    </LegalPage>
  );
}

import { LegalPage } from "@/components/legal-page";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Trocas e devoluções",
  description: "Como pedir troca ou devolução de produtos IZZALOH.",
  path: "/trocas-e-devolucoes/",
});

export default function ReturnsPage() {
  return (
    <LegalPage title="Trocas e devoluções" path="/trocas-e-devolucoes/" lastUpdate="24 de dezembro de 2026">
      <h2>Direito de arrependimento</h2>
      <p>
        Você pode desistir da compra feita pela internet ou pelo WhatsApp em até <strong>7 dias corridos</strong> depois de receber, sem precisar
        explicar o motivo, conforme o artigo 49 do Código de Defesa do Consumidor. Devolvemos todo o valor pago, inclusive o frete.
      </p>

      <h2>Troca por tamanho ou cor</h2>
      <p>
        Fale com a gente pelo WhatsApp antes de enviar a peça. Conferimos se há o tamanho ou a cor que você quer e combinamos a troca e o envio com
        você.
      </p>

      <h2>Lingerie</h2>
      <p>Por higiene, prove a peça por cima da sua roupa íntima e só retire a etiqueta quando tiver certeza do tamanho.</p>

      <h2>Peça com defeito</h2>
      <p>
        Se a peça chegar com defeito, avise pelo WhatsApp com fotos. A garantia legal é de <strong>90 dias</strong> a partir do recebimento, conforme
        o artigo 26 do Código de Defesa do Consumidor.
      </p>

      <h2>Produtos IZZALOH 3D</h2>
      <p>
        Peças impressas em 3D têm linhas de camada visíveis, que são características do processo. Quebra, falha de impressão ou medida diferente da
        anunciada são defeitos: trocamos a peça ou devolvemos o valor.
      </p>
      <p>Peças personalizadas, feitas sob medida a pedido do cliente, seguem as condições combinadas no orçamento.</p>

      <h2>Compras nos marketplaces</h2>
      <p>
        Pedidos feitos na Shopee ou no Mercado Livre seguem o processo de devolução da própria plataforma, que intermedia o reembolso. Os direitos
        acima continuam valendo.
      </p>

      <h2>Como pedir</h2>
      <p>Fale com a gente pelo WhatsApp {site.whatsappDisplay} e conte qual foi a peça, quando recebeu e o que aconteceu.</p>
    </LegalPage>
  );
}

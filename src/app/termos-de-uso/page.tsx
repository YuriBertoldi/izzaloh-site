import { LegalPage, ToConfirm } from "@/components/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Termos de uso",
  description: "Condições de uso do site IZZALOH.",
  path: "/termos-de-uso/",
});

export default function TermsPage() {
  return (
    <LegalPage title="Termos de uso" path="/termos-de-uso/" lastUpdate={null}>
      <h2>Sobre este site</h2>
      <p>
        Este site apresenta a marca IZZALOH e seus produtos. Nenhuma venda é concluída aqui: os pedidos são feitos pelo WhatsApp ou pelas lojas
        oficiais nos marketplaces, cada uma com seus próprios termos.
      </p>

      <h2>Informações de produtos</h2>
      <p>
        Fazemos o possível para que fotos, cores e medidas sejam fiéis. Pode haver pequena variação de cor conforme a tela. Preços e disponibilidade
        são confirmados no atendimento, antes do pagamento.
      </p>

      <h2>Propriedade intelectual</h2>
      <p>
        A marca IZZALOH, o logotipo, os textos e as fotos deste site pertencem à IZZALOH e não podem ser usados sem autorização.{" "}
        <ToConfirm>situação do registro da marca no INPI</ToConfirm>
      </p>

      <h2>Links externos</h2>
      <p>Links para Instagram, WhatsApp, Shopee e Mercado Livre levam a serviços de terceiros, com políticas próprias.</p>

      <h2>Contato e foro</h2>
      <p>
        Dúvidas sobre estes termos podem ser enviadas pelos nossos canais de atendimento. Foro: <ToConfirm>cidade/UF</ToConfirm>, sem prejuízo do foro
        do domicílio do consumidor.
      </p>
    </LegalPage>
  );
}

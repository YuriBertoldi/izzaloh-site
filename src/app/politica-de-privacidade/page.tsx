import { LegalPage } from "@/components/legal-page";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Política de privacidade",
  description: "Como a IZZALOH trata os dados pessoais de quem visita o site e fala com a gente.",
  path: "/politica-de-privacidade/",
});

export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidade" path="/politica-de-privacidade/" lastUpdate="24 de dezembro de 2026">
      <p>Esta política explica como a IZZALOH trata dados pessoais, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018, LGPD).</p>

      <h2>Quem somos</h2>
      <p>A IZZALOH é a responsável pelos dados tratados no atendimento. Para falar sobre os seus dados, chame no WhatsApp {site.whatsappDisplay}.</p>

      <h2>O que este site coleta</h2>
      <ul>
        <li>
          <strong>Nenhum cadastro, login ou pagamento</strong> é feito neste site. Não há carrinho nem checkout.
        </li>
        <li>
          O <strong>formulário de contato</strong> não envia dados para nenhum servidor: ele apenas monta uma mensagem e abre o seu WhatsApp. Você
          decide se envia.
        </li>
        <li>
          O site <strong>não usa cookies de publicidade nem ferramentas de análise</strong>.
        </li>
        <li>O provedor de hospedagem pode registrar dados técnicos de acesso (como endereço IP) para segurança e funcionamento.</li>
      </ul>

      <h2>Atendimento pelo WhatsApp, Instagram e marketplaces</h2>
      <p>
        Quando você fala com a gente pelo WhatsApp ou pelo Instagram, usamos nome, telefone, endereço de entrega e o conteúdo da conversa somente para
        atender o seu pedido. Compras na Shopee e no Mercado Livre também seguem as políticas de privacidade dessas plataformas.
      </p>

      <h2>Por quanto tempo guardamos</h2>
      <p>Pelo tempo necessário para atender o pedido, cumprir obrigações legais e fiscais e resolver eventuais trocas.</p>

      <h2>Seus direitos</h2>
      <p>
        Você pode pedir a qualquer momento: confirmação de que tratamos seus dados, acesso, correção, exclusão, portabilidade e informações sobre
        compartilhamento. Basta falar com a gente pelos canais acima.
      </p>
    </LegalPage>
  );
}

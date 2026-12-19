# Fase 7 — Loja na Shopee

> Preparado em 19/12/2026 a partir das regras oficiais do [Centro de Educação do Vendedor](https://seller.shopee.com.br/edu/home). **A loja ainda não foi criada.** O cadastro exige dados pessoais, celular, verificação e conta bancária da titular, então é feito por ela, com o navegador aberto. Nenhum anúncio será publicado sem aprovação.

## 1. Requisitos para abrir a loja
| Requisito | Fonte |
|---|---|
| Ter **mais de 18 anos** | [Primeiros passos](https://seller.shopee.com.br/edu/article/13388) |
| Concluir o cadastro **com número de celular**; sem isso os produtos não aparecem para compradores | [Primeiros passos](https://seller.shopee.com.br/edu/article/13388) |
| Vender como **CPF** (pessoa física) ou **CNPJ** | [Comissão CNPJ e CPF](https://seller.shopee.com.br/edu/article/26839) |
| **Conta bancária** para saque; o titular deve ser o mesmo do cadastro | [Primeiros passos](https://seller.shopee.com.br/edu/article/13388) |
| Faturamento anual a partir de **R$ 81 mil** exige CNPJ e nota fiscal | [Comissão CNPJ e CPF](https://seller.shopee.com.br/edu/article/26839) |
| Vendedor CPF envia com **Declaração de Conteúdo** (sem nota fiscal) | [Guia de postagem SPX Express — CPF](https://seller.shopee.com.br/edu/article/20472) |

**Decisão da proprietária:** vender como CPF (mais simples para começar) ou CNPJ/MEI. Os números deste documento consideram **CPF**.

## 2. Nome da loja: "IZZALOH OFICIAL" não pode ser usado
A [política de nomes da Shopee](https://seller.shopee.com.br/edu/article/2814) proíbe termos como **"oficial"** e "loja oficial" no nome da loja, sob pena de pontos de penalidade, troca do nome sem aviso e até suspensão. Outras regras:
- de 5 a 30 caracteres; números, espaços e pontuação são permitidos;
- sem telefone, WhatsApp, e-mail, redes sociais ou links;
- sem nome de outros marketplaces nem promoções ("Aberto 24h");
- o nome pode ser trocado uma vez a cada 30 dias.

| Opção | Caracteres | Observação |
|---|---|---|
| **IZZALOH** (recomendada) | 7 | Igual ao site e ao Instagram; vale para as duas linhas |
| IZZALOH Lingerie e 3D | 21 | Explica o que a loja vende |
| IZZALOH Store | 13 | Alternativa se "IZZALOH" não for aceito |

**Nome de usuário** (vira o endereço da loja, `shopee.com.br/<usuario>`): tentar `izzaloh`; se estiver em uso, `izzaloh.loja` ou `izzalohlingerie`. A disponibilidade só aparece no cadastro.

## 3. Perfil da loja: o que vai em cada campo
Elementos do perfil segundo a Shopee ([Criando um perfil de loja atrativo](https://seller.shopee.com.br/edu/article/2817)):

| Campo | Arquivo ou texto | Regra da Shopee |
|---|---|---|
| Logotipo | `brand/marketplaces/logo-loja-1024.png` | Sem contato nem redes sociais ([política de logo](https://seller.shopee.com.br/edu/article/7353)) |
| Foto de capa | `brand/marketplaces/capa-loja-1600x800.png` | Proporção 2:1, até 2 MB, de preferência sem texto. A capa tem só o monograma e o padrão de corações (46 KB) |
| Imagens e vídeos do perfil | até 5 arquivos | Usar fotos próprias dos produtos, quando existirem |
| Descrição | texto abaixo | Sem e-mail, telefone ou qualquer convite para comprar fora da Shopee |

### Descrição da loja (adaptada do brief)
O texto do brief citava a linha "HOME", que hoje se chama 3D. Versão proposta:

> Bem-vinda à IZZALOH! Uma marca de família que une beleza, praticidade e organização. Aqui você encontra duas linhas: IZZALOH Lingerie, com peças de algodão e renda para o dia a dia, e IZZALOH 3D, com organizadores, utilidades e acessórios feitos em impressão 3D. Ficou com alguma dúvida? Fale com a gente pelo chat da loja.

⚠ Não incluir: WhatsApp, Instagram, site, e-mail ou telefone. A Shopee trata como **infração grave** direcionar a compra para fora da plataforma.

## 4. Decoração da loja
- Feita na **Central do Vendedor, no computador** ([como decorar](https://seller.shopee.com.br/edu/article/15002)). A ferramenta é gratuita e guarda um rascunho por vez.
- Banners preparados (2:1, sem preço, promoção ou contato):
  - `brand/marketplaces/banner-lingerie-1600x800.png`
  - `brand/marketplaces/banner-3d-1600x800.png`
- A ferramenta mostra o tamanho exigido para cada bloco. Se for diferente de 2:1, gero de novo com `npm run marketplaces` em `tools/brand`, ajustando o tamanho.

## 5. Categorias da loja
São as mesmas do site, para manter um único padrão:

| Linha | Categorias da loja |
|---|---|
| Lingerie | Calcinhas · Sutiãs e bralettes · Pijamas e camisolas · Infantil |
| 3D | Organizadores · Cozinha · Utilidades domésticas · Chaveiros e acessórios · Personalizados |

A categoria oficial de cada anúncio (árvore da Shopee) é escolhida no cadastro do produto. Sugestões:
- lingerie em *Moda Feminina › Lingerie e Roupa Íntima*;
- 3D em *Casa e Decoração* (organização, cozinha) e *Acessórios de Moda* (chaveiros).

Confirmar na hora, porque a árvore muda.

## 6. Comissão e margem real na Shopee (vendedor CPF)
Tabela oficial ([Comissão CNPJ e CPF](https://seller.shopee.com.br/edu/article/26839), atualizada em 01/10/2026):

| Preço do item | Comissão (já inclui a taxa de transação) |
|---|---|
| Até R$ 79,99 | 20% + R$ 4,50 por item |
| R$ 80 a R$ 99,99 | 14% + R$ 16 |
| R$ 100 a R$ 199,99 | 14% + R$ 20 |
| R$ 200 a R$ 499,99 | 14% + R$ 26 |

- Vendedor CPF com **mais de 450 pedidos em 90 dias** paga mais **R$ 3 por item**.
- Itens abaixo de R$ 12 têm taxa regressiva.
- Frete grátis: a Shopee dá cupons de até R$ 20 para itens de até R$ 79,99.

**Margem da linha 3D na Shopee** (preços sugeridos da [Fase 6](06-catalogo-3d.md), custo de fabricação estimado, sem embalagem):

| Código | Preço sugerido | Comissão | Custo | Sobra por venda | % do preço |
|---|---|---|---|---|---|
| 3D-001 | R$ 36,90 | R$ 11,88 | R$ 12,10 | R$ 12,92 | 35% |
| 3D-002 | R$ 14,90 | R$ 7,48 | R$ 3,07 | R$ 4,35 | 29% |
| 3D-003 | R$ 88,90 | R$ 28,45 | R$ 29,35 | R$ 31,10 | 35% |
| 3D-004 | R$ 39,90 | R$ 12,48 | R$ 13,06 | R$ 14,36 | 36% |
| 3D-005 | R$ 14,90 | R$ 7,48 | R$ 2,75 | R$ 4,67 | 31% |
| 3D-006 | R$ 25,90 | R$ 9,68 | R$ 8,55 | R$ 7,67 | 30% |
| 3D-007 | R$ 14,90 | R$ 7,48 | R$ 3,04 | R$ 4,38 | 29% |
| 3D-008 | R$ 14,90 | R$ 7,48 | R$ 4,27 | R$ 3,15 | 21% |
| 3D-009 | R$ 74,90 | R$ 19,48 | R$ 24,80 | R$ 30,62 | 41% |
| 3D-010 | R$ 28,90 | R$ 10,28 | R$ 9,56 | R$ 9,06 | 31% |
| 3D-011 | R$ 26,90 | R$ 9,88 | R$ 8,79 | R$ 8,23 | 31% |
| 3D-012 | R$ 25,90 | R$ 9,68 | R$ 8,55 | R$ 7,67 | 30% |
| 3D-013 | R$ 48,90 | R$ 14,28 | R$ 16,24 | R$ 18,38 | 38% |
| 3D-014 | R$ 14,90 | R$ 7,48 | R$ 4,69 | R$ 2,73 | 18% |
| 3D-015 | R$ 14,90 | R$ 7,48 | R$ 1,02 | R$ 6,40 | 43% |
| 3D-016 | R$ 14,90 | R$ 7,48 | R$ 1,89 | R$ 5,53 | 37% |
| 3D-017 | R$ 14,90 | R$ 7,48 | R$ 2,37 | R$ 5,05 | 34% |
| 3D-018 | R$ 14,90 | R$ 7,48 | R$ 0,70 | R$ 6,72 | 45% |
| 3D-019 | R$ 14,90 | R$ 7,48 | R$ 0,73 | R$ 6,69 | 45% |

**Leitura:**
- Na Shopee a comissão come cerca de metade do preço das peças de R$ 14,90. Para itens pequenos, **vender em kit** (3 presilhas, 4 prendedores, 5 cartelas) aumenta o valor por pedido e dilui a taxa fixa de R$ 4,50.
- A embalagem ainda sai dessa sobra.

## 7. Logística
- Vendedor CPF posta em **agência SPX Express** ou ponto parceiro, com etiqueta impressa e Declaração de Conteúdo ([guia](https://seller.shopee.com.br/edu/article/20472)).
- **Prazo de postagem:** pedidos pagos até 11h em dia útil devem sair no mesmo dia. Atraso conta na Taxa de Envio Atrasado e gera pontos de penalidade.
- As opções de envio disponíveis aparecem em *Configurações de Envio* depois do cadastro e dependem do CEP de origem. Confirmar com a proprietária quem posta e em qual agência.
- **Peso e dimensões da embalagem** são obrigatórios no anúncio e definem o frete: medir cada produto já embalado.

## 8. Modelo de anúncio
Um único padrão para Shopee e Mercado Livre. Código interno no campo **SKU**.

**Título** (sem copiar concorrentes; sem "oficial", sem emojis em excesso, sem contato):
`[Produto] [característica principal] [material ou uso] IZZALOH [linha]`

**Descrição:**
```
[Uma frase sobre o que é e para que serve.]

DESTAQUES
• [característica 1]
• [característica 2]
• [característica 3]

ESPECIFICAÇÕES
• Material: [material]
• Cores: [cores disponíveis]
• Medidas: [medidas reais da peça]
• Peso: [peso]
• Código: [LING-### ou 3D-###]

O QUE VEM NA EMBALAGEM
• [itens]

CUIDADOS
• [lavagem / uso / temperatura]

[Somente 3D com CC BY ou CC BY-SA:] Design original: [Autor], licença Creative Commons [CC BY 4.0 / CC BY-SA 4.0]. Produzido e acabado pela IZZALOH.
```
O crédito ao autor vai **só em texto**, sem link externo, para não infringir a regra da Shopee sobre links.

**Fotos:** fundo claro (linho ou branco), luz natural, primeira foto só do produto, depois uso real, detalhe, medida (régua ou mão) e embalagem. Todas próprias.

## 9. Anúncios preparados (rascunhos, **não publicar**)
Nenhum destes pode ir ao ar antes de ter: fotos próprias, preço aprovado, descrição revisada, peso e dimensões medidos, estoque confirmado e, no 3D, licença conferida no dia.

### Linha 3D (primeira leva sugerida na Fase 6)
| SKU | Título proposto | Preço | Pendências |
|---|---|---|---|
| 3D-001 | Descanso de Colher com Bandeja 4 Vagas para Cozinha IZZALOH 3D | sugestão R$ 36,90 | Imprimir em PETG, medir, fotografar |
| 3D-002 | Alça Ergonômica para Carregar Sacolas de Mercado IZZALOH 3D | sugestão R$ 14,90 (avaliar kit com 2) | Imprimir, fotografar |
| 3D-009 | Organizador de Bancada 6 Divisões Maquiagem e Banheiro IZZALOH 3D | sugestão R$ 74,90 | Imprimir, fotografar |
| 3D-012 | Bandeja Gatinho Porta-Joias e Chaves IZZALOH 3D | sugestão R$ 25,90 | Imprimir, medir, fotografar |
| 3D-018 | Presilha para Alças de Sutiã Kit 3 Cores IZZALOH | sugestão R$ 14,90 (kit) | Imprimir, testar, fotografar |

Exemplo completo, **3D-009**:
```
Título: Organizador de Bancada 6 Divisões Maquiagem e Banheiro IZZALOH 3D

Organizador de bancada com seis divisões para deixar maquiagem, pincéis e itens de banheiro à mão e no lugar.

DESTAQUES
• 6 compartimentos de tamanhos diferentes
• Peça única, sem montagem
• Acabamento fosco em impressão 3D

ESPECIFICAÇÕES
• Material: PLA (plástico de origem vegetal)
• Cores: branco ou bege
• Medidas: 15,5 x 10,5 x 6,5 cm (confirmar na peça impressa)
• Peso: [pesar a peça pronta]
• Código: 3D-009

O QUE VEM NA EMBALAGEM
• 1 organizador

CUIDADOS
• Limpar com pano úmido. Não usar em lava-louças nem deixar no sol ou perto de calor.

Design original: The Print Drawer, domínio público (CC0). Produzido e acabado pela IZZALOH.
```

### Linha Lingerie
Os produtos são os do site (`src/data/catalog.ts`). **Preços, tamanhos e estoque não foram informados.** Ficam como "a definir pela proprietária". Não há fotos com autorização de uso para marketplaces além das do Instagram, que precisam de confirmação.

| SKU | Título proposto | Pendências |
|---|---|---|
| LING-001 | Calcinha com Cós Duplo de Renda em Algodão IZZALOH Lingerie | Preço, tamanhos, estoque, confirmar 100% algodão, fotos |
| LING-002 | Calçola de Algodão Confortável IZZALOH Lingerie | Preço, tamanhos, estoque, fotos |
| LING-003 | Bralette de Renda Preto IZZALOH Lingerie | Material, preço, tamanhos, estoque, fotos |
| LING-004 | Short-Doll Estampa Corações IZZALOH Lingerie | Material, preço, tamanhos, fotos |
| LING-005 | Calcinha Box Infantil Algodão Estampas Sortidas IZZALOH | Preço, tamanhos, fotos **sem criança vestindo** |
| LING-006 | Calcinha Infantil de Algodão Rosa IZZALOH | Preço, tamanhos, fotos **sem criança vestindo** |

> Peças íntimas infantis: fotografar só o produto (estendido ou em manequim plano), nunca em criança. Materiais citados vêm das publicações da marca e precisam ser confirmados antes de entrarem no anúncio. Nenhuma característica foi acrescentada aos títulos sem estar nas publicações.

## 10. O que a proprietária precisa fazer
Passo a passo do cadastro, que eu acompanho pelo navegador e paro nos pontos marcados com 🔒:
1. Acessar https://seller.shopee.com.br/ e escolher **Cadastrar**.
2. 🔒 Informar o **celular** e o código recebido por SMS.
3. 🔒 Criar a senha (só ela digita).
4. Escolher **CPF** ou **CNPJ**.
5. 🔒 Preencher nome, CPF, e-mail e **endereço de coleta/postagem**, que são dados reais dela.
6. Nome da loja: **IZZALOH** (ver seção 2). Aqui eu posso preencher, se ela quiser.
7. 🔒 Aceitar os termos da Shopee (decisão dela).
8. 🔒 Cadastrar a **conta bancária** e passar por verificações (documento e selfie, se pedidos).
9. Depois de criada a conta: eu configuro logotipo, capa, descrição, categorias e decoração, e preparo os anúncios como rascunho.

## Problemas encontrados
- O nome do brief, "IZZALOH OFICIAL", viola a política de nomes da Shopee. Proposto "IZZALOH".
- A Shopee proíbe contato e links externos na loja, no logo e nos anúncios. Por isso o redirecionamento para WhatsApp e site fica **só no site e no Instagram**, nunca dentro da Shopee.
- O Centro de Educação não informa os tamanhos exatos dos banners da decoração. Eles aparecem na própria ferramenta; os arquivos podem ser regerados.

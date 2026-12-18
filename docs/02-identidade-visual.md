# IZZALOH — Fase 2: Identidade visual

> Status: **proposta v1.0, aguardando aprovação da proprietária.**
> Manual completo: `brand/manual/index.html`. Para abrir com as imagens, sirva a pasta `brand` (ex.: `python -m http.server 8091 --directory brand`) e acesse `http://localhost:8091/manual/`.

## O que foi feito
- **Monograma IL com coração redesenhado**, preservando a caligrafia e o coração do logo original. O traço ficou mais firme para leitura no celular.
- **Monograma compacto** (serifa itálica) para favicon, carimbo, gravação na peça 3D e a linha HOME. Continua legível em 16 px.
- **Wordmark IZZALOH** em Cormorant Garamond 600, com espaçamento de 0,2 em.
- **Duas assinaturas de linha:** LINGERIE (script + degradê) e HOME (compacto + preto/branco/taupe, sem degradê).
- Tokens de cor e tipografia, elementos gráficos, etiquetas e embalagens, guia de fotografia e tom de voz.
- Todo o texto dos logos foi **convertido em contorno**, então os SVG abrem iguais em qualquer computador ou gráfica.

## Arquivos

| Pasta | Conteúdo |
|---|---|
| `brand/logo/izzaloh/` | principal (vertical), horizontal, monograma, monograma compacto. Cada um em gradiente, preto e branco, em SVG e PNG transparente de 1200 px |
| `brand/logo/lingerie/` | IZZALOH LINGERIE vertical e horizontal (gradiente, preto, branco) |
| `brand/logo/home/` | IZZALOH HOME vertical e horizontal (preto, branco, taupe) |
| `brand/icons/` | avatares 1024 px (marca, lingerie, home, home-areia), favicon SVG + PNG 32/192/512, apple-touch-icon 180 |
| `brand/aplicacoes/` | tag 50×90 (frente/verso), selos Ø50 mm, etiqueta de caixa HOME 100×50, cartão de agradecimento 90×50, todos em SVG com medida real em mm + PNG |
| `brand/elementos/` | coração (3 cores), faixa degradê, padrão de corações, grade de pontos HOME |
| `brand/tokens/` | `tokens.json` (fonte da verdade) e `tokens.css` (`@theme` do Tailwind v4) |
| `brand/manual/` | manual de identidade visual (HTML) |
| `tools/brand/` | scripts que geram tudo acima: `npm install && npm run build` |

## Decisões e justificativas

| Decisão | Por quê |
|---|---|
| Manter o degradê coral → violeta | É o que já identifica a marca no Instagram e na etiqueta física |
| Degradê **só** na LINGERIE e na marca-mãe | A HOME pede uma estética minimalista. Preto, branco e bege combinam com os filamentos PLA/PETG disponíveis |
| Criar o "rose profundo" `#B83A86` | O rose do degradê tem contraste de 3,9:1 com branco e não passa no WCAG AA. O profundo tem 5,3:1 |
| Botão WhatsApp `#146C3B` | O verde padrão (4,1:1) não passa no AA. Este tem 6,5:1 |
| Fontes Google (OFL) | Uso comercial livre, sem custo de licença |
| Script só no monograma | Script em texto corrido prejudica a leitura e a acessibilidade |

## Contraste verificado (WCAG)

| Combinação | Razão | Resultado |
|---|---|---|
| Branco sobre `#B83A86` (rose profundo) | 5,27 | AA ✔ |
| Branco sobre `#9150E8` (violeta) | 4,65 | AA ✔ |
| Branco sobre `#D14FA0` (rose) | 3,93 | só texto grande |
| Branco sobre `#F5576C` (coral) | 3,25 | só decorativo |
| `#6B6560` (stone) sobre branco | 5,74 | AA ✔ |
| `#A8957C` (taupe) sobre branco | 2,89 | só decorativo |
| Branco sobre `#146C3B` (WhatsApp) | 6,49 | AA ✔ |

## Pendências
1. **Aprovação** do monograma redesenhado e do wordmark pela proprietária.
2. Arquivo original do logo, para acertar as cores exatas do degradê (os valores atuais foram tirados da tela).
3. Grafia oficial: adotei **IZZALOH** provisoriamente.
4. Gráfica e orçamento para tags, selos e cartões. Nada foi contratado.
5. Fotos reais de produto seguindo o guia. As fotos com modelo do Instagram dependem de autorização.

## Problemas encontrados
- O logo original só existe como imagem do Instagram (110 px), então não foi possível extrair o vetor nem as cores exatas.
- A visualização local do manual exige um servidor HTTP: abrindo o arquivo direto, o navegador da prévia não carrega as imagens relativas.

## Próximo passo
**Fase 3 — Site:** Next.js + TypeScript + Tailwind v4 com exportação estática, usando os tokens e logos desta fase.

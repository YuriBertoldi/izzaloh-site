# IZZALOH — Fase 1: Análise da marca e planejamento

> Data da análise: 18/12/2026 · Fonte: perfil público https://www.instagram.com/izzaloh_lingerie/ (visto sem login, pelo Chrome).
> **Atualização (18/12/2026):** a linha "IZZALOH HOME" foi renomeada para **IZZALOH 3D**, a pedido do usuário, para incluir chaveiros e outros acessórios além de itens para a casa.
> Itens marcados **[CONFIRMAR]** dependem da proprietária. Nada aqui é dado comercial inventado.

---

## 1. O que existe hoje (fatos observados)

| Item | Observado |
|---|---|
| Perfil | `@izzaloh_lingerie` — 45 seguidores, 34 seguindo |
| Bio | "Loja on-line de Lingerie adulto e infantil. WhatsApp (27)997221510" |
| Link na bio | Nenhum |
| Publicações visíveis | 12 posts, de 19/05/2025 a 29/09/2025 (perfil sem posts há ~15 meses) |
| Canal de venda | DM e WhatsApp, citados nas legendas |
| Preços | Nenhum preço publicado |

### Logotipo atual
- Monograma **"IL"** caligráfico, com as letras entrelaçadas e um **pequeno coração** no topo.
- Abaixo, "**IzzaLoh**" em script com letras espaçadas e "**LINGERIE**" em caixa alta com espaçamento largo.
- Traço branco sobre **degradê coral → rosa → violeta** (aprox. `#F5576C → #D14FA0 → #9150E8`, cores tiradas da tela, não do arquivo original).
- O mesmo degradê é usado na **etiqueta (tag) de papel** dos produtos, que traz o logo e `@izzaloh_lingerie`.

### Produtos que aparecem nos posts
| Produto (pela legenda/foto) | Público | Destaque citado |
|---|---|---|
| Calcinha box infantil estampada (laços, cupcakes) | Infantil | 96% algodão, forro 100% algodão |
| Calcinha infantil rosa com laço | Infantil | 100% algodão |
| Calçola | Adulto | 100% algodão, "conforto e qualidade" |
| Calcinha com cós de renda duplo (vinho, pink) | Adulto | 100% algodão |
| Pijama / baby-doll (estampa de corações) | Adulto | — |
| Bralette de renda preto | Adulto | — |
| Bermuda / short anágua cor nude | Adulto | — |
| Conjunto top + calcinha preto; calcinhas renda (branca, vermelha, rosa) | Adulto | fotos de estúdio com modelo |

Não há indicação de estoque, tamanhos, cores disponíveis nem preços.

### Fotografia
Dois estilos convivem:
1. **Estúdio com modelo**, fundo branco, frente e costas lado a lado — padrão típico de **catálogo de fornecedor** **[CONFIRMAR autorização de uso]**.
2. **Flat-lay caseiro** (peça estendida sobre tecido claro), com a palavra "Frente" em script; luz e enquadramento variam de foto para foto.

---

## 2. O que preservar
1. **O monograma IL com o coração.** É o elemento mais reconhecível e já está na etiqueta física.
2. **O degradê coral → violeta**, que já identifica a marca no Instagram e na etiqueta. Vira a **assinatura da linha LINGERIE**.
3. **O tom acolhedor e direto**: "conforto e qualidade", 100% algodão, atendimento pelo WhatsApp.
4. **A grafia com dois "z" e "Loh"**: IZZALOH / IzzaLoh **[CONFIRMAR qual é a oficial]**.
5. **O WhatsApp (27) 99722-1510**, que já é público na bio **[CONFIRMAR se continua o oficial]**.

## 3. O que melhorar
| Problema | Impacto | Proposta |
|---|---|---|
| Script fino quase ilegível no avatar (110 px) | A marca não se lê no celular, no marketplace e no favicon | Redesenhar o monograma com traço mais firme e criar uma versão reduzida só com "IL" |
| Logo existe só sobre o degradê | Não funciona em preto e branco, em carimbo, em impressão 3D nem na linha HOME | Versões monocromáticas preta, branca e bege |
| Nome atrelado a "lingerie" (`@izzaloh_lingerie`) | A linha HOME não cabe no posicionamento atual | Marca-mãe **IZZALOH** com duas assinaturas: LINGERIE e HOME |
| Fotos sem padrão | Parece loja informal; marketplaces penalizam fundo poluído | Guia de fotografia (fundo neutro, luz lateral suave, 1:1, mesma distância) |
| Sem preço, tamanho e cor nas publicações | Gera atrito e obriga a perguntar tudo no direct | Ficha padrão de produto com código interno (LING-001…) |
| Sem link na bio, perfil parado desde 09/2025 | Perde tráfego | Link para o site e retomada com calendário simples |

---

## 4. Referências (conceituais)
> Nesta fase não naveguei sites de concorrentes, só o perfil da IZZALOH. As referências abaixo são de mercado, para orientar o estilo. Na Fase 2 servem de comparação, sem copiar nada.

- **Lingerie (conforto, algodão):** marcas nacionais de algodão e renda com fundo neutro, tipografia serifada leve e fotos que mostram a peça e o toque do tecido. Lição: **o produto é o protagonista**, e a cor da marca entra em detalhes.
- **Casa / organização:** estética japonesa e escandinava de utilidades em preto e branco, com produto isolado em fundo claro, foto do item em uso e medidas visíveis. Lição: **uma cor de fundo, uma cor de produto, a medida sempre na imagem**.
- **Impressão 3D vendida em marketplace:** os anúncios que convertem mostram o item em uso, uma imagem só com dimensões, as cores disponíveis lado a lado e o material (PLA/PETG) explicado em uma frase.

---

## 5. Estratégia de identidade unificada (proposta para a Fase 2)

**Arquitetura:** marca-mãe + duas linhas ("branded house").

```
                IZZALOH  (monograma IL + wordmark)
               /                        \
   IZZALOH LINGERIE                 IZZALOH HOME
   degradê coral→violeta            preto · branco · bege
   serifa elegante + script         sans geométrica, minimal
   fotos quentes, tecido            fotos limpas, medidas
```

**O que liga as duas linhas:** o mesmo monograma, o mesmo wordmark IZZALOH, o mesmo grid e o mesmo espaçamento. A linha muda só a cor e o tom das fotos.

**Paleta inicial (a validar):**
| Token | Uso | Hex |
|---|---|---|
| `brand-coral` | início do degradê, LINGERIE | `#F5576C` |
| `brand-rose` | meio do degradê | `#D14FA0` |
| `brand-violet` | fim do degradê | `#9150E8` |
| `ink` | texto, logo mono, HOME | `#151515` |
| `paper` | fundo principal | `#FFFFFF` |
| `linen` | fundo suave do site | `#F7F3EE` |
| `sand` | bege HOME | `#E6D9C6` |
| `taupe` | detalhes HOME | `#A8957C` |
| `stone` | texto secundário | `#6B6560` |

**Tipografia (Google Fonts, licença OFL, uso comercial livre):**
- Wordmark e títulos: serifada de alto contraste (ex.: *Cormorant Garamond* ou *Playfair Display*).
- HOME e interface: sans geométrica (ex.: *Jost*).
- Texto corrido: *Inter*.
- O script fica restrito ao monograma, desenhado como vetor, sem depender de fonte.

---

## 6. Decisões técnicas antecipadas
- **Site:** Next.js + TypeScript + Tailwind, com **exportação estática** (`output: 'export'`). Como não haverá checkout nem backend, isso permite **GitHub Pages gratuito** com domínio próprio e HTTPS. Custo previsto de infraestrutura: só o domínio.
- **Compra:** botões para WhatsApp (mensagem pronta com o código do produto), Shopee e Mercado Livre. Links de marketplace ficam vazios ou ocultos até as lojas existirem.
- **Catálogo:** um arquivo de dados único (`products.ts`/JSON) alimenta o site e as planilhas dos marketplaces, com códigos `LING-###` e `HOME-###`.
- **Linha infantil:** fotos só em flat-lay, nunca com criança. Também evitar textos sensuais perto da categoria infantil, inclusive no SEO e nos marketplaces.

---

## 7. Pendências com a proprietária
1. **[CONFIRMAR]** A linha **infantil** continua? A bio cita "adulto e infantil", mas o projeto lista só lingerie adulta.
2. **[CONFIRMAR]** Existe o **arquivo original do logo** (vetor, PDF ou AI)? Quem o criou? Podemos redesenhá-lo?
3. **[CONFIRMAR]** As **fotos com modelo** são do fornecedor? Há autorização para usá-las no site e nos marketplaces?
4. **[CONFIRMAR]** Grafia oficial: **IZZALOH** (caixa alta) ou **IzzaLoh**?
5. **[CONFIRMAR]** O WhatsApp (27) 99722-1510 continua o oficial? Pode aparecer no site?
6. **[CONFIRMAR]** Instagram: renomear para `@izzaloh` (se o nome estiver livre) ou criar `@izzaloh.home` separado?
7. **[CONFIRMAR]** A empresa é **MEI/CNPJ ou pessoa física**? Isso define o tipo de conta na Shopee e no Mercado Livre. Não preencheremos nada sem esses dados.
8. **[CONFIRMAR]** Cidade/estado de envio (o DDD 27 sugere ES), para a logística e o texto "Sobre".
9. **Recomendado:** consultar a marca **IZZALOH no INPI** antes de investir em embalagem e domínio. Posso fazer a busca pública na fase de domínio.

## 8. Próximo passo
**Fase 2 — Identidade visual:** redesenho do monograma e do wordmark, versões (horizontal, reduzida, mono), assinaturas LINGERIE e HOME, tokens, manual, etiquetas e embalagens, e o guia de fotografia. Os SVG e PNG vão para `izzaloh-site/brand/`.

# IZZALOH — Fase 3: Site

> Status: **site completo localmente e verificado no navegador. Ainda não publicado** (a publicação é a Fase 5).

## O que foi feito

- Projeto **Next.js 16.5.3 + React 19 + TypeScript + Tailwind 4 + Lucide**, com **exportação estática** (`out/`), compatível com GitHub Pages.
- 14 páginas geradas:
  - `/`: hero, apresentação, as duas linhas, produtos em destaque, prévia da 3D, "como comprar" e Instagram
  - `/lingerie/`: categorias com âncoras, produtos por categoria, galeria (link para o Instagram)
  - `/3d/`: categorias, explicação de impressão 3D (PLA × PETG, limites da A1 Mini), personalizados, "quero ser avisada"
  - `/produtos/[slug]/`: 6 produtos LING com ficha técnica, botão de WhatsApp com mensagem pronta (nome + código) e botões de marketplace que só aparecem quando houver link
  - `/sobre/`, `/contato/` (formulário que valida e abre o WhatsApp, sem guardar nada)
  - `/politica-de-privacidade/`, `/trocas-e-devolucoes/`, `/termos-de-uso/`, com aviso de **texto provisório** e trechos `[a confirmar]` destacados
- **SEO técnico:**
  - `sitemap.xml`, `robots.txt`, `manifest.webmanifest`
  - favicon SVG e apple-icon
  - imagem Open Graph 1200×630 em todas as páginas
  - canonical, títulos e descrições por página
  - JSON-LD: Organization, WebSite, Product (sem `offers` enquanto não houver preço) e BreadcrumbList
- **Acessibilidade:**
  - link "pular para o conteúdo"
  - foco visível
  - `aria-current` no menu
  - um único `h1` por página
  - todas as imagens com `alt`
  - erros do formulário ligados aos campos e foco no primeiro erro
  - contraste AA nos botões
  - respeito a `prefers-reduced-motion`
- Botão flutuante de WhatsApp em todas as páginas.

## Regras de conteúdo aplicadas

- **Produtos:** só peças que aparecem no Instagram da marca (9 de lingerie ainda à venda, confirmadas pela proprietária em 24/12/2026) ou nas lojas dela (3 da linha 3D). `source` registra a origem. Nenhum preço, tamanho ou estoque foi inventado.
- **Fotos de lingerie:** vêm do Instagram da marca, com autorização da proprietária em 24/12/2026. Só entram fotos da peça, sem pessoas. `tools/fotos/lingerie.mjs` apaga a palavra "Frente" e deixa o fundo quadrado; a peça não é alterada.
- **Linha 3D:** só produtos já publicados na Shopee e no Mercado Livre, com licença verificada.
- **Shopee e Mercado Livre:** links reais, configurados em `src/data/site.ts` e `src/data/catalog.ts`.
- **Cores:** texto branco só sobre `bg-brand-gradient-deep` (contraste AA). O degradê original fica para detalhes sem texto.

## Verificação realizada

| Item                                                        | Resultado                                                                                                                     |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `npm run lint`                                              | ✔ sem erros                                                                                                                   |
| `npm run typecheck`                                         | ✔                                                                                                                             |
| `npm test` (13 testes: catálogo, WhatsApp, SEO, sitemap)    | ✔                                                                                                                             |
| `npm run build` (22 rotas estáticas)                        | ✔                                                                                                                             |
| Rastreamento de links internos no `out/` servido localmente | ✔ 14 páginas, 0 links quebrados, 0 imagens quebradas, 1 `h1` por página, todas as imagens com `alt`                           |
| Requisições com erro (prefetch) após a correção             | ✔ 0                                                                                                                           |
| Celular 375 px                                              | ✔ sem rolagem horizontal, menu mobile, navegação, formulário                                                                  |
| Desktop                                                     | ✔ início, linhas e página de produto                                                                                          |
| Formulário de contato                                       | ✔ validação dos 3 campos e mensagem do WhatsApp montada corretamente (a abertura foi interceptada no teste; nada foi enviado) |

**Não verificado ainda:** Lighthouse (performance e acessibilidade automatizadas) e o comportamento com `NEXT_PUBLIC_BASE_PATH` (subpasta do GitHub Pages). Ficam para as Fases 5 e 10.

## Problemas encontrados e corrigidos

1. **Prefetch 404 no export estático do Next 16.5:** o build grava `lingerie/__next.lingerie/__PAGE__.txt`, mas o navegador pede `lingerie/__next.lingerie.__PAGE__.txt`. Criei o pós-build `scripts/flatten-segment-prefetch.mjs`.
2. **Menu mobile transparente:** o `backdrop-blur` do cabeçalho prendia o menu `fixed` dentro dele. O menu foi movido para fora do `<header>`.
3. **Open Graph:** as páginas internas perdiam a imagem quando definiam `openGraph`. A imagem agora é declarada explicitamente.
4. **Lucide 1.x não tem mais o ícone do Instagram:** criei `InstagramIcon` próprio, no mesmo estilo de traço.
5. `@types/node` precisou subir para a versão 24 por conflito de peer dependency com o Vitest 5.

## Pendências (proprietária)

- Fotos autorizadas dos produtos; preços, tamanhos e estoque.
- Textos de política: prazos de troca, frete, dados da empresa, e-mail e foro.
- História da marca para a página "Sobre".
- Confirmar o WhatsApp (27) 99722-1510 como canal oficial do site.
- Confirmar se a linha infantil continua (há 2 produtos infantis no catálogo).

## Próximo passo

Etapa 5 da metodologia (Fase 5 do projeto) — **repositório GitHub** `izzaloh-site`, com GitHub Actions (lint, tipos, testes, build e deploy no Pages após merge na `main`).

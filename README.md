# IZZALOH — site oficial

Site institucional e vitrine da marca **IZZALOH**, com as linhas **LINGERIE** e **3D**.
Não há checkout próprio: a compra é direcionada para o WhatsApp e para as lojas na Shopee e no Mercado Livre.

- **Stack:** Next.js 16 (App Router, exportação estática) · React 19 · TypeScript · Tailwind CSS 4 · Lucide · Vitest
- **Publicado em:** https://www.izzaloh.com.br/ (GitHub Pages com domínio próprio)
- **Identidade visual:** [`brand/`](brand/) (logos, ícones, tokens, etiquetas e manual em `brand/manual/index.html`)

## Requisitos

- Node.js 24 (LTS) e npm 11

## Instalação e uso local

```bash
npm install
cp .env.example .env.local   # ajuste se precisar
npm run dev                  # http://localhost:3000
```

| Comando             | O que faz                                            |
| ------------------- | ---------------------------------------------------- |
| `npm run dev`       | servidor de desenvolvimento                          |
| `npm run lint`      | ESLint                                               |
| `npm run typecheck` | gera os tipos de rota e roda `tsc --noEmit`          |
| `npm test`          | testes (Vitest)                                      |
| `npm run build`     | gera o site estático em `out/`                       |
| `npm run check`     | lint + typecheck + testes + build (o mesmo que o CI) |
| `npm run format`    | formata com Prettier                                 |

Para ver o resultado final como no servidor: `npx serve out` ou `python -m http.server 8092 --directory out`.

## Estrutura

```
src/
  app/                 páginas (App Router), sitemap, robots, manifest, ícones e imagem Open Graph
    produtos/[slug]/   página de produto (gerada a partir do catálogo)
  components/          componentes reutilizáveis (header, footer, cards, botões, formulário)
  data/
    site.ts            dados institucionais (WhatsApp, Instagram, marketplaces)
    catalog.ts         catálogo único: produtos LING-### e 3D-###, categorias
  lib/                 WhatsApp, SEO/JSON-LD, caminhos de assets
brand/                 identidade visual (fonte de verdade dos logos)
tools/brand/           scripts que geram logos, etiquetas e assets do site
scripts/               pós-build do export estático
docs/                  análise, identidade, site e publicação
```

## Como atualizar o conteúdo

- **Produto novo:** adicione um item em `src/data/catalog.ts` com o próximo código (`LING-007`, `3D-001`…). A página, o sitemap e os dados estruturados são gerados sozinhos. Os testes barram código ou slug duplicado.
- **Fotos:** salve em `public/produtos/` como `LING-001-01-capa.jpg` (1200×1200) e liste em `images`. Só use fotos com direito de uso.
- **Preço:** preencha `price` só quando estiver confirmado. Sem preço, o site mostra em quais lojas o produto está à venda ou "Preço sob consulta" e não publica oferta no Google.
- **Links da Shopee e do Mercado Livre:** preencha em `src/data/site.ts` e no `marketplaces` de cada produto. Os botões aparecem automaticamente.
- **Logos:** altere em `tools/brand`, rode `npm install && npm run build && npm run site` dentro dessa pasta.

## Publicação

Veja [`docs/04-publicacao.md`](docs/04-publicacao.md) (GitHub Actions + GitHub Pages + DNS).

## Observação técnica

`scripts/flatten-segment-prefetch.mjs` roda depois do `next build`. O export estático do Next 16.5 grava os arquivos de prefetch em pastas, mas o navegador os pede com nome achatado. O script cria cópias com o nome esperado. Sem ele o site funciona, mas cada link gera um 404 de prefetch.

## Segurança

Não coloque senhas, tokens ou cookies no repositório. O `.env.local` é ignorado pelo Git. Tudo o que começa com `NEXT_PUBLIC_` vai para o navegador.

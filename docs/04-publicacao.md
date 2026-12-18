# IZZALOH — Fase 5: GitHub, CI/CD e publicação

> Status: **publicado em https://yuribertoldi.github.io/izzaloh-site/** (endereço provisório, até o domínio próprio ser registrado).

## Repositório
- **GitHub:** https://github.com/YuriBertoldi/izzaloh-site (público, porque o GitHub Pages gratuito exige repositório público).
- **Custo:** R$ 0. GitHub Actions e GitHub Pages são gratuitos para repositório público.
- **Merge:** só *squash*, e a branch é apagada depois do merge.
- **Dependabot:** abre PRs mensais com atualizações de npm e das Actions.

## Proteção da `main`
| Regra | Valor |
|---|---|
| Alteração na `main` | só por pull request (push direto bloqueado, inclusive para admin) |
| Check obrigatório | **Verificar** (lint, formatação, tipos, testes, build), com a branch atualizada |
| Aprovações exigidas | 0. A aprovação é o próprio merge: com um único mantenedor, o GitHub não permite aprovar o próprio PR |
| Force push / apagar a branch | bloqueados |
| Conversas do PR | precisam estar resolvidas |
| Ambiente `github-pages` | só aceita deploy de branch protegida |

## Pipeline (`.github/workflows/ci.yml`)
```
Pull request  ──► Verificar: npm ci → lint → prettier → typecheck → testes → build
Merge na main ──► Verificar (+ configure-pages e build com o endereço real) ──► Publicar no GitHub Pages
```
- O endereço e a subpasta vêm do `actions/configure-pages`. Quando o domínio próprio for configurado, o build passa a usá-lo sem nenhuma mudança no código.
- Variáveis usadas no build: `NEXT_PUBLIC_SITE_URL` e `NEXT_PUBLIC_BASE_PATH` (veja `.env.example`). Nenhum segredo é necessário.

## Como publicar uma alteração
```powershell
git switch -c ajuste-descricao
# ...editar...
npm run check
git commit -am "descrição da mudança"
git push -u origin ajuste-descricao
gh pr create --fill
```
Quando o check **Verificar** ficar verde, faça o merge do PR no GitHub. A publicação acontece sozinha em cerca de 1 minuto.

## Validação da primeira publicação (18/12/2026)
| Item | Resultado |
|---|---|
| Execução do CI na `main` (push inicial) | ✔ Verificar em 38 s, Publicar em 10 s |
| `/`, `/lingerie/`, `/3d/`, `/produtos/bralette-renda/`, `/contato/` | ✔ 200 |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image.png`, assets da marca | ✔ 200 |
| Página inexistente | ✔ 404 (página personalizada) |
| HTTPS | ✔ certificado do GitHub, `https_enforced: true`. HTTP redireciona para HTTPS |
| Canonical e Open Graph | ✔ apontam para `https://yuribertoldi.github.io/izzaloh-site/...` |

> Enquanto o site estiver em subpasta, o `robots.txt` publicado não vale para buscadores, porque eles só leem o da raiz do domínio. Isso se resolve com o domínio próprio.

## Domínio próprio (próxima fase; nada foi feito ainda)
Depois que o domínio for **registrado com a sua autorização**:
1. **Verificar o domínio** na conta do GitHub (Settings → Pages → *Verified domains*). Isso impede que outra conta "sequestre" o domínio.
2. **Registros DNS propostos** (serão apresentados para aprovação antes de qualquer alteração):

   | Nome | Tipo | Valor |
   |---|---|---|
   | `@` | A | 185.199.108.153 · 185.199.109.153 · 185.199.110.153 · 185.199.111.153 |
   | `@` | AAAA | 2606:50c0:8000::153 · 2606:50c0:8001::153 · 2606:50c0:8002::153 · 2606:50c0:8003::153 |
   | `www` | CNAME | `yuribertoldi.github.io.` |
   | `_github-pages-challenge-YuriBertoldi` | TXT | código gerado pelo GitHub na verificação |
3. Configurar o domínio no Pages: `www.<dominio>.com.br` como principal, com o domínio raiz redirecionando automaticamente.
4. Ativar **Enforce HTTPS** quando o certificado for emitido.
5. Validar resolução DNS, certificado, redirecionamentos e disponibilidade.

## Problemas encontrados
- O primeiro `git push` foi recusado: o token do `gh` não tinha a permissão `workflow`, exigida para enviar `.github/workflows`. O usuário liberou a permissão.

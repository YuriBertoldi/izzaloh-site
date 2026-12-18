# IZZALOH — Fase 5: GitHub, CI/CD e publicação

> Status: **publicado em https://www.izzaloh.com.br/** desde 18/12/2026. O endereço antigo `https://yuribertoldi.github.io/izzaloh-site/` redireciona para ele.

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
- O endereço e a subpasta vêm do `actions/configure-pages`. Com o domínio próprio configurado, o build passou a usá-lo sem nenhuma mudança no código.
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


## Domínio próprio (concluído em 18/12/2026)
`izzaloh.com.br` foi registrado pelo usuário no Registro.br (2 anos, vence em 18/12/2028). Os registros abaixo foram aprovados por ele antes de qualquer alteração.
1. **Domínio verificado** na conta do GitHub (Settings → Pages → *Verified domains*). Isso impede que outra conta "sequestre" o domínio.
2. **Zona DNS** no Registro.br, em *modo avançado* (servidores `a.sec.dns.br` e `b.sec.dns.br`), porque o modo básico não aceita vários registros A, AAAA e TXT:

   | Nome | Tipo | Valor |
   |---|---|---|
   | `@` | A | 185.199.108.153 · 185.199.109.153 · 185.199.110.153 · 185.199.111.153 |
   | `@` | AAAA | 2606:50c0:8000::153 · 2606:50c0:8001::153 · 2606:50c0:8002::153 · 2606:50c0:8003::153 |
   | `www` | CNAME | `yuribertoldi.github.io.` |
   | `_github-pages-challenge-YuriBertoldi` | TXT | código gerado pelo GitHub na verificação |
   | `@` | TXT | `v=spf1 -all` (o domínio não envia e-mail) |
   | `_dmarc` | TXT | `v=DMARC1; p=reject;` |

   O Registro.br criou o domínio com um *MX nulo* (indica que não recebe e-mail). O painel avançado recusa esse registro, então ele ficou de fora. SPF e DMARC continuam impedindo que alguém envie e-mail em nome da marca. Quando houver e-mail da marca, os registros MX do provedor escolhido entram aqui.
3. Domínio do Pages: `www.izzaloh.com.br`, com **Enforce HTTPS** ativo. Certificado Let's Encrypt emitido pelo GitHub, renovado automaticamente.
4. Novo deploy depois de ativar o HTTPS, para canonical, Open Graph e sitemap usarem `https://www.izzaloh.com.br`.

### Validação do domínio (18/12/2026)
| Item | Resultado |
|---|---|
| DNS público (1.1.1.1 e 8.8.8.8) | ✔ A 185.199.108-111.153, `www` CNAME `yuribertoldi.github.io`, TXT de verificação |
| Certificado | ✔ `CN=www.izzaloh.com.br`, Let's Encrypt, válido até 18/03/2027 |
| `http://izzaloh.com.br`, `https://izzaloh.com.br`, `http://www...` | ✔ 301 para `https://www.izzaloh.com.br/` |
| Endereço antigo no `github.io` | ✔ 301 para `https://www.izzaloh.com.br/` |
| Páginas principais, `sitemap.xml`, `robots.txt`, imagem Open Graph | ✔ 200; página inexistente 404 |
| Canonical, Open Graph, JSON-LD, sitemap e robots | ✔ usam `https://www.izzaloh.com.br` |

## Problemas encontrados
- O primeiro `git push` foi recusado: o token do `gh` não tinha a permissão `workflow`, exigida para enviar `.github/workflows`. O usuário liberou a permissão.
- Ao passar a zona para o modo avançado, o domínio ficou "em transição" por cerca de 2 horas antes de a delegação pública mudar.
- O primeiro deploy com o domínio rodou antes de o HTTPS obrigatório ser ativado e gerou links com `http://`. Um novo deploy corrigiu.

# Portfólio — Pedro Luis de Souza Isidoro

Portfólio pessoal em React 19 + TypeScript + Vite 8 + Tailwind CSS 4, com a estética "Blueprint / Monorepo".

## Scripts

Este app faz parte do **personal-monorepo** (pasta `apps/portfolio`). O Yarn 4 e o lockfile ficam na raiz do repositório, e os componentes usados em mais de um app (Button, Tooltip, IconButton) vêm do pacote `@personal/shared`, em `packages/shared`. Instale uma vez na raiz (`yarn`); os outros comandos rodam aqui, na pasta do app. O npm é recusado pelo `preinstall` da raiz. Se o Yarn não estiver ativo na máquina, rode `corepack enable` uma vez.

```bash
yarn             # na raiz do repositório: instala as dependências
yarn dev         # desenvolvimento
yarn typecheck   # checagem de tipos
yarn build       # checagem de tipos + build de produção em dist/
yarn preview     # serve o build localmente
yarn lint        # oxlint
yarn test        # testes (Vitest)
```

O Yarn 4 bloqueia por 24h pacotes recém-publicados (`npmMinimalAgeGate`). Se uma atualização falhar com `YN0016 … quarantined`, use uma versão um pouco mais antiga em vez de desligar essa proteção.

## Onde editar

Todo o texto fica em `src/content/`. Os componentes não guardam texto.

| Arquivo | Conteúdo |
| --- | --- |
| `site.config.ts` | `GITHUB_USER`, e-mail, WhatsApp, LinkedIn, Hobbies e o currículo em PDF (`resume`) |
| `profile.ts` | Nome, título, resumo, ficha técnica |
| `experience.ts` | As 5 entregas na PrimeSet e os itens de stack de cada uma (destaque cruzado) |
| `stack.ts` | Grupos da stack técnica |
| `education.ts` | Formação |
| `sections.ts` | Ids, caminhos (`apps/…`, `packages/…`) e rótulos da navegação |

Também há dados em `index.html` (meta tags, Open Graph e JSON-LD `Person`). Se mudar nome, cargo ou empresa, atualize esse arquivo também.

## Decisões

- Tema claro/escuro: começa pelo tema do sistema e guarda a escolha em `localStorage`. Um script inline evita o flash do tema errado.
- Breakpoints: só `md` (48rem) e `lg` (80rem): narrow < 768 · medium 768–1279 · wide ≥ 1280.
- Tema claro em papel off-white/bege (`#F5F2EB`, superfícies `#FAF8F3`, tinta `#1C1917`). Acento `#0284C7` em bordas, marcadores e foco. Texto em acento no modo claro usa `#0369A1`, para manter o contraste AA.
- Fontes auto-hospedadas via Fontsource, sem requisição ao Google Fonts.
- O telefone não aparece em texto: só o botão do WhatsApp.
- Currículo oficial: `public/Profile.pdf`, cópia de `Downloads/Profile.pdf` (exportação do LinkedIn). Os botões "Baixar currículo" (Hero, Contato e rodapé) baixam esse arquivo com o nome `Pedro-Isidoro-Curriculo.pdf`. Para atualizar, substitua `public/Profile.pdf`. A página não tem mais estilo de impressão próprio.
- Atenção: o PDF contém o telefone em texto. Publicá-lo expõe o número, que a página em si não mostra.

# personal-monorepo

Os três sites pessoais de Pedro Isidoro num só repositório, com os componentes de interface em comum num pacote compartilhado.

```
apps/
  portfolio/   # portfólio (React + Vite + Tailwind 4)
  hobbies/     # hobbies: academia, cinema, leitura, música, moda
  recipes/     # caderno de receitas
packages/
  shared/      # @personal/shared: componentes shadcn/ui, hooks e utilitários usados em 2 ou 3 apps
```

## Ferramentas

- **Gerenciador:** Yarn 4 workspaces (`packageManager: yarn@4.18.1`, `nodeLinker: node-modules`). O npm é recusado pelo `preinstall` (`scripts/use-yarn.cjs`). Se o Yarn não estiver ativo, rode `corepack enable` uma vez.
- **Lockfile:** um só `yarn.lock`, na raiz.
- **Node:** 24.x (`engines` na raiz e em cada app).
- **O que não é usado:** Nx, Turborepo ou outro orquestrador. Os scripts da raiz só repassam para os workspaces.

## Comandos

```bash
yarn                 # instala tudo (rode na raiz)
yarn dev:portfolio   # ou dev:hobbies / dev:recipes
yarn typecheck       # typecheck em todos os workspaces
yarn lint            # oxlint em todos os workspaces
yarn build           # build de produção dos três apps
yarn test            # testes (Vitest) em todos os workspaces
```

Cada app também roda sozinho, na própria pasta: `cd apps/hobbies && yarn dev | yarn typecheck | yarn lint | yarn test | yarn build`.

## Testes

Vitest com jsdom e Testing Library, em cada app e no `@personal/shared`. Os arquivos ficam ao lado do código (`*.test.ts(x)`); `yarn test:watch` roda em modo observação.

- **shared:** `cn`, looks do Button, tooltip do IconButton, Empty, PathTabs, `useTheme` e o foco dos dialogs (abre no `data-autofocus`, volta para quem abriu).
- **portfolio:** regras de conteúdo (Node.js e Salesforce só como estudo, sem Nx/Turborepo/Redux), links de produção, JSON-LD do `index.html`, prints existentes em `public/`, destaque cruzado entre experiência e stack, cópia do e-mail, dialog do currículo e dialog de telas.
- **hobbies:** busca sem acentos, situação e datas dos livros, looks e enquadramento das fotos, filmes, rotas das gavetas (filtro no caminho, filtro inválido, 404), links antigos com `#`, faixa de novidades e o diário com o mesmo filme registrado duas vezes. A sincronização (`scripts/sync`) tem testes próprios, em Node e com fixtures sintéticas: leitura do RSS, mesclagem idempotente, 304, XML quebrado, tempo limite e 5xx, `schemaVersion`, filtro de privacidade, token fora das mensagens, remoções e fotos com problema.
- **recipes:** busca por título e ingrediente, integridade das receitas (slugs, categorias, fotos), lista de ingredientes salva no navegador, rotas (categoria, receita aberta, 404) e links antigos com `?categoria=` e `#receita/`.

O setup comum (`@personal/shared/test/setup`) carrega os matchers do jest-dom, limpa o DOM e o `localStorage` entre testes e supre as APIs que o jsdom não tem. Os testes de cada app são checados pelo `tsconfig.test.json`, que entra no `yarn typecheck`.

## @personal/shared

Pacote só de código-fonte, sem build: o Vite de cada app compila os arquivos direto.

### Imports

São por arquivo, então nada entra no bundle de quem não usa:

```ts
import { Button } from '@personal/shared/components/button'
import { IconButton } from '@personal/shared/components/icon-button'
import { useTheme } from '@personal/shared/hooks/use-theme'
```

### Componentes

| Componente | Usado em |
|---|---|
| Button, Tooltip, IconButton, Dialog, `useTheme`, `useDialogFocus`, `cn`, setup dos testes | os três apps |
| Input, Label, Empty, PathTabs | hobbies e recipes |

### Visual

O visual vem por props:
- `<UIProvider look="square">` no portfólio e `<UIProvider look="rounded">` em hobbies e receitas definem o estilo do app;
- cada componente aceita `look` e `className` para mudar caso a caso;
- há props específicas: `variant` e `size` no Button, `tooltipSide` e `tooltipWhenDisabled` no IconButton, `align` no Empty e `gutter` no PathTabs.

As cores saem dos tokens de tema que cada app define com o mesmo nome (`bg`, `surface`, `ink`, `line`, `accent`...).

### Estilos

Cada app importa `@personal/shared/styles.css` no seu CSS. Esse arquivo:
- registra o pacote como fonte do Tailwind;
- traz o `.scrim` dos modais;
- traz as animações `ui-fade-in` e `ui-fade-out`.

### O que fica no app

Componentes usados por um único app continuam nele:
- portfolio: Badge, Sonner e Tabs (no dialog de telas dos projetos, com carrossel Swiper);
- hobbies: Sheet, Toggle e NativeSelect;
- recipes: Kbd.

## Deploy (Vercel)

Um projeto da Vercel por app, todos ligados a este repositório:

| Projeto | Root Directory |
|---|---|
| portfólio | `apps/portfolio` |
| hobbies | `apps/hobbies` |
| receitas | `apps/recipes` |

Configuração de cada projeto:
- **Build:**
  - Framework Vite;
  - build `yarn build`;
  - output `dist`;
  - Node.js 24.x.
- **Root Directory:**
  - deixar ligado "Include files outside the root directory", porque o app usa `packages/shared`;
  - opcional: "Skip deployments when there are no changes".
- **Variável de ambiente:** `ENABLE_EXPERIMENTAL_COREPACK=1`, para usar a versão do Yarn do `packageManager`.

O `vercel.json` de hobbies e recipes entrega o `index.html` para qualquer rota.

## Sincronização dos hobbies

O workflow `.github/workflows/sync-hobbies.yml` atualiza os dados do app de hobbies a partir do Letterboxd, do BYOS e do BYOL, todo dia e pelo botão "Run workflow", sempre por PR no branch `bot/sync-hobbies` (nunca direto na `main`). Detalhes, configuração e regras de privacidade no README de `apps/hobbies`.

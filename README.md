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
```

Cada app também roda sozinho, na própria pasta: `cd apps/hobbies && yarn dev | yarn typecheck | yarn lint | yarn build`.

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
| Button, Tooltip, IconButton, Dialog, `useTheme`, `useDialogFocus`, `cn` | os três apps |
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

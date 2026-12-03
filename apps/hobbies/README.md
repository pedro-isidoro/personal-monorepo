# My Hobbies

Página pessoal com os meus hobbies: academia, filmes e séries, leitura, música e moda, mais um caderno de receitas como área extra.

> O visual anterior (styled-components, sliders e páginas separadas) está preservado na branch `old-version`.

## Como funciona

- **Grid Bento assimétrico.** Cada bloco abre a gaveta do hobby, que tem o próprio endereço.
- **Gavetas e modais** usam o `<dialog>` nativo:
  - o foco fica preso dentro e volta para quem abriu;
  - Esc fecha só a camada de cima;
  - o fundo fica inerte.
- **Rotas:** cada gaveta tem um caminho (`/academia`, `/cinema`, `/leitura`, `/musica`, `/moda`, `/receitas`), então dá para compartilhar o link, e o botão "voltar" fecha a gaveta.
- **Filtro principal no endereço:** em Cinema, Leitura e Moda, o filtro principal fica em abas com caminho próprio (`/cinema/series`, `/leitura/lidos`, `/moda/dia-a-dia`). Busca, gênero, ordem e o filtro do diário ficam só na tela.
- **Links antigos:** `/#cinema` e os outros hashes viram o caminho novo ao abrir a página. Endereços que não existem mostram uma página 404, e o `vercel.json` entrega o `index.html` para qualquer caminho.
- **Temas:** claro e escuro, com a escolha salva no navegador.
- **Movimento reduzido:** respeita `prefers-reduced-motion`.

## Stack

React 19, TypeScript, Vite, React Router, Tailwind CSS 4, lucide-react, Bricolage Grotesque e Inter (via Fontsource). Lint com oxlint; testes com Vitest e Testing Library.

## Comandos

Este app faz parte do **personal-monorepo** (pasta `apps/hobbies`). O Yarn 4 e o lockfile ficam na raiz do repositório, e os componentes usados em mais de um app (Button, Tooltip, IconButton, Dialog, Input, Empty, abas de filtro) vêm do pacote `@personal/shared`, em `packages/shared`. Instale uma vez na raiz (`yarn`); os outros comandos rodam aqui, na pasta do app. O npm é recusado pelo `preinstall` da raiz. Se o Yarn não estiver ativo na máquina, rode `corepack enable` uma vez.

```bash
yarn            # na raiz do repositório: instala as dependências
yarn dev        # servidor local em http://localhost:3000
yarn typecheck  # checagem de tipos
yarn lint       # oxlint
yarn test       # testes (Vitest)
yarn build      # typecheck + build de produção em dist/
yarn preview    # serve o build em http://localhost:3000
```

## Onde editar o conteúdo

Todo o conteúdo fica em `src/data`. Os componentes só leem esses arquivos.

| Arquivo | O que tem |
|---|---|
| `hobbies.ts` | Os 5 hobbies: número, título, frase do bloco, texto da gaveta e imagem |
| `movies.json` | Filmes, animações e séries: título, ano, tipo e ID no TMDB. Campos opcionais: `director`, `genres` e `note` (impressão pessoal) |
| `books.json` | Livros exportados do BYOL: autor, série, editora, páginas, gêneros, nota, formatos e status |
| `letterboxd.ts` | Perfil no Letterboxd: números, bio, favoritos e listas |
| `letterboxd-diary.json` | Diário recente (RSS público): nota, revisto, curtido, resenha e pôster |
| `wardrobe.json` | Exportado do BYOS: looks, peças com foto e enquadramento, acessórios e perfumes |
| `music.ts` | O que pratico e a lista de faixas do player (`tracks`) |
| `fashion.ts` | Textos da seção de moda (frentes de estudo e recursos do BYOS) |
| `site.ts` | Nome, texto de abertura, links e o caderno de receitas |
| `types.ts` | Os tipos de todos os dados acima |

### Letterboxd

A seção de cinema não faz chamada de API em tempo de execução: tudo é arquivo local.

- **Números do perfil, bio e listas** ficam em `letterboxd.ts`. São os do perfil em 02/12/2026; atualize à mão.
- **Favoritos:** os pôsteres foram recortados de uma captura do próprio perfil e estão em `public/images/films/fav-*.webp`.
- **Diário:** vem do RSS público (`https://letterboxd.com/pedro_isidoro/rss/`), com as últimas 50 entradas, nota, revisto, curtido e a resenha como foi escrita. Os pôsteres ficam em `public/images/films/<slug>.webp` (300×450). Resenhas marcadas com spoiler ficam atrás de "Mostrar resenha".

Para atualizar o diário, baixe o RSS de novo, gere `letterboxd-diary.json` no formato de `DiaryEntry` (`src/data/types.ts`) e salve os pôsteres novos.

### Arquivo do TMDB

A lista antiga (filmes, animações e séries) continua no fim da gaveta de cinema. Ela foi montada a partir das minhas três listas públicas no TMDB ("Top Filmes", "Top Animações" e "Top Séries"), com título, ano e ID.

Para registrar uma impressão, adicione `note` ao item:

```json
{ "id": "movie-603", "kind": "filme", "title": "Matrix", "year": 1999, "tmdbId": 603, "listOrder": 54,
  "director": "Lana e Lilly Wachowski", "note": "Minha impressão aqui." }
```

### Livros (BYOL)

`books.json` e as capas em `public/images/books/` foram exportados do banco do BYOL em 02/12/2026, só com os itens do tipo **Livro**; mangás e webtoons ficam de fora.

As capas foram redimensionadas para 360×540 em WebP. Para atualizar:

1. Leia `LibraryItems` e `LibraryItemFormats` do banco do BYOL (`data/jarvislibrary.db`), filtrando `Kind = 'Book'`.
2. Gere os objetos no formato de `Book` em `src/data/types.ts`.
3. Converta as capas de `data/uploads/` para `public/images/books/<id>.webp`.

Os rótulos em português (status, formatos e gêneros) estão em `src/lib/books.ts`, iguais aos do BYOL.

### Música

Ainda não há faixas. Para publicar uma, coloque o arquivo em `public/audio/` e adicione um item em `tracks`:

```ts
{ title: 'Nome da faixa', src: '/audio/nome-da-faixa.mp3', role: 'Baixo e mixagem' }
```

O player aparece sozinho quando a lista não está vazia.

### Moda (BYOS)

`wardrobe.json` e as fotos em `public/images/wardrobe/` foram exportados do banco do BYOS (`data/jarvisstyle.db`) em 02/12/2026:

- **Looks:** só os não excluídos, com nome, estilo, ocasião, avaliação, número de usos, perfume e peças.
- **Acessórios:** todos os disponíveis.
- **Perfumes:** só os que estão como "Tenho".

As fotos mantêm o enquadramento do BYOS (ponto focal e zoom, ou "contain"), aplicado por `framingStyle` em `src/lib/wardrobe.ts`.

As observações e as datas de uso dos looks **não** foram exportadas. Quatro looks cujo nome cita religião ou outra pessoa ficaram fora do export, assim como as peças que só eles usavam: como o repositório é público, mantê-los no JSON os deixaria visíveis mesmo escondidos na tela. Para esconder um look sem apagá-lo, use `"hidden": true`.

## Estrutura

```text
src/
├── data/            # conteúdo (JSON e TS) e tipos
├── lib/             # rótulos e utilitários (livros, telas, busca)
├── app/             # rotas, roteador, moldura (AppShell), 404 e conversão de links antigos
├── pages/           # página inicial com a gaveta aberta por cima
├── hooks/           # tema
├── components/
│   ├── bento/       # grid principal e faixa de receitas
│   ├── panels/      # conteúdo de cada gaveta (cinema, leitura, música...)
│   ├── layout/      # cabeçalho, abertura e rodapé
│   └── ui/          # PanelShell, Sheet, controles de filtro (o resto vem de @personal/shared)
└── styles/index.css # tokens de cor, tema escuro e animações
```

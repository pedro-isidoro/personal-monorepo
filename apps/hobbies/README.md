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
yarn sync       # sincroniza Letterboxd, BYOS e BYOL (veja "Sincronização")
```

## Onde editar o conteúdo

Todo o conteúdo fica em `src/data`. Os componentes só leem esses arquivos.

| Arquivo | O que tem |
|---|---|
| `hobbies.ts` | Os 5 hobbies: número, título, frase do bloco, texto da gaveta e imagem |
| `movies.json` | Filmes, animações e séries: título, ano, tipo e ID no TMDB. Campos opcionais: `director`, `genres` e `note` (impressão pessoal) |
| `books.json` | Livros do BYOL (sincronizados): autor, série, editora, páginas, gêneros, nota, formatos e status |
| `letterboxd.ts` | Perfil no Letterboxd: números, bio, favoritos e listas |
| `letterboxd-diary.json` | Diário (RSS público, sincronizado): todo o histórico por GUID, com nota, revisto, curtido, resenha e pôster |
| `wardrobe.json` | Do BYOS (sincronizado): looks (do último uso para o mais antigo), peças com foto e enquadramento, acessórios e perfumes |
| `looks.ts` | Quantos looks o site mostra (`LOOK_LIMIT`, 12) |
| `activity.json` | Novidades da página inicial, geradas pela sincronização |
| `sync-state.json` | Quando os dados de cada fonte mudaram pela última vez |
| `sync-cache.json` | Uso interno da sincronização: versão de cada foto e looks excluídos (não entra no site) |
| `music.ts` | O que pratico e a lista de faixas do player (`tracks`) |
| `fashion.ts` | Textos da seção de moda (frentes de estudo e recursos do BYOS) |
| `site.ts` | Nome, texto de abertura, links e o caderno de receitas |
| `types.ts` | Os tipos de todos os dados acima |

### Letterboxd

A seção de cinema não faz chamada de API em tempo de execução: tudo é arquivo local.

- **Números do perfil, bio e listas** ficam em `letterboxd.ts`. São os do perfil em 02/12/2026; atualize à mão.
- **Favoritos:** os pôsteres foram recortados de uma captura do próprio perfil e estão em `public/images/films/fav-*.webp`.
- **Diário:** vem do RSS público (`https://letterboxd.com/pedro_isidoro/rss/`), com nota, revisto, curtido e a resenha como foi escrita. O RSS só traz as ~50 últimas entradas; a sincronização acumula todo o histórico em `letterboxd-diary.json`, identificado pelo GUID de cada entrada (as anteriores a ele ficam como `legacy:<slug>:<data>`), e o site mostra as 50 mais recentes. Os pôsteres ficam em `public/images/films/<slug>.webp` (300×450). Resenhas marcadas com spoiler ficam atrás de "Mostrar resenha".

### Arquivo do TMDB

A lista antiga (filmes, animações e séries) continua no fim da gaveta de cinema. Ela foi montada a partir das minhas três listas públicas no TMDB ("Top Filmes", "Top Animações" e "Top Séries"), com título, ano e ID.

Para registrar uma impressão, adicione `note` ao item:

```json
{ "id": "movie-603", "kind": "filme", "title": "Matrix", "year": 1999, "tmdbId": 603, "listOrder": 54,
  "director": "Lana e Lilly Wachowski", "note": "Minha impressão aqui." }
```

### Livros (BYOL)

`books.json` e as capas em `public/images/books/` (360×540, WebP) vêm do feed do BYOL, só com os itens do tipo **Livro**; mangás e webtoons ficam de fora. A primeira versão foi exportada à mão em 02/12/2026; a sincronização adota esses livros pelo título e autor, sem trocar ids nem capas.

Os rótulos em português (status, formatos e gêneros) estão em `src/lib/books.ts`, iguais aos do BYOL.

### Música

Ainda não há faixas. Para publicar uma, coloque o arquivo em `public/audio/` e adicione um item em `tracks`:

```ts
{ title: 'Nome da faixa', src: '/audio/nome-da-faixa.mp3', role: 'Baixo e mixagem' }
```

O player aparece sozinho quando a lista não está vazia.

### Moda (BYOS)

`wardrobe.json` e as fotos em `public/images/wardrobe/` vêm do feed do BYOS (a primeira versão foi exportada à mão em 02/12/2026):

- **Looks:** só os **12 usados mais recentemente**, pelo diário do BYOS (do último uso para o mais antigo; looks sem uso e na lixeira ficam de fora), com nome, estilo, ocasião, avaliação, número de usos, perfume e peças. Looks com o mesmo nome e as mesmas peças viram um só, somando os usos, e ocupam um lugar. O limite (`LOOK_LIMIT`, em `src/data/looks.ts`) vale no feed do BYOS, na sincronização e na tela; as abas de ocasião e os contadores contam só esses looks.
- **Peças:** as dos looks publicados e os acessórios disponíveis.
- **Perfumes:** só os que estão como "Tenho" e disponíveis.

As fotos mantêm o enquadramento do BYOS (ponto focal e zoom, ou "contain"), aplicado por `framingStyle` em `src/lib/wardrobe.ts`.

As observações e o histórico de uso dos looks **não** saem do BYOS: só a data do último uso de cada look do feed, que a sincronização usa para escolher e ordenar os looks e não grava. Quatro looks cujo nome cita religião ou outra pessoa ficaram fora da exportação manual, assim como as peças que só eles usavam: como o repositório é público, mantê-los no JSON os deixaria visíveis mesmo escondidos na tela. A sincronização preserva isso (veja "Privacidade" abaixo). Para esconder um look sem apagá-lo, use `"hidden": true`; a sincronização mantém a marca.

## Sincronização

`scripts/sync` atualiza o diário do Letterboxd, os livros do BYOL e o guarda-roupa do BYOS, sem chamada de API em tempo de execução: o site continua lendo só arquivos locais.

```bash
yarn sync                        # as três fontes
yarn sync --source=letterboxd    # uma fonte (pode repetir, ou separar por vírgula)
yarn sync --dry-run              # busca e mostra o que mudaria, sem gravar nada
```

- **Fontes:** o RSS público do Letterboxd e os feeds `GET /api/v1/feed/hobbies` do BYOS e do BYOL (somente leitura, desligados por padrão, com token; contrato em `docs/api-contracts.md` de cada um). Ambiente: `BYOS_API_URL`, `BYOS_FEED_TOKEN`, `BYOL_API_URL`, `BYOL_FEED_TOKEN`; sem a URL ou o token, a fonte é pulada. Os tokens vêm só do ambiente.
- **Automática e manual:** o workflow `.github/workflows/sync-hobbies.yml` roda todo dia e pelo botão "Run workflow" (com escolha da fonte e modo de teste). Ele nunca grava na `main`: roda os testes, o typecheck e o build com os dados novos e abre (ou atualiza) um PR no branch `bot/sync-hobbies`, com o relatório do que mudou.
- **Idempotente:** cada item tem uma identidade estável (GUID do RSS ou id do BYOS/BYOL, em `sourceId`), e o JSON sai sempre na mesma ordem e formato. Rodar de novo sem novidades não muda nenhum byte, então não abre PR.
- **Falhas:** cada fonte roda isolada, com tempo limite de 60 s e 2 novas tentativas (rede, 429 e 5xx). Uma fonte fora do ar, um XML quebrado ou um feed com outra `schemaVersion` deixam os dados anteriores daquela fonte como estão; as outras seguem. Um feed que apagaria mais da metade do que está publicado é recusado.
- **Fotos:** só as que faltam ou mudaram de versão são baixadas e convertidas para WebP; uma foto com problema fica de fora sem travar o resto. O token só vai para a própria API (caminhos do feed), e os pôsteres só vêm do CDN do Letterboxd.
- **Novidades:** filme novo no diário, look ou peça nova, livro iniciado ou concluído viram itens em `activity.json` (só título e data), mostrados na faixa "Novidades" da página inicial. Itens que já existiam antes da última atualização não viram novidade.

### Privacidade

O repositório é público, então tudo passa por um filtro antes de ser gravado:

- só os campos listados em `scripts/sync/privacy.ts` podem ser gravados; um campo a mais interrompe a fonte;
- o BYOS e o BYOL já não enviam observações, histórico de uso, diário de leitura, sugestões, clima ou local (do BYOS sai só a data do último uso de cada look do feed, que não é gravada);
- nomes com e-mail, telefone ou link, ou com um termo de `HOBBIES_HIDE_TERMS` (secret do GitHub, separado por vírgula, nunca escrito no repositório), não são gravados: um look assim fica fora do JSON, e as peças que só ele usa também;
- na primeira sincronização, os looks que já existiam no BYOS mas não estavam no site (os quatro tirados da exportação manual) entram numa lista de exclusão em `sync-cache.json`, só com o id do BYOS, e continuam fora;
- o PR é a revisão final: confira nomes e fotos novas antes do merge.

## Estrutura

```text
scripts/sync/        # sincronização (Letterboxd, BYOS, BYOL), com testes e fixtures sintéticas
src/
├── data/            # conteúdo (JSON e TS) e tipos
├── lib/             # rótulos e utilitários (livros, telas, busca)
├── app/             # rotas, roteador, moldura (AppShell), 404 e conversão de links antigos
├── pages/           # página inicial com a gaveta aberta por cima
├── hooks/           # tema
├── components/
│   ├── bento/       # grid principal, faixa de receitas e faixa de novidades
│   ├── panels/      # conteúdo de cada gaveta (cinema, leitura, música...)
│   ├── layout/      # cabeçalho, abertura e rodapé
│   └── ui/          # PanelShell, Sheet, controles de filtro (o resto vem de @personal/shared)
└── styles/index.css # tokens de cor, tema escuro e animações
```

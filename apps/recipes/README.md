# Minhas Receitas

Meu caderno de receitas: pães, bolos, doces, molhos e recheios, com busca por nome ou ingrediente e um modo de leitura pensado para usar na cozinha.

> O visual anterior (React Router, Swiper e páginas por categoria) está preservado na branch `old-version`.

## Como funciona

- **Busca** por título ou ingrediente, sem diferenciar acentos ("acucar" encontra "açúcar"). Com várias palavras, todas precisam aparecer. O card mostra quais ingredientes bateram. Atalho: `/` leva ao campo de busca.
- **Categorias em abas**, com a contagem de cada uma já considerando a busca. Cada categoria tem o próprio endereço (`/bolos`), e o "voltar" do navegador desfaz a troca. A busca fica só na tela.
- **Link compartilhável:** a receita aberta tem endereço próprio (`/receitas/pao-brioche`); aberta a partir de uma categoria, a lista de trás continua filtrada (`/bolos/receitas/bolo-de-chocolate`).
- **Receita aberta** num painel (`<dialog>` nativo):
  - em tela cheia no celular e centralizado no desktop;
  - **Esc**, o "voltar" do navegador e o botão de fechar fecham o painel, e o foco volta para o card de onde a receita foi aberta.
- **Na hora de cozinhar:**
  - **ingredientes e passos marcáveis**, com progresso; as marcações ficam salvas no navegador, por receita;
  - **"Manter tela ligada"** (Screen Wake Lock), só nos navegadores que suportam;
  - **atalhos** para Ingredientes e Modo de preparo no celular;
  - **navegação** entre a receita anterior e a próxima (dentro do filtro atual) e para as outras receitas da mesma categoria.
- **Temas** claro e escuro, com a escolha salva no navegador. A página respeita `prefers-reduced-motion`.
- **Links antigos:** `?categoria=bolos` e `#receita/pao-brioche` são convertidos para os caminhos novos ao abrir a página. Endereços que não existem mostram uma página 404.
- **Hospedagem:** como as rotas são caminhos reais, o `vercel.json` entrega o `index.html` para qualquer endereço.

## Stack

React 19, TypeScript, Vite, React Router, Tailwind CSS 4, lucide-react, Fraunces e Inter (via Fontsource). Lint com oxlint; testes com Vitest e Testing Library.

## Comandos

Este app faz parte do **personal-monorepo** (pasta `apps/recipes`). O Yarn 4 e o lockfile ficam na raiz do repositório, e os componentes usados em mais de um app (Button, Tooltip, IconButton, Dialog, Input, Empty, abas de categoria) vêm do pacote `@personal/shared`, em `packages/shared`. Instale uma vez na raiz (`yarn`); os outros comandos rodam aqui, na pasta do app. O npm é recusado pelo `preinstall` da raiz. Se o Yarn não estiver ativo na máquina, rode `corepack enable` uma vez.

```bash
yarn            # na raiz do repositório: instala as dependências
yarn dev        # servidor local em http://localhost:3000
yarn typecheck  # checagem de tipos
yarn lint       # oxlint
yarn test       # testes (Vitest)
yarn build      # typecheck + build de produção em dist/
yarn preview    # serve o build em http://localhost:3000
```

## Onde editar as receitas

Tudo fica em `src/data`. Os componentes só leem esses arquivos.

| Arquivo | O que tem |
|---|---|
| `recipes/paes.ts`, `bolos.ts`, `doces.ts`, `molhos.ts`, `recheios.ts`, `salgados.ts` | As receitas de cada categoria |
| `recipes/index.ts` | Junta as categorias, na ordem em que aparecem |
| `categories.ts` | Nome e ordem das categorias (filtros) |
| `site.ts` | Texto de abertura, "Sobre mim" e links |
| `types.ts` | O formato de uma receita |

### Adicionar uma receita

1. Salve a foto em `public/images/recipes/<slug>.webp`. As atuais têm até 1000 px no lado maior.
2. Adicione um objeto no arquivo da categoria:

```ts
{
  slug: 'coxinha',                       // vira /receitas/coxinha
  title: 'Coxinha',
  category: 'salgados',
  image: { src: '/images/recipes/coxinha.webp', alt: 'Descreva a foto' },
  ingredients: [
    {
      title: 'Massa',                    // opcional; omita se a receita for de uma parte só
      items: [
        { qty: '2 xícaras', item: 'de farinha de trigo' },
        { item: 'Sal', note: 'a gosto' },
      ],
    },
  ],
  steps: ['Primeiro passo.', 'Segundo passo.'],
  tips: ['Opcional: dicas e variações.'],
  pending: ['Opcional: o que ainda falta anotar.'],
}
```

- `qty` aparece em destaque e é escrita exatamente como na receita. Lidos juntos, `qty` e `item` formam a frase: "2 xícaras de farinha de trigo".
- `image.position` (opcional) ajusta o enquadramento no card, por exemplo `'center top'`.

## O que mudou no conteúdo ao migrar

As 17 receitas do site anterior foram transcritas com **as mesmas medidas, temperaturas e tempos**. Nada foi inventado: tempos de preparo, rendimentos e calorias só aparecem quando a receita original já trazia.

- **Grafia:** foram corrigidos erros de digitação e acentos ("Hetchup", "Spray desinformante", "pré-aquecelo"…), e o modo de preparo foi dividido em passos numerados onde havia quebras de linha.
- **Títulos:**
  - o Molho Ranch aparecia com o título "Molho Cheddar";
  - "Carolina Reacheada" virou "Carolina Recheada".
- **Grupos de ingredientes** (Massa, Recheio, Base…) foram criados só onde o próprio modo de preparo nomeia as partes: Pão de Hambúrguer, Torta de Maçã, Torta de Frutas Vermelhas, Torta do Pica-Pau, Molho Branco e Ninho com Morango.
- **Textos alternativos:** as fotos ganharam descrições próprias (antes, todas diziam "Imagem do pão Briche").

### Pendências para revisar

- **Salgados:** a categoria existe, mas está vazia; o site anterior nunca teve receitas nela.
- **Carolina Recheada:** o tempo de forno não foi anotado (no original estava "por x minutos").
- **Molho Branco:** a receita reserva 1/2 xícara da água do cozimento, mas não diz em que passo ela entra. O macarrão é citado no preparo, mas não está na lista de ingredientes.
- **Ingredientes só citados no preparo:**
  - o ovo batido e a manteiga derretida para pincelar o Pão de Hambúrguer;
  - a gema da Torta de Maçã;
  - o chocolate da cobertura da Carolina.
- **Torta do Pica-Pau:** a foto é uma montagem com a embalagem do produto e um quadro do desenho. Vale trocar por uma foto da torta pronta.

## Estrutura

```text
src/
├── data/            # receitas (um arquivo por categoria), categorias, textos e tipos
├── lib/             # busca e formatação de ingredientes
├── app/             # rotas, roteador, moldura (AppShell), 404 e conversão de links antigos
├── pages/           # lista de receitas com a receita aberta por cima
├── hooks/           # tema, checklist e "manter tela ligada"
├── components/
│   ├── browse/      # busca, cards e estado vazio
│   ├── recipe/      # receita aberta (ingredientes, preparo, navegação)
│   ├── layout/      # cabeçalho, "Sobre mim" e rodapé
│   └── ui/          # Kbd (o resto vem de @personal/shared)
└── styles/index.css # tokens de cor, tema escuro e animações
```

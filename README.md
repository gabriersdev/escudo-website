# Escudo Website

Site oficial e portal de artigos do **Projeto Escudo** ([escudo.sabara.app.br](https://escudo.sabara.app.br)), desenvolvido com Next.js (App Router) e MDX para educação e conscientização em segurança cibernética.

O layout é uma adaptação do tema [Journal](https://journal.ghost.io/) (Ghost), utilizando como referência inicial [ghost-theme-journal](https://github.com/marykuo/ghost-theme-journal).

## Funcionalidades

- **Artigos em MDX (`app/posts/`):** leitura e compilação de posts com *frontmatter* via `gray-matter` e `next-mdx-remote`, tabelas responsivas, bloco padronizado de referências (`**Fontes:**`), navegação entre post anterior/próximo e botão de compartilhamento (Web Share API com fallback para área de transferência).
- **Componentes customizados em MDX:** galeria responsiva `ImageGrid` com visualização expandida em `<dialog>` nativo (`ImageLightbox`) e renderização agendada `TemporaryDisplay`.
- **Navegação editorial completa:** páginas de listagem inicial com destaque, leitura (`/[slug]`), tópicos (`/topic/[topic-name]`), autores (`/authors` e `/author/[slug]`), coleção (`/collection`), galeria visual (`/gallery`), sobre (`/about`) e privacidade (`/privacy`).
- **Busca em tempo real:** modal de pesquisa baseado em `<dialog>` com filtragem por título, descrição e tópico, além de sugestões rápidas de tópicos.
- **Newsletter segura:** fluxos de inscrição (`/subscribe`, `POST /api/newsletter`) e cancelamento (`/unsubscribe`, `POST /api/unsubscribe`) com validação de e-mail, campo *honeypot* e validação de transação criptografada em AES-256-CBC.
- **SEO e sindicação automáticos:** geração dinâmica de RSS 2.0 (`/rss.xml`), `sitemap.xml` (`app/sitemap.ts`), `robots.txt` (`app/robots.ts`) e metadados Open Graph.
- **Otimização local de mídia remota:** script de desenvolvimento (`npm run download:images`) para baixar imagens referenciadas em `ImageGrid` para `public/image-grid/`.

## Tecnologias

- **Core:** Next.js 16 (App Router), React 19, TypeScript 5
- **Conteúdo:** `@next/mdx`, `@mdx-js/loader`, `next-mdx-remote`, `gray-matter`, `remark`, `remark-html`
- **Estilização e UI:** Tailwind CSS 4, `lucide-react`, `moment`, estilização dedicada para MDX em `style/markdown.css`
- **Qualidade e versionamento:** ESLint 10 (`eslint-config-next`), Husky 9 e Commitlint (`@commitlint/config-conventional`)

## Pré-requisitos e configuração

- Node.js (especificado em `package.json`: `^26.13`) e npm

1. Instale as dependências:

```bash
npm install
```

2. Crie o arquivo `.env` (ou `.env.local`) a partir de `.env.example`:

```bash
cp .env.example .env
```

3. Preencha as variáveis de ambiente:

| Variável | Finalidade |
| --- | --- |
| `NEWSLETTER_ENDPOINT` | Endpoint externo de destino para inscrição na newsletter. |
| `UNSUBSCRIBE_NEWSLETTER_ENDPOINT` | Endpoint externo de destino para cancelamento de inscrição. |
| `HASH_VALIDATION_TRANSACTION` | Chave privada utilizada no servidor para descriptografar o token da transação. |
| `NEXT_PUBLIC_HASH_VALIDATION_TRANSACTION` | Token público criptografado enviado pelo front-end nas requisições da newsletter. |
| `DECRYPTED_KEY` | Frase/valor esperado após a descriptografia do token de validação. |

Para gerar novas chaves criptográficas para o fluxo da newsletter, execute:

```bash
node scripts/generate-newsletter-keys.mjs
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento em `http://localhost:3000`. |
| `npm run build` | Gera o build de produção (`next build`). |
| `npm run start` | Inicia o servidor de produção (`next start`). |
| `npm run lint` | Executa a verificação de lint com ESLint. |
| `npm run download:images` | Baixa imagens remotas de `ImageGrid` nos arquivos MDX para `public/image-grid/`. |
| `npm run sync:version` | Sincroniza a versão do `package.json` com a branch principal via `scripts/sync-version.js`. |
| `npm run update` | Atualiza dependências e cria commit de build. |
| `npm run upgrade:deps` | Verifica atualizações de pacotes interativamente (`npm-check-updates`) e reinstala. |

## Estrutura do projeto

```text
escudo-website/
├── app/
│   ├── api/                 # Route Handlers de newsletter e unsubscribe
│   ├── author/[slug]/       # Página individual por autor
│   ├── authors/             # Diretório de autores
│   ├── collection/          # Listagem de coleções
│   ├── gallery/             # Galeria de publicações visuais
│   ├── posts/               # Artigos em formato .mdx
│   ├── rss.xml/             # Feed RSS 2.0 dinâmico
│   ├── topic/[topic-name]/  # Listagem por tópico
│   └── [slug]/              # Renderização dinâmica de artigos
├── components/              # Componentes React e registro de componentes MDX
├── docs/                    # Documentação técnica e governança do repositório
├── libs/                    # Leitura de MDX, autores e galeria
├── public/                  # Ativos estáticos e cache local de image-grid/
├── resources/               # Configurações globais, dicionário i18n, galeria e páginas .md
├── scripts/                 # Utilitários de mídia, chaves da newsletter e versão
└── style/                   # Folhas de estilo globais e formatação de Markdown
```

## Documentação

- [Arquitetura](./docs/ARCHITECTURE.md)
- [Regras de negócio](./docs/BUSINESS-RULES.md)
- [Diretrizes de código](./docs/CODING-GUIDELINES.md)
- [Regras de commit](./docs/COMMIT-RULES.md)
- [Versionamento automático](./docs/AUTOMATIC-VERSIONING.md)
- [Changelog](./docs/CHANGELOG.md)

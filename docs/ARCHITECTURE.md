# Arquitetura do Journal

O projeto utiliza Next.js com App Router. Os conteúdos das matérias são escritos em formato MDX e processados em Server Components.

## Fluxo de Renderização MDX
1. Os arquivos de conteúdo (matérias) são armazenados em `app/posts/` com a extensão `.mdx`.
2. O utilitário `libs/mdx.ts` utiliza o pacote `gray-matter` para extrair os meta-dados (*Frontmatter*) e o corpo do texto de cada arquivo.
3. **Interceptação Pre-AST**: O texto bruto extraído é empurrado pela função `transformMdxContent` (`libs/mdx.ts`), encarregada de converter tabelas Markdown nativas em estrutura HTML semântica (`<div className="markdown-table-wrapper"><table>...</table></div>`, preservando alinhamento de colunas, formatação inline e ignorando blocos de código), envolver blocos de referências iniciados por `**Fontes:**` em `<div className="markdown-sources">` (para estilização dedicada com `line-clamp: 1`) e substituir estruturas cruciais do texto plano (como barras `/`) sem colidir com componentes React, tags HTML ou URLs estritas do layout.
4. A página de listagem `app/page.tsx` lê todos os posts, ordena-os por data e exibe resumos em componentes como `FeaturedPost` e `PostCard`.
5. A página de leitura `app/[slug]/page.tsx` (assim como instâncias diretas de páginas institucionais com `MDXRemote`) faz o matching dinâmico, chamando a renderização segura do `next-mdx-remote` para compilar o conteúdo MDX formatado para HTML.

## Componentes Customizados no MDX
- O projeto suporta a injeção de componentes React diretamente nos arquivos `.mdx` através da propriedade `components` do `next-mdx-remote` (injetado nas rotas dinâmicas e estáticas institucionais).
- **Registro Centralizado**: O arquivo `components/mdx-components.tsx` atua como um dicionário unificado, exportando todos os componentes liberados para uso global no Markdown.
- **Componentes Interativos**:
  - `ImageGrid`: Componente *Client-side* (`"use client"`) desenvolvido para galerias de postagens. O componente recebe o parâmetro `urls` (string separada por vírgulas, contornando limitações conhecidas do compilador MDX com arrays nativos). Ele constrói um grid responsivo de imagens utilizando o componente nativo do Next.js (`next/image`), otimizado com *placeholders* em base64 (`blurDataURL`). Uma funcionalidade de *Lightbox* (visualização expandida da imagem via clique) é acionada aproveitando o controle de estado nativo da tag `<dialog>`, espelhando as mesmas otimizações semânticas documentadas para o `search-modal.tsx`.
  - **Otimização de Imagens (ImageGrid)**: Mantendo as URLs originais nos arquivos `.mdx`, o projeto disponibiliza o script local `npm run download:images` (`scripts/download-images.js`), restrito ao ambiente de desenvolvimento (não executado no `npm run build` em produção/CI). Esse script varre o conteúdo MDX e baixa os ativos de mídia remotos (ex: GitHub Raw) diretamente para a pasta estática `public/image-grid/`. O próprio `ImageGrid` realiza a interceptação e reescrita semântica da URL em *Client-side*, permitindo a otimização de imagem através do `next/image` de forma transparente.

## Estrutura de Componentes
Seguindo o design limpo:
- `header.tsx`: Navegação principal.
- `footer.tsx`: Rodapé.
- `sidebar.tsx`: Coluna lateral com bloco institucional/autor, posts em destaque, recursos externos, tópicos e preview da galeria (com até 6 capas aleatórias).
- `app-sidebar.tsx`: Server Component intermediário que coleta posts, tópicos e 6 capas aleatórias da galeria para alimentar o `Sidebar`.
- `gallery-grid.tsx`: Componente *Client-side* (`"use client"`) da página `/gallery` que exibe as capas das publicações visuais, lê o parâmetro opcional `?post=<slug>` para abrir um item diretamente e reutiliza o componente `ImageLightbox`.
- `image-lightbox.tsx`: Componente *Client-side* (`"use client"`) compartilhado entre `ImageGrid` (posts) e `GalleryGrid` (`/gallery`), responsável pelo modal nativo `<dialog>` com navegação por botões e teclado.
- `featured-post.tsx`: Post grande da página inicial.
- `post-card.tsx`: Lista de posts menores.
- `newsletter.tsx`: Bloco de conversão de emails.
- `share-button.tsx`: Botão de compartilhamento que utiliza Web Share API ou a área de transferência.
- `temporary-display.tsx`: Componente *Client-side* (`"use client"`) que renderiza condicionalmente seus `children` dentro de uma janela temporal definida por `startsAt` (opcional) e `expiresAt` (nos formatos `YYYY-MM-DD HH:mm:ss` ou `YYYY-MM-DDTHH:mm:ss`), usando `moment` com locale `pt-br` e fuso configurado em `resources/resources.ts`.

## Estilização
Utilizamos TailwindCSS. A formatação visual dos conteúdos MDX não utiliza plugins externos como o `@tailwindcss/typography`. Em vez disso, a renderização do MDX é envelopada pela classe `markdown-content` em `app/[slug]/page.tsx`. Todas as definições de tipografia, espaçamento de parágrafos, cores de cabeçalhos, listas, tabelas responsivas, imagens e blocos de código correspondentes a essa classe encontram-se estritamente definidas de forma manual no arquivo global `style/markdown.css` (complementado por `style/styles.css`), para manter um controle apurado do *design system*.

## Pesquisa e Filtros (Modal de Busca)
- `search-modal.tsx`: Componente utilizando a tag nativa `<dialog>` HTML5.
  - **Controle de Estado:** A abertura e fechamento são controlados nativamente via métodos de DOM (`showModal()` e `close()`) acessados por meio de um `useRef`. Um event listener nativo monitora o evento `close` da tag `<dialog>` para garantir sincronia bidirecional com o estado React (como fechamentos via tecla `Esc`).
  - **Otimização:** A lista de tópicos únicos para sugestão é derivada e memoizada com `useMemo`, evitando recálculo de array em iterações de filtro.
  - **Estilização e Acessibilidade:** A visibilidade é controlada garantindo perfeita acessibilidade e foco. A interface com efeito de desfoque é atingida de forma nativa e semântica através da pseudo-classe `backdrop:` (ex: `backdrop:backdrop-blur-sm`). A listagem permite busca em tempo real nos metadados (*title*, *description* e *topic*).

## Roteamento de Tópicos
- `app/topic/[topic-name]/page.tsx`: Página de arquivo que lista todos os posts de um tópico específico. Recebe o parâmetro dinâmico da URL de forma assíncrona (Next.js 15+), realiza um processo de "slugificação" para garantir a comparação resiliente entre o nome da URL e os tópicos declarados nos MDXs, e exibe as listagens num formato espelhado à seção principal.

## Roteamento de Autores
- `libs/authors.ts`: Configuração centralizada dos autores.
- `app/authors/page.tsx`: Página que lista todos os autores cadastrados.
- `app/author/[slug]/page.tsx`: Rota dinâmica (Next.js 15+) que lista os posts específicos de um autor (ou colaborações em que o autor esteja listado no array gerado a partir dos múltiplos autores separados por vírgula). Reutiliza o componente `Sidebar`, porém injeta os dados do autor (foto, nome e bio) no lugar das informações gerais do "The Journal".

## Galeria de Publicações Visuais
- `resources/gallery.ts`: Registro centralizado e tipado (`galleryCollections`) que mapeia cada publicação (`postSlug`) para sua pasta de imagens em `public/image-grid/`, padrão de nome de arquivo (`fileName`), intervalo de slides (`range`), preenchimento opcional de zeros (`padLength`) e texto alternativo (`altContext`), fornecendo também o utilitário puro `buildGallerySlideUrls`.
- `libs/gallery.ts`: Utilitário *Server-side* que cruza `galleryCollections` com `getPosts()` (garantindo vínculo apenas com publicações efetivamente publicadas e herdando metadados como título, data e tópico sem duplicação). Disponibiliza `getGalleryEntries` (com opção de embaralhamento) e `getRandomGalleryCovers` (para seleção aleatória de 6 capas na `Sidebar`).
- `app/gallery/page.tsx`: Página dedicada da galeria que exibe as capas das publicações via `GalleryGrid` e oculta o preview redundante na `Sidebar` (`hideGallery={true}`). Ao clicar em uma capa (ou acessar `/gallery?post=<slug>` a partir da `Sidebar`), abre o componente compartilhado `ImageLightbox` em `<dialog>` nativo para navegação pelos slides da publicação via botões ou teclado (`ArrowLeft`, `ArrowRight`, `ArrowUp`, `ArrowDown`, `Esc`).

## Centralização de Recursos (Single Source of Truth)
- `resources/resources.ts`: Arquivo que atua como a única fonte da verdade para as configurações globais estáticas do sistema (nome do site, URLs, fuso horário, metadados de contato e configurações de formatação).
- `resources/dictionary.ts`: Arquivo centralizado que armazena todos os pequenos textos (strings) da interface de usuário (UI). Desacopla as *hardcoded strings* dos componentes React, garantindo que o sistema possua infraestrutura nativa e imediata para internacionalização e localização (i18n).
  - **Exemplo prático de Internacionalização (Tempo de Leitura):** No *journal-template* original, o tempo de leitura era impresso exibindo a variável de metadados pura do Ghost (ex: `{metadata.readTime}` em `post-card.tsx`), que costuma trazer o texto em inglês embutido (ex: `"2 min read"`). No *escudo-website*, essa formatação foi delegada ao dicionário através da chave `post.readingTime` (onde temos `"{{time}} min para ler"`). Isso garante que os componentes exibam a interface consistentemente no nosso idioma sem engessar a visualização a partir dos dados brutos do *headless* CMS.
- **Conteúdos Base em Markdown**: Textos extensos (como os da página *About*, *Privacy* e o guia no rodapé dos posts) foram isolados em arquivos `.md` puros (`about.md`, `privacy.md`, `guide.md`) dentro da pasta `resources`. Diferente dos posts regulares, esses arquivos não possuem metadados (Frontmatter) e são lidos sincronicamente no servidor via módulo nativo `fs` (ex: `fs.readFileSync`), sendo então injetados dinamicamente no componente `MDXRemote`.
- **Objetivo Arquitetural**: A existência desta pasta e seus respectivos arquivos evita o uso de valores "chumbados" no código. Qualquer alteração de idioma, formatações base, metadados ou páginas estáticas reflete instantaneamente em toda a aplicação sem a necessidade de modificar múltiplos arquivos da interface visual.

## Geração Automática de Feeds (RSS)
- `app/rss.xml/route.ts`: Rota de API (Route Handler) nativa do Next.js responsável por interceptar requisições ao arquivo `rss.xml`.
- **Dinamicidade**: Lê os conteúdos MDX através de `getPosts()` e os metadados globais em `resources.ts`, gerando o arquivo XML do RSS Feed na versão 2.0 dinamicamente, mantendo o feed sempre atualizado com as novas publicações e dados do autor sem a necessidade de compilação estática manual prévia.
- **Tratamento de Datas**: O parser de datas (`moment`) recebe um formato de entrada explícito (`DD MMM YYYY`) correspondente aos metadados dos posts para evitar alertas de *fallback* e inconsistências de conversão na engine de build do Next.js.

## Geração Automática de Sitemap (SEO)
- `app/sitemap.ts`: Rota especial do ecossistema Next.js (`MetadataRoute.Sitemap`) que intercepta requisições para `sitemap.xml`.
- **Funcionamento**: A função de renderização coleta programaticamente todas as postagens publicadas através do método `getPosts()` e combina suas URLs (junto a rotas estáticas como a homepage e `/blog`) retornando um objeto iterável estruturado. O Next.js então formata esse retorno nativamente para o padrão XML de SEO utilizado pelos indexadores globais.
- **Tratamento de Datas**: Assim como na geração de RSS, a extração do `lastModified` especifica explicitamente o formato `DD MMM YYYY` ao transformar a string do arquivo MDX, prevenindo o comportamento padrão instável do construtor de `Date` que gera avisos de *deprecation*.

## Metadados e OpenGraph (SEO)
- **Integração Nativa Next.js**: O site se aproveita da API de `Metadata` do Next.js (App Router) nos arquivos estritos `layout.tsx` e `page.tsx` para assegurar o funcionamento dos cards em redes sociais.
- **Configuração no Layout Raiz**: O objeto `openGraph` principal (incluindo `type`, `locale`, `siteName` e `url`) e o fallback para `twitter` são deliberadamente declarados em `app/layout.tsx`. Sem essa declaração em nível de layout, as imagens automáticas definidas pela convenção de arquivos do Next.js (como o `opengraph-image.png`) podem falhar em renderizar ou ser descartadas por agregadores devido à falta de contexto semântico.
- **Base de URL Estrita**: A variável `metadataBase` emprega rigidamente a constante `siteUrl` importada do dicionário `resources.ts`, assegurando que todas as tags geradas convirjam para URLs absolutas no ambiente de produção.

## Segurança (Newsletter e Descadastro)
- **Componente Front-end e Armadilha (Honeypot)**: O formulário em `components/newsletter.tsx` implementa um campo *honeypot* visualmente oculto (`opacity-0 absolute`), suportando tanto os fluxos de inscrição (`mode="subscribe"`) quanto de cancelamento (`mode="unsubscribe"`). Robôs automatizados preenchem formulários ignorando o CSS, ativando a armadilha. Se o campo for preenchido, a requisição envia um hash inválido, prevenindo spam silenciosamente no front-end.
- **Validação de Transação Criptografada (AES-256-CBC)**: 
  - A comunicação com o back-end (`app/api/newsletter/route.ts` e `app/api/unsubscribe/route.ts`) exige um token criptografado para garantir que a requisição partiu do site oficial.
  - O front-end carrega publicamente o token criptografado (`NEXT_PUBLIC_HASH_VALIDATION_TRANSACTION`).
  - O back-end detém a chave privada (`HASH_VALIDATION_TRANSACTION`). Ele recebe o token e utiliza a biblioteca nativa `crypto` do Node.js para descriptografar. Se o conteúdo descriptografado for autêntico (ex: `escudo_newsletter_valid_transaction`), a requisição é processada e encaminhada ao endpoint de destino configurado (`NEWSLETTER_ENDPOINT` ou `UNSUBSCRIBE_NEWSLETTER_ENDPOINT`). Retorna HTTP `403 Forbidden` caso contrário.
- **Script Gerador**: Um utilitário de terminal em `scripts/generate-newsletter-keys.mjs` automatiza a geração segura das chaves criptográficas para o ambiente de produção.

# Changelog

## [Atualização Recente] - Novo Artigo Institucional sobre a Campanha "Não seja a próxima vítima"

### Adicionado
- **Artigo Institucional (`app/posts/nao-seja-a-proxima-vitima-entenda-a-primeira-campanha-do-escudo.mdx`)**: Publicação editorial explicando a referência da novela *A Próxima Vítima* (1995) na primeira campanha do Projeto Escudo, com imagem OpenGraph `/opengraph-explicando-campanha.png` e carrossel em `ImageGrid` carregado de `public/image-grid/i.explicando-campanha`.
- **Galeria (`resources/gallery.ts`)**: Registro da coleção `i.explicando-campanha` (7 slides) vinculada ao novo artigo.

## [Atualização Recente] - Isolamento do `semantic-release` no CI e Limpeza de Dependências

### Modificado
- **Dependências (`package.json` e `package-lock.json`)**: Removidos `semantic-release`, os plugins `@semantic-release/*` e `overrides.npm`, reduzindo as vulnerabilidades do `npm audit` de 17 para 2 moderadas (provenientes de `postcss-selector-parser` via `@tailwindcss/typography`).
- **Workflow de Release (`.github/workflows/auto-version.yaml`)**: Removido o passo `npm ci` e migrada a execução para `npx --yes -p semantic-release -p @semantic-release/changelog semantic-release`.
- **Documentação (`docs/AUTOMATIC-VERSIONING.md`)**: Atualizada para refletir o novo fluxo de release isolado no CI.

## [Atualização Recente] - Correção de Frontmatter YAML em Post MDX

### Corrigido
- **Frontmatter do Post (`app/posts/o-que-voce-posta-pode-ser-usado-contra-voce.mdx`)**: Adição da aspa simples de abertura ausente no campo `description`, evitando erro de parse YAML (`YAMLException`) causado pelos dois-pontos no texto.

## [Atualização Recente] - Componente de Exibição Temporária (`TemporaryDisplay`)

### Adicionado
- **Componente `TemporaryDisplay` (`components/temporary-display.tsx`)**: Novo componente reutilizável que exibe seus `children` dentro de uma janela temporal controlada por `startsAt` (opcional) e `expiresAt`, aceitando os formatos `YYYY-MM-DD HH:mm:ss` e `YYYY-MM-DDTHH:mm:ss` com `moment` (locale `pt-br` e `appConfigs.UTC`), além de exibir e ocultar automaticamente o conteúdo nas transições de horário com a página aberta.
- **Documentação (`docs/ARCHITECTURE.md`)**: Registro do novo componente `temporary-display.tsx` na estrutura de componentes.

## [Atualização Recente] - Efeito de Celebração sob Hover no Banner da Sidebar

### Adicionado
- **Banner Interativo da Sidebar (`components/sidebar.tsx`)**: Extração do componente `SidebarWrappedBanner` com carregamento sob demanda do GIF animado `/success-celebration.gif` no primeiro *hover*, sobrepondo todo o banner com `object-cover` e transição suave de opacidade via `next/image` (`unoptimized`).

## [Atualização Recente] - Revisão Editorial das Páginas Sobre e Privacidade

### Modificado
- **Página Sobre (`resources/about.mdx`)**: Atualização do período do projeto (iniciado em junho de 2026 e em atividade desde então) e reescrita do texto em linguagem mais natural e direta, removendo jargões de edital acadêmico e repetições entre seções.
- **Política de Privacidade e Termos (`resources/privacy.mdx`)**: Reformulação do texto com tom mais leve para remover atribuições de culpa ao usuário, reforçar de forma explícita a ausência total de rastreabilidade na navegação (sem cookies, analytics, telemetria ou registro de uso), detalhar o uso exclusivo do endereço de e-mail na newsletter, informar a hospedagem/deploy via Vercel e esclarecer o caráter informativo do projeto e a não responsabilização por conteúdos publicados ou links externos.

## [Atualização Recente] - Galeria de Publicações e Internacionalização da Sidebar

### Adicionado
- **Registro Estruturado de Galerias (`resources/gallery.ts`)**: Criação do catálogo tipado `galleryCollections` mapeando as 11 coleções visuais em `public/image-grid/` aos seus respectivos posts (`postSlug`), padrão de arquivos, intervalo de slides e `padLength`, junto ao utilitário `buildGallerySlideUrls`.
- **Utilitário Server-side de Galeria (`libs/gallery.ts`)**: Implementação de `getGalleryEntries` e `getRandomGalleryCovers`, cruzando `galleryCollections` com `getPosts()` para herdar metadados e filtrar publicações futuras.
- **Lightbox Compartilhado (`components/image-lightbox.tsx`)**: Extração do modal `<dialog>` de `components/image-grid.tsx` para um componente único reutilizado tanto pelos posts (`ImageGrid`) quanto pela página `/gallery` (`GalleryGrid`).
- **Página da Galeria (`app/gallery/page.tsx`) e Grid (`components/gallery-grid.tsx`)**: Criação da rota `/gallery` exibindo as capas das publicações ordenadas por data de publicação (mais recentes primeiro), com suporte ao parâmetro `?post=<slug>` para abrir diretamente os slides via `ImageLightbox`.
- **Sitemap (`app/sitemap.ts`)**: Inclusão da rota `/gallery` no mapa do site.

### Modificado
- **Sidebar (`components/sidebar.tsx` e `components/app-sidebar.tsx`)**: Substituição dos textos fixos de `SidebarResources` (`"Recursos"`) e `SidebarGallery` (`"Conferir a Galeria"`) por chaves de `resources/dictionary.ts`; implementação do preview da galeria com até 6 capas aleatórias no layout em `columns-2` redirecionando para `/gallery?post=<slug>` e suporte à prop `hideGallery`.
- **Páginas com Sidebar (`app/authors/page.tsx`, `app/collection/page.tsx`, `app/author/[slug]/page.tsx`, `app/topic/[topic-name]/page.tsx`)**: Injeção das capas aleatórias da galeria via `getRandomGalleryCovers(6)`.
- **Dicionário (`resources/dictionary.ts`)**: Adição das chaves `sidebar.resources`, `sidebar.checkGallery` e do bloco `gallery`.
- **Documentação (`docs/ARCHITECTURE.md`, `docs/BUSINESS-RULES.md`)**: Documentação da arquitetura e regras de negócio da galeria e dos novos componentes.

## [Atualização Recente] - Padronização da Seção de Fontes dos Artigos

### Adicionado
- **Wrapper Automático de Fontes no Parser MDX (`libs/mdx.ts`)**: Adição de `transformMarkdownSources` em `transformMdxContent`, envolvendo automaticamente blocos `**Fontes:**` e suas listas em `<div className="markdown-sources">` sem exigir HTML manual nos arquivos `.mdx`.
- **Truncamento em Linha Única para Fontes (`style/markdown.css`)**: Estilização dedicada para `.markdown-content .markdown-sources`, exibindo os links das fontes com marcador fixo e truncamento em 1 linha com reticências (`line-clamp: 1` e `text-overflow: ellipsis`).

### Modificado
- **Padronização Editorial das Fontes (`app/posts/*.mdx`)**: Uniformização dos 9 artigos com referências para o padrão `**Fontes:**` seguido por itens `- [Veículo - Título](url)`, removendo variações de rótulo (`Fontes:`, `**Fontes**:`, `Fontes para saber mais:`), estilos divergentes (ABNT em caixa alta, `Título (Veículo)`) e pontos finais sobressalentes.
- **Documentação (`docs/BUSINESS-RULES.md`, `docs/ARCHITECTURE.md`)**: Registro oficial da regra editorial e do comportamento do parser MDX para a seção de fontes.

## [Atualização Recente] - Suporte Nativo a Tabelas Markdown no Parser MDX

### Adicionado
- **Conversão de Tabelas no Parser MDX (`libs/mdx.ts`)**: Implementação de `transformMarkdownTables` dentro de `transformMdxContent`, convertendo tabelas escritas em Markdown puro diretamente para estrutura HTML semântica (`<div className="markdown-table-wrapper"><table>...</table></div>`) antes da compilação do AST pelo `next-mdx-remote`, sem dependência de plugins externos. Preserva formatação inline nas células (`**negrito**`, `` `código` ``, links), alinhamento de colunas (`:---`, `:---:`, `---:`) e ignora blocos de código cercados.
- **Estilos Responsivos de Tabela (`style/markdown.css`)**: Adição de regras CSS sob `.markdown-content` para `.markdown-table-wrapper`, `table`, `thead`, `th`, `td` e `tbody`, com rolagem horizontal responsiva, cabeçalho destacado e bordas limpas alinhadas ao design system do portal.

### Corrigido
- **Renderização de Tabelas nos Artigos**: Corrige a exibição em texto bruto com pipes (`|`) nas tabelas comparativas dos artigos `valores-a-receber-como-consultar-e-evitar-golpes.mdx`, `como-bloquear-emprestimo-consignado-no-inss-e-contas-no-banco-central.mdx` e `limites-do-pix-como-configurar-e-se-proteger-de-golpes.mdx`.

## [Atualização Recente] - Geração de Templates HTML de Newsletter para os Novos Artigos

### Adicionado
- **Templates HTML de Newsletter (`public/newsletter-mails/generated/*.html`)**: Criação dos arquivos de campanha `bacen-inss.html`, `valores-a-receber.html` e `limites-pix.html` seguindo o padrão estrutural de `draft.html`, com títulos, preheaders, imagens OpenGraph, resumos e links diretos para os respectivos artigos.

## [Atualização Recente] - Vínculo de Imagens OpenGraph Personalizadas aos Novos Artigos

### Modificado
- **Metadados OpenGraph nos Posts (`app/posts/*.mdx`)**: Atualização do campo `image` nos artigos de Valores a Receber (`/opengraph-valores-a-receber.png`), Bloqueio INSS/BC Protege+ (`/opengraph-bacen-inss.png`) e Limites do Pix (`/opengraph-limites-pix.png`), garantindo renderização dos banners visuais dedicados no compartilhamento de links.

## [Atualização Recente] - Novo Artigo sobre Configuração de Limites do Pix e Prevenção a Fraudes

### Adicionado
- **Artigo sobre Limites do Pix (`app/posts/limites-do-pix-como-configurar-e-se-proteger-de-golpes.mdx`)**: Publicação de guia prático sobre segurança no Pix, abordando a mecânica de configuração de limites diurnos e noturnos no aplicativo do banco, a trava de carência de 24h a 48h para aumento de limite, o teto operacional do Banco Central, contatos de confiança e procedimentos de emergência via MED (Mecanismo Especial de Devolução).

## [Atualização Recente] - Novo Artigo sobre Segurança para Idosos (Bloqueio INSS e BC Protege+)

### Adicionado
- **Artigo sobre Bloqueio de Empréstimos e Contas (`app/posts/como-bloquear-emprestimo-consignado-no-inss-e-contas-no-banco-central.mdx`)**: Publicação de guia prático voltado para a prevenção de fraudes contra aposentados e pensionistas, cobrindo o bloqueio de crédito consignado no Meu INSS, a ativação do bloqueio de abertura de novas contas via BC Protege+ (Banco Central), tabela comparativa das ferramentas e diretrizes contra engenharia social.

## [Atualização Recente] - Novo Artigo sobre o Sistema de Valores a Receber (SVR) e Prevenção a Fraudes

### Adicionado
- **Artigo sobre Valores a Receber (`app/posts/valores-a-receber-como-consultar-e-evitar-golpes.mdx`)**: Publicação de guia completo e informativo detalhando o funcionamento do Sistema de Valores a Receber (SVR) do Banco Central, a mecânica dos golpes de engenharia social associados, o passo a passo oficial de consulta/resgate via Conta Gov.br (Prata/Ouro e Pix), orientações para falecidos/empresas e tabela comparativa entre canais legítimos e armadilhas.

## [Atualização Recente] - Revisão Técnica e Editorial de Artigo sobre Downloads e Integridade

### Modificado
- **Artigo sobre Riscos em Downloads (`app/posts/download-gratuito-o-filme-e-de-graca-o-prejuizo-pode-nao-ser.mdx`)**: Readequação do texto para neutralidade técnica, diferenciando explicitamente a legitimidade de tecnologias descentralizadas (BitTorrent, redes P2P e ecossistema open source) de agentes maliciosos que exploram canais não verificados. Foco em assinatura digital, integridade, hashes SHA-256 e segurança operacional.

## [Atualização Recente] - Gerenciador de Newsletter Client-Side (HTML Generator)

### Adicionado
- **Gerenciador de Newsletter SPA (`public/newsletter-mails/index.html`)**: Aplicação SPA com Vue 3 e Bootstrap 5 (via CDN) que opera 100% do lado do cliente (sem dependência de rotas de API ou escrita em disco para compatibilidade em ambientes de produção). Permite edição em tempo real, alternância entre visualização Desktop e Mobile com nav-tabs centralizadas, cópia do código-fonte e download imediato do arquivo `.html`.

### Adicionado
- **Página de Descadastro (`app/unsubscribe/page.tsx`)**: Implementação da página `/unsubscribe` espelhando a identidade visual e o layout da `/subscribe`, com preenchimento opcional do campo de e-mail via query param (`?email=...`) e metadados centralizados em `dictionary.ts`.
- **Rota de API Segura (`app/api/unsubscribe/route.ts`)**: Criação do endpoint POST `/api/unsubscribe` que valida o hash de autenticação com AES-256-CBC contra bots e submete a solicitação de descadastro ao endpoint `UNSUBSCRIBE_NEWSLETTER_ENDPOINT`.
- **Textos de Cancelamento no Dicionário (`resources/dictionary.ts`)**: Centralização de títulos, descrições, rótulos de botões e mensagens de validação/sucesso sob `dictionary.unsubscribe`.

### Modificado
- **Componentes de Newsletter Reutilizáveis (`components/newsletter.tsx`)**: Os componentes `NewsletterForm` e `NewsletterSection` foram refatorados para aceitar a propriedade `mode` (`'subscribe' | 'unsubscribe'`), compartilhando as validações de input, armadilha *honeypot*, estados de UI e estrutura responsiva entre os dois fluxos.

## [Atualização Recente] - Organização de Classes CSS e Tipografia da Newsletter

### Adicionado
- **Assets de Ícone para E-mail**: Geração dos arquivos estáticos `public/icon-open-in-new.svg` e `public/icon-open-in-new.png` (renderizado em 36x36 para alta resolução / retina) para suportar renderização em todos os clientes de e-mail sem perda de elementos visuais.

### Modificado
- **Compatibilidade do Botão CTA (`draft.html`)**: O botão de ação principal foi centralizado com estrutura de tabela e elementos `inline-block`, substituindo o uso de `display: flex`, unidades `rem` e SVG inline pela tag `<img>` referenciando `icon-open-in-new.png` com alinhamento vertical e margens em pixels (`px`).
- **Preservação de Fontes (`.arial`) e Tipografia**: Mantidas as declarações específicas da classe `.arial` para seções auxiliares e integradas com a fonte corporativa *Inter Tight*.

## [Atualização Recente] - Suporte a Múltiplos Autores no MDX

### Adicionado
- **Suporte a Múltiplos Autores**: O parser de MDX (`libs/mdx.ts`) foi atualizado para interpretar múltiplos autores na propriedade `author` (separados por vírgula) ou através do array `authors`, viabilizando matérias com colaboração conjunta.
- **Roteamento Dinâmico Estendido**: As páginas de autores (`/author/[slug]`) agora procuram correspondências usando a função `.some()`, garantindo que se o nome do autor constar na lista de autores do post, ele será listado no seu perfil corretamente.
- **Componentização do Cabeçalho e Metadados**: O cabeçalho dos posts e os metadados JSON-LD/OpenGraph foram re-arquitetados para mapear a array completa de autores, dividindo-os com vírgulas e hiperlinks distintos para cada perfil envolvido.

### Modificado
- **Lógica de Fallback de Autores**: Todas as listagens, rotas (incluindo geração do feed `rss.xml`) e páginas (como a `app/[slug]/page.tsx`) agora contêm mecanismos seguros que formam dinamicamente a array `authors`, recuando inteligentemente à propriedade singular `author` preexistente (ou criando listas baseadas nos separadores por vírgulas) se necessário.

## [Atualização Recente] - Otimização de Metadados e OpenGraph

### Modificado
- **Integração de OpenGraph e Twitter Cards**: Adicionado o objeto `openGraph` e `twitter` ao `metadata` global em `app/layout.tsx` para assegurar que imagens estáticas (`opengraph-image.png`) carreguem corretamente e com contexto semântico ao compartilhar links em redes sociais (WhatsApp, LinkedIn, X).
- **Adequação de Locale (OpenGraph)**: O valor do idioma (locale) configurado no `layout.tsx` agora sofre replace automático de `pt-BR` para `pt_BR`, resolvendo exigências do protocolo OpenGraph que demandam o uso de *underline*.

## [Atualização Recente] - Renderização Global Inteligente do MDX (Caracteres Customizados)


### Adicionado
- **Utilitário de Transformação MDX (`transformMdxContent`)**: Criada uma função global em `libs/mdx.ts` projetada para manipular caracteres de texto puro de forma segura antes da compilação do AST (Abstract Syntax Tree) pelo MDX. Esse interceptador é utilizado para localizar e reescrever dinamicamente as ocorrências de barras soltas (`/`) substituindo-as por um `<span style="font-family: Arial">/</span>` customizado, garantindo formatação idêntica à aplicação React estrita (`lib/util.js`).
- **Regex Resiliente para Conteúdos MDX**: O padrão de transformação emprega expressões regulares avançadas para garantir que links do Markdown (`[...](...)`), tags HTML de componentes (`<ImageGrid />`) e URLs absolutas puras (`https://...`) sejam propositalmente poupadas durante o *replace*, prevenindo o rompimento da quebra do parser do pacote `next-mdx-remote`.

### Modificado
- **Páginas Híbridas e MDX Institucional**: As rotas institucionais `app/about/page.tsx` e `app/privacy/page.tsx`, além dos conteúdos de rodapé dos posts em `app/[slug]/page.tsx` (que liam as matérias com o módulo *fs* cruçando as diretrizes), foram atualizadas em lote para envolver a string lida diretamente na função `transformMdxContent`. Com isso, a transformação de caracteres isolados vigora agora de forma coesa em todo o portal.


## [Atualização Recente] - Otimização de Imagens no Build (ImageGrid)

### Adicionado
- **Script de Prebuild para Download de Imagens**: Criação do script `scripts/download-images.js` e integração com a etapa `prebuild` do `package.json`. Esse script varre automaticamente os arquivos MDX durante o processo de build, identificando imagens remotas declaradas no componente e baixando-as para a pasta estática estrita `/public/image-grid/`.

### Modificado
- **Resolução Dinâmica de Caminhos (ImageGrid)**: O componente `ImageGrid` foi atualizado para interceptar URLs remotas brutas do repositório (GitHub) e reescrevê-las inteligentemente em tempo de execução para os respectivos caminhos locais no frontend (`/image-grid/...`). Isso preserva a integridade dos URLs originais nos arquivos MDX (fonte única de verdade) enquanto ativa o poder de otimização nativo estático e cache de imagens em base64 e WebP do motor do Next.js.

## [Atualização Recente] - Resolução de Erro no Script de Sincronização de Versão

### Modificado
- **Prevenção de Merge Interativo no NPM Script**: Adição da flag `--no-edit` ao comando `git pull` dentro do script `"sync:version"` no `package.json`. Isso evita que a sincronização falhe abruptamente por conta da tentativa falha do git de abrir editores de texto no terminal em caso de merge.
- **Busca Segura de Tags**: Alteração do método de busca de tags no script `scripts/sync-version.js`, que substituíu `git pull` por `git fetch --tags`, otimizando a sincronização da versão do projeto sem correr o risco de invocar prompts e travar a thread, resolvendo de vez o *TODO* atrelado ao travamento de execuções no script.

## [Atualização Recente] - Correção de Parseamento de Datas com Moment.js

### Modificado
- **Parseamento Explícito de Datas em MDX**: A função de leitura e listagem de postagens (`libs/mdx.ts`) foi corrigida para usar importação estática do locale `pt-br` do *Moment.js* e definir a máscara de formato explícita `['DD MMM YYYY', moment.ISO_8601]` durante o *parsing* da data de publicação (`metadata.date`). Isso resolve o problema onde matérias antigas com data em português (ex: "20 AGO 2026") resultavam em *Invalid Date* devido ao fallback silencioso para a API nativa de Date do JS, impedindo que as postagens fossem listadas na página inicial.
- **Limpeza de TODO**: Remoção do comentário `TODO` pendente no post `como-funciona-um-antivirus-e-por-que-e-preciso-usar-um.mdx`, validando que a postagem agora é corretamente parseada, listada e renderizada.

## [Atualização Recente] - Manipulação Segura de Datas e Cálculo Autônomo de Leitura (MDX)

### Adicionado
- **Cálculo Autônomo de Tempo de Leitura**: O parser primário de postagens (`libs/mdx.ts`) foi expandido para calcular inteligentemente e em tempo real a estimativa de tempo de leitura baseada no peso textual da matéria (`words / 200`). Este cálculo consome a nova máscara injetada `dictionary.post.readingTime`, substituindo valores *hardcoded* legados e viabilizando a adaptação via i18n sem conflitos arquiteturais.

### Modificado
- **Manipulação Segura de Datas (MDX)**: A lógica de filtro, ordenação e conversão de datas nativas das publicações passou a utilizar exclusivamente a API do `Moment.js`, importando dinamicamente a constante `appConfigs.locale` (`pt-BR`). Isso resolve flutuações, datas mal formatadas e deságios de fuso horário, substituindo o antigo e errático construtor `new Date()`.
- **Diretrizes Atualizadas**: Em resposta à arquitetura imposta pelas correções acima, foram adicionados dois novos parágrafos em `docs/CODING-GUIDELINES.md` documentando explicitamente os requerimentos rigorosos para `Manipulação de Datas` e `Estimativa de Tempo de Leitura`.

## [Atualização Recente] - Centralização de Textos na Página de Privacidade

### Modificado
- **Textos Institucionais Dinâmicos**: A página de Privacidade (`app/privacy/page.tsx`) foi atualizada para consumir os textos estáticos do componente `<PageHeading>` (título e descrição) diretamente da estrutura do `dictionary.ts`. Isso substitui o texto *hardcoded* "Data + privacy" e resolve a pendência arquitetural de alinhamento com as convenções de i18n do projeto.

## [Atualização Recente] - Resiliência e Validação no Sitemap

### Modificado
- **Validação Estrita de Datas (Sitemap)**: O gerador de sitemap (`app/sitemap.ts`) foi refatorado para assegurar que apenas datas válidas sejam fornecidas aos mecanismos de busca. Utilizando o método `.isValid()` do *Moment.js*, o sistema agora verifica se a data informada nos metadados do post (`metadata.date`) é parseável (nos formatos esperados). Caso contrário, ele realiza um *fallback* inteligente e seguro para a data e hora atuais da build (variável `lastModified`), prevenindo o erro de geração de *"Invalid date"* no XML final.

## [Atualização Recente] - Responsividade dos Banners no Componente Base

### Modificado
- **Responsividade dos Banners (Base)**: O componente `components/base.tsx` foi atualizado para gerenciar a responsividade condicional das seções de *Newsletter* e *Instagram*. O layout padrão agora flui em colunas (uma sobre a outra) em dispositivos menores que 1120px e altera dinamicamente para exibição lado-a-lado (linhas) em resoluções maiores, resolvendo a pendência deixada anteriormente.

## [Atualização Recente] - Refatoração de Navegação e Estilização Ativa

### Adicionado
- **Estilização Ativa de Navegação**: Criação do componente cliente `components/header-nav.tsx` que utiliza `usePathname()` para aplicar dinamicamente o estilo de foco (cor azul, idêntica ao estado de _hover_) ao link correspondente à página atualmente acessada.

### Modificado
- **Centralização de Links de Navegação**: Extração da lista *hardcoded* de itens de navegação do componente `Header` para o arquivo de recursos central `resources/resources.ts`, integrando as definições do dicionário (i18n) conforme as diretrizes do projeto.
- **Refatoração do Cabeçalho**: O componente `components/header.tsx` foi atualizado para consumir o novo `<HeaderNav />`, removendo a lógica excessiva do componente e resolvendo as pendências (TODOs) deixadas anteriormente.

## [Atualização Recente] - Refatoração de Layout e Otimizações de Componentes

### Adicionado
- **Componente Base (Layout)**: Criação do componente estrito `components/base.tsx` com propriedades de comportamento visual (`hideNewsletter`, `hideInstagram`) para padronizar e encapsular a estrutura base das páginas.
- **Geração Dinâmica de Mídia (ImageGrid)**: Adicionadas propriedades `baseUrl`, `fileName` (com o placeholder `[]`) e `range` no componente `ImageGrid` para processamento e geração de URLs dinâmicas para postagens ricas em mídia, reduzindo blocos massivos de texto em MDX.
- **Feedback Visual Avançado (ImageGrid)**: Inclusão de um bloco de alerta visual (UI *fallback*) acionado caso a declaração de metadados do grid de imagens contenha divergências ou desrespeite validações do sistema.
- **Acessibilidade Dinâmica de Imagens**: Introdução da propriedade opcional `altContext` no `ImageGrid` para fornecer suporte unificado e dinâmico às tags `alt` geradas para leitores de tela.

### Modificado
- **Refatoração Estrutural das Páginas**: Atualização em lote de todas as rotas primárias e dinâmicas (`app/page.tsx`, `app/[slug]/page.tsx`, `app/author/`, `app/topic/`, etc) para adoção irrestrita do componente `<Base>`, eliminando imports dispersos e redundância sintática.
- **Centralização SEO e Metadados**: Extração final e localização de textos estáticos e lógicas de SEO (`title`, `description` e formatadores plurais de pesquisas) das páginas e de tópicos (`topic/[topic-name]`) para armazenamento direto e padronizado em `resources/dictionary.ts`.
- **Diretrizes de Projeto**: Documentação e formalização da convenção estrita de metadados no arquivo de regras do projeto (`docs/CODING-GUIDELINES.md`).


## [Atualização Recente] - Componentes Interativos no MDX (ImageGrid)

### Adicionado
- **Renderização Dinâmica no MDX**: Criação do dicionário `components/mdx-components.tsx` para injetar componentes React customizados nativamente dentro dos arquivos de postagem.
- **Componente ImageGrid**: Implementação de um layout dinâmico em grade para os posts. Suporta recebimento resiliente de parâmetros em string (`urls="img1,img2"`) para contornar limitações e bugs silenciosos do compilador interno de MDX.
- **Efeito Lightbox (Expansão de Mídia)**: Integração de visualização expandida de imagens (modo "tela cheia") através da tag nativa `<dialog>`, reaproveitando as garantias de acessibilidade e isolamento (com foco e travamento de tela) da aplicação central.
- **Placeholder Nativo de Carregamento**: Implementação de renderização imediata com uma minúscula imagem Base64 cinza (via propriedade `blurDataURL` do `next/image`), resolvendo os pulos e flashes visuais comuns durante o *lazy loading*.

### Modificado
- **Páginas Híbridas e Institucionais**: Atualização das rotas base `app/[slug]/page.tsx`, `app/about/page.tsx` e `app/privacy/page.tsx` para passar o dicionário de componentes globais (`mdxComponents`) diretamente à camada do `<MDXRemote>`.

## [Atualização Recente] - Segurança e Validação de Newsletter

### Adicionado
- **Arquitetura de Honeypot**: Inclusão de um input invisível no componente `NewsletterForm` (`components/newsletter.tsx`) para capturar submissões feitas por robôs de spam automatizados.
- **Token Criptografado (AES-256-CBC)**: Implementação de assinatura e verificação criptográfica estrita entre o cliente e o servidor. A submissão da newsletter exige uma transação assinada e validada antes de ser encaminhada, impedindo abusos via engenharia reversa.
- **Rota de API do Back-end**: Criação de `app/api/newsletter/route.ts` atuando como a camada de validação e *proxy* que desencripta a transação e encaminha o e-mail validado para o endpoint real (`NEWSLETTER_ENDPOINT`).
- **Utilitário de Chaves**: Criação de um script Node.js (`scripts/generate-newsletter-keys.mjs`) que gera automaticamente as chaves fortes (`NEXT_PUBLIC_HASH_VALIDATION_TRANSACTION` e `HASH_VALIDATION_TRANSACTION`) para implantação no ambiente de produção (`.env`).

### Modificado
- **Componente Newsletter**: Refatoração estrutural de `components/newsletter.tsx` para abandonar o comportamento passivo de alerta, controlando gerencialmente os estados de UI (`idle`, `loading`, `success`, `error`) e o novo payload criptografado baseado na inatividade da armadilha *honeypot*.
- **Dicionário (i18n)**: Atualização do `resources/dictionary.ts` para suportar nativamente as mensagens das novas validações e estados.
## [Atualização Recente] - Internacionalização (i18n) e Centralização de Textos

### Adicionado
- **Dicionário Centralizado**: Criação do arquivo `resources/dictionary.ts` para armazenar todas as pequenas strings (textos da interface) do projeto de forma centralizada e estruturada.
- **Conteúdos Base em Markdown**: Criação dos arquivos `.md` independentes (`about.md`, `privacy.md` e `guide.md`) dentro da pasta `resources` para extrair e gerenciar grandes blocos de textos, separados da interface visual.

### Modificado
- **Componentes e Páginas Dinâmicos**: Refatoração de todos os componentes (Header, Footer, Sidebar, Newsletter, Modais de Busca) e páginas principais (Home, About, Privacy, Postagens) para consumirem os textos via propriedades do dicionário ou leitura direta dos arquivos `.md` utilizando a API nativa `fs` e `MDXRemote`, eliminando *hardcoded strings*. Isso prepara totalmente a fundação do projeto para a implementação de múltiplos idiomas (i18n).

## [Atualização Recente] - Sistema de Autores e Navegação de Posts

### Adicionado
- **Sistema de Autores**:
  - Configuração centralizada de autores em `libs/authors.ts`.
  - Página de diretório de autores em `/authors`.
  - Páginas individuais dinâmicas para cada autor em `/author/[slug]`, listando apenas os posts criados por eles.
- **Navegação de Posts**:
  - Adicionado links de navegação para o "Post Anterior" e "Próximo Post" ao final de cada leitura de post (`/[slug]`).
- **Botão de Compartilhamento**:
  - Criação do componente `ShareButton` que utiliza primariamente a Web Share API nativa e possui fallback robusto para copiar o link via `navigator.clipboard`.

### Modificado
- **Componentização da Sidebar**: O componente `Sidebar` teve suas seções internas extraídas para componentes menores (`SidebarAbout`, `SidebarFeatures`, `SidebarTopics`). Adicionadas propriedades dinâmicas (`author` e `hideAbout`) para maior flexibilidade.
- **Personalização de Contexto (Sidebar)**:
  - Nas páginas de `About` e `Authors`, a seção "About" da barra lateral foi ocultada para evitar redundância visual.
  - Na página de perfil do Autor (`/author/[slug]`), a seção "About" foi substituída dinamicamente pelas informações e foto do autor.
- **Metadados**: Título e descrições otimizados (SEO) para as páginas de `About` e `Authors`.

### Corrigido
- **Next.js 15 Compatibility (Sync Dynamic APIs)**: Resolvido o erro que quebrava o acesso aos parâmetros de rotas dinâmicas (`params.slug`) na rota de autor. Agora, a `Promise` de `params` é corretamente aguardada (`await`) na geração de metadados e na renderização principal do Server Component, conforme padrão estabelecido no Next.js 15.## [Atualização Recente] - Customização de Estilos MDX

### Adicionado
- **Estilos Customizados para MDX**: Criação de regras CSS centralizadas no arquivo `style/styles.css` (aninhadas na classe `.markdown-content`) com suporte a tipografia, cores, espaçamento de parágrafos, listas organizadas, elementos de citação, manipulação de imagens e renderização visual refinada de blocos de código nativos do MDX.

### Modificado
- **Substituição do Renderizador Visual MDX**: A classe `prose` (provinda do plugin oficial de tipografia do Tailwind) foi integralmente substituída pelo wrapper `markdown-content` na leitura dos posts (`app/[slug]/page.tsx`). Com isso, a aplicação passa a ter maior controle autônomo sobre todos os espaçamentos, permitindo estilos específicos e isolados que independem da configuração do Tailwind Typography.

## [Atualização Anterior] - Modal de Pesquisa

### Adicionado
- **Sugestões de Tópicos**: O modal agora exibe badges interativos com sugestões de tópicos (limitado a 10) caso a pesquisa do usuário não retorne nenhum post. Esses badges utilizam as cores do sistema e redirecionam o usuário para a página de tópicos correspondente.
- **Integração com Elemento Nativo**: O modal foi refatorado para utilizar a tag HTML nativa `<dialog>`, garantindo melhor acessibilidade nativa, controle de foco e semântica.
- **Sincronização de Estado**: Adicionado um ouvinte de evento `close` nativo para garantir que o estado do React (`isOpen`) seja sincronizado corretamente caso o modal seja fechado por meios nativos (como a tecla `Esc`).

### Modificado
- **Lógica de Renderização do Modal**: O componente `SearchModal` agora utiliza o método `showModal()` e `close()` do `HTMLDialogElement` através de uma referência (`useRef`), substituindo a renderização condicional baseada em `div` fixa.
- **Estilização do Backdrop**: A camada de fundo opaca com desfoque agora utiliza os pseudo-elementos e utilitários modernos do Tailwind específicos para o elemento de diálogo (`backdrop:bg-gray-900/20 backdrop:backdrop-blur-sm`).
- **Otimização de Performance**: A derivação da lista de tópicos únicos a partir da lista de posts foi otimizada utilizando o hook `useMemo`, prevenindo recálculos desnecessários a cada renderização.

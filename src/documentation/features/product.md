# Feature: Detalhe do produto

## Objetivo e rota
Apresentar um produto em `/ProductPage/:id`, com imagens, descrição, preço, atributos, disponibilidade, similares, avaliações, ações de compra e cotação de frete.

## Estrutura migrada
`ProductRepository.getById(id)` chama recurso `get_product_full`; `useProductViewModel(id)` expõe produto, imagens, loading, erro e not-found, e prepara sugestão de look no contexto existente. `productViewData.js` deriva imagens sem duplicatas, imagem do look e preço exibido. `ProductView` apresenta estados e composição de tela.

## Responsabilidades e ações
- **Repository:** obtém o DTO detalhado pela Edge Function `readDb`.
- **Model:** organiza imagens, preço mostrado e associação de imagem de look.
- **ViewModel:** consulta pelo id, deriva apresentação, define sugestão de look e expõe estado de falha/vazio.
- **View:** exibe galeria, descrição, similares e avaliações.
- **Ações:** `useProductActionsViewModel` coordena favorito/carrinho, frete, checkout e contatos com serviços externos; repositories das features tratam persistência. A View só apresenta estados e chama ações.

## Contratos e estados
Query key `['product','detail',id]`, recurso `get_product_full` com parâmetro `{ id }`. A tela define carregando, erro, não encontrado e produto carregado. `similar` e `similar_to_look` são listas opcionais; a ausência delas não oculta o detalhe.

## UI/UX
Galeria e área de compra ficam lado a lado no desktop e empilhadas no mobile; descrição, recomendações e avaliações seguem abaixo. [product-design.md](./product-design.md) documenta o wireframe e estados. A feature usa o [design system global](../design-system.md); o zoom hover da imagem principal permanece ativo somente para ponteiro fino, sem exigir hover em touch.

## Segurança e pendências
Preço/estoque exibidos não autorizam a compra; backend revalida. Confirmar campos obrigatórios de `attributes`, formato de `similar`, estrutura de frete, status de avaliações e necessidade real do contexto de looks. Separar mutations e ações externas da View de detalhes.

## Migração
Rota em `features/customers/product/views/ProductView`. ViewModel consulta e prepara URLs de imagem; detalhes coordenam ações pelo ViewModel. Avaliações aguardam fonte de dados e exibem estado vazio. Produto similar ainda reutiliza cartão legado.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

# Feature: Catálogo e busca

## Objetivo e limites
Exibir produtos disponíveis, filtros por busca/tag e ordenação. A feature cliente não contém operações administrativas de escrita.

## Rota e camada migrada
`/Lista-De-Produtos/:search` aponta para `ProductListingView`. A rota continua igual. Model `filterProducts.js` aplica disponibilidade/estoque, busca em nome/descrição/categoria/tags e ordenação; `CatalogRepository` lê `get_all_products_list` e `get_all_actived_sales_tags`; `useCatalogViewModel` mantém termo/ordenação, queries e estados; View renderiza filtros e lista.

## Contratos
Query keys: `['catalog','products']` e `['catalog','sales-tags']`, com stale time de 60 segundos. Consultas usam `readDb` Edge Function existente; query/resource names e shape da resposta foram preservados. Busca promocional `promo:<tag>` é convertida em termo da tag; `none` representa busca vazia.

## Responsabilidades e ações
- **Model:** `filterProducts(products, term, sort)` é puro e não muta a resposta; `parseCatalogRouteTerm` entende parâmetros legados.
- **Repository:** concentra chamadas de leitura ao backend; não filtra nem altera dados.
- **ViewModel:** carrega produtos/tags, deriva lista filtrada e expõe `setSearchTerm`/`setSortBy`.
- **View:** mostra carregamento, erro, vazio, botões de tag, ordenação e delega busca da lista.
- **Componentes:** `ListView`/cartão permanecem legados; ações de carrinho/favorito dentro do cartão ainda precisam ir a ViewModels de suas features.

## Estados e UI/UX
Carregando, falha da consulta, lista vazia e resultados. Ordenação é um select rotulado; tags podem ser selecionadas no painel, busca original pode ser removida pelo controle Limpar. O layout responsivo atual foi preservado ao copiar CSS para a feature. Wireframe e interação: [catalog-design.md](./catalog-design.md).

## Segurança e pendências
O frontend mostra disponibilidade como conveniência; servidor valida preço/estoque ao concluir compra. Confirmar paginação, filtros oficiais e política de tags com contratos backend. Query de tags falha toda a página atualmente; avaliar degradação parcial. Cartões ainda chamam SDK/mutations legados.

## Migração
Migrada a listagem e consulta para `features/customers/catalog`. Fontes antigas: `pages/User/ProductsList`, `services/reactQuery/fetchResource`, `components/ListView`, `components/ProdcutCard`, `components/ProductList`. `fetchResource.jsx` é re-export transitório compartilhado.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

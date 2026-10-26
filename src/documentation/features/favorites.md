# Feature: Favoritos

## Objetivo e rota
Listar os produtos favoritados do cliente em `/Favoritos` e permitir localizar um item pela busca local.

## Estrutura MVVM migrada
`FavoritesRepository.getForUser(userId)` consulta `get_favorites_products`; `filterFavorites(items, term)` filtra nome/descrição/categoria sem mutar a lista; `useFavoritesViewModel` obtém o usuário pela sessão legada, consulta favoritos com query key `['favorites', userId]`, deriva resultado e expõe loading/error/termo/comando de busca; `FavoritesView` apresenta login, vazio, erro ou `ListView`.

## Responsabilidades e ações
- **Model:** aplica busca local normalizada.
- **Repository:** busca dados de uma identidade autenticada; não controla UI.
- **ViewModel:** habilita consulta apenas quando há `user.id`; não duplica a lista filtrada em estado.
- **View:** mostra mensagem apropriada e encaminha texto de busca.
- Cartões continuam usando o componente ProductCard legado, que executa mutations de favoritos/carrinho. Extrair essas ações para APIs de feature antes de considerar a fatia integral.

## Contratos e estados
Recurso `get_favorites_products`, parâmetro `{ id: user.id }`. Cobertos: carregando sessão/itens, falha, usuário anônimo, vazio, busca sem resultados e lista. O backend/RLS precisa validar ownership; o parâmetro do cliente não é autorização.

## Design/UI-UX
A página usa título claro, lista compartilhada de cards e estados textuais simples; wireframes e responsividade em [favorites-design.md](./favorites-design.md). O layout de Header/Footer ainda é ponte via `StorePageLayout`.

## Migração
Rota conectada a `features/customers/favorites`. Legados reutilizados: `ListView` e `ProductCard`; página antiga removida. Algumas ações dentro dos cartões ainda usam integração legada.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

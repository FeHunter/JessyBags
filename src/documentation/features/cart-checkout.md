# Carrinho e checkout

**Features:** `src/features/customers/cart` e `src/features/customers/checkout`. **Rota:** `/Carrinho` (autenticação obrigatória). Cotação e pagamento são fluxos de checkout reutilizados também no detalhe do produto.

## Responsabilidades e ações

CartView apresenta linhas, estoque, quantidades, remoção, subtotal, opções de entrega e estados de erro/vazio/carregamento. `useCartViewModel` carrega dados do usuário, limita quantidades, coordena alterações e inicia checkout. `CartRepository` encapsula a tabela de carrinho; `CheckoutRepository` obtém opções de frete e cria checkout pela Edge Function.

## Contratos e estados

Dados do carrinho são filtrados pelo usuário autenticado. Chaves React Query incluem o id do usuário. Quantidade, preço e estoque devem ser novamente validados pelo servidor ao concluir a compra. Frete exige endereço completo e uma opção retornada pelo serviço. Estados visuais: loading, erro recuperável, vazio, conteúdo, cotação indisponível e checkout em andamento.

## Design e UX

Resumo e total após os itens; cartões responsivos; controle de quantidade acessível por teclado; opção de frete selecionável; CTA de checkout; link para completar endereço quando necessário. Em mobile, ações ficam em coluna.

## Limitações atuais

Checkout e cotação permanecem sob a feature `checkout`, mas cálculo autoritativo de preço/estoque e idempotência precisam ser garantidos pelo backend. Cartões reutilizados ainda têm dependências legadas.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

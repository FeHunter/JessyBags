# Pedidos do cliente

**Feature:** `src/features/customers/orders`. **Rota:** `/Minhas-Compras` (protegida por autenticação).

## Responsabilidades

`OrdersRepository` lê pedidos e itens relacionados com filtro por usuário e executa cancelamentos pelas Edge Functions existentes. `orderPresentation` concentra formatação pura. `useOrdersViewModel` coordena carregamento, ordenação, cancelamento e invalidação. `OrdersView` e `OrderCardView` apresentam lista, estado vazio/erro, resumo, itens e estado de envio/pagamento.

## Contrato e privacidade

A consulta e a busca por NSU restringem usuário e pedido no banco. A UI nunca considera parâmetros do navegador prova de pagamento. A ação de contato externo não está incluída.

## Design e UX

Lista cronológica com status em destaque, cartão de pedido, detalhes essenciais, loading/erro/vazio explícitos e confirmação antes de cancelar. Layout de uma coluna em mobile e lista mais compacta em desktop.

## Limitações

Cancelamentos dependem de autorização e validação do backend. O cartão apresenta os campos disponíveis no registro de pedido e envio; novos estados devem ser alinhados ao contrato do servidor.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

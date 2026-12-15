# Confirmação de pagamento

**Feature:** `src/features/customers/checkout/confirmation`. **Rota:** `/Pagamento-Confirmado` (autenticação obrigatória).

## Responsabilidades e fluxo

`PaymentConfirmationRepository` consulta pedido via API pública de `customers/orders`, que limita o resultado ao usuário autenticado e NSU. `usePaymentConfirmationViewModel` trata NSU ausente, carregamento, erro e status. `PaymentConfirmationView` mostra sucesso somente quando o registro do servidor informa pagamento `paid`; demais estados aparecem como processamento ou pendência.

## UX e contrato

A tela não confia em `receipt_url` nem em status recebidos na query string. Enquanto status for pendente, a consulta é atualizada periodicamente. Erros permitem tentar novamente; detalhes só aparecem após confirmar acesso ao registro.

## Limitações

A confirmação final depende da consistência do webhook/backend de pagamento. Acesso exige sessão autenticada.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

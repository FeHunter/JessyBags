# Feature: Frete e entrega

## Domínios
Separar cálculo de opção de frete usado por comprador (cart/checkout) da operação administrativa de envio/rastreamento (`/Entregas`). Compartilham contratos de entrega, mas não responsabilidades e permissões.

## Atual
`VerifyShippingOptions` chama Supabase Edge Function `calculateShippingFee`; seleção é gerida por CartPage. Administração tem `Shipping.jsx`, componentes de painel, tracking, modal e progress bar.

## MVVM proposto
Checkout chama um Shipping quote repository restrito a cotação; gestão usa `ShippingManagementRepository`. Model normaliza carrier, serviço, custo e prazo. Views não conhecem Frenet/Supabase.

## Estados e riscos
Cotação pendente, endereço inválido, sem serviços, erro externo, opção selecionada expirou e tracking indisponível. Backend deve validar CEP, pacote, preço e validade da opção no checkout. Legados: `services/frenet`, `components/Shipping`, `pages/Adm/Shipping`, seletor em CartPage. Confirmar provedor atual e papel de Firebase/Supabase.

## Design/frontend
Separação entre painel administrativo, catálogo admin e entregas está em [admin-design.md](./admin-design.md).

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

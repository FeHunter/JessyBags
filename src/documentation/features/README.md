# Features por rota

O inventário detalhado do legado, destino e estado de cada pasta de `src/pages` está em [pages-feature-inventory.md](../pages-feature-inventory.md). A migração física das telas está concluída: `src/pages` foi removida e os módulos estão agrupados sob `src/features/customers`, `src/features/admin` e `src/features/sales-affiliates`. Veja o [plano completo](../feature-reorganization-plan.md) para as pendências funcionais.

## Cliente

- [Home](./home.md) — migrada para `features/customers/home`.
- [Catálogo](./catalog.md) — `features/customers/catalog`; lista/filtro migrados, ações de cards em transição. [Wireframe](./catalog-design.md).
- [Produto](./product.md) — `features/customers/product`; leitura e ações de produto conectadas a ViewModels. [Wireframe](./product-design.md).
- [Carrinho](./cart-checkout.md) — `features/customers/cart`; consulta, quantidades, totais e checkout conectados. [Wireframe](./commerce-design.md).
- [Favoritos](./favorites.md) — `features/customers/favorites`; leitura/filtro migrados. [Wireframe](./favorites-design.md).
- [Autenticação](./auth.md) — `features/customers/auth`; login e sessão centralizada migrados, recuperação de senha pendente. [Wireframes](./auth-design.md).
- [Pedidos](./orders.md) — `features/customers/orders`; consulta e cancelamento pelo repository/ViewModel. [Wireframe](./commerce-design.md).
- [Confirmação de pagamento](./checkout-confirmation.md) — `features/customers/checkout/confirmation`; status consultado no backend e protegido por autenticação. [Wireframe](./commerce-design.md).
- [Conta](./account.md) — migração MVVM conectada; componentes de formulário legados foram substituídos. [Wireframe](./commerce-design.md).
- [Sobre](./about.md) — migrada para `features/customers/about`. [Wireframe](./content-design.md).
- [Termos de uso](./terms-of-use.md) — migrada para `features/customers/terms-of-use`. [Wireframe](./content-design.md).

## Administração e vendas afiliadas

- [Dashboard admin](./admin.md) — shell MVVM migrado e rotas protegidas; formulários internos em legado. [Wireframes](./admin-design.md).
- [Catálogo administrativo](./admin-catalog.md) — listagem, filtro e exclusão MVVM; criação e edição ainda usam formulário legado. [Wireframes](./admin-design.md).
- [Gestão de entregas](./shipping.md) — `features/admin/shipping-management`; listagem e atualização via repository/ViewModel, separada da cotação de compra. [Wireframes](./admin-design.md).
- [Afiliados](./affiliates.md) — `features/sales-affiliates/affiliate-registration`; rota desabilitada e formulário sem persistência. [Wireframes](./affiliates-design.md).

## Documentos de referência agrupados

- [Conteúdo legado agrupado](./home-content.md) descreve a transição atual e será reduzido após re-homing de home/sobre/termos.
- [Jornadas de compra e conta](./commerce-design.md) cobre conta, carrinho, pedidos e confirmação.
- [Administração](./admin-design.md) cobre dashboard, catálogo administrativo, conteúdo e entregas.





## Contratos Supabase por feature

O mapeamento de tabelas, RPCs, Edge Functions e limites de autorização por módulo está em [database/feature-data-map.md](../database/feature-data-map.md). O [inventário do projeto](../database/README.md) documenta schema e riscos RLS atuais.


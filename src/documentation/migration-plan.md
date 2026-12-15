# Plano e status da migração MVVM

A migração das telas de `src/pages` para features por público foi executada. Este arquivo registra as regras arquiteturais e o que falta para completar a extração de lógica legada.

## Estrutura aplicada

```text
src/app/router/                         # composição das rotas e guards
src/features/customers/{...}            # experiência de compra e conta
src/features/admin/{dashboard,catalog,shipping-management}
src/features/sales-affiliates/affiliate-registration
src/shared/{layout,lib,ui}/              # infraestrutura e UI compartilhadas
```

`src/pages` não existe mais. Origens e destinos completos constam no [inventário](./pages-feature-inventory.md) e no [plano por feature](./feature-reorganization-plan.md).

## Contratos MVVM

- **View:** layout, acessibilidade e eventos; sem chamadas diretas a SDK, banco, RPC ou Edge Function.
- **ViewModel:** estado, ações, mutations, invalidação, navegação e coordenação de dependências públicas.
- **Model:** regras de domínio puras, validação e formatação independente da UI.
- **Repository:** encapsula fontes externas, filtros de usuário/autorização e mapeamento de erros.
- **Index público:** exports consumidos por router ou outra feature; sem deep imports entre features.

## Estado migrado

- Rotas clientes estão sob `customers`: autenticação, conta, home, catálogo, produto, favoritos, carrinho, checkout/confirmação, pedidos, sobre e termos.
- Admin está dividido em dashboard, catálogo e gestão de entregas.
- Afiliados foi movido para `sales-affiliates/affiliate-registration`, mas segue sem rota e sem persistência.
- Features de carrinho, pedidos, confirmação e expedição foram implementadas com Views, ViewModels e repositories.
- Avaliações exibem estado vazio porque ainda não existe contrato de dados observado. Não exibir números ou depoimentos simulados.

## Próximas fatias

1. Extrair o `AddItemForm` para model, repository e ViewModel em `admin/catalog`, incluindo upload e tratamento de falhas parciais.
2. Criar `admin/content-management` para os formulários de conteúdo e settings atualmente compostos pelo dashboard.
3. Remover mutações legadas de cartões no catálogo e favoritos.
4. Projetar operação transacional para sincronizar atualizações de envio e pedido.
5. Aprovar regras, consentimento e persistência de afiliados antes de habilitar o cadastro.
6. Completar recuperação de senha e documentar o contrato de avaliações se esses fluxos forem necessários.

## Validação

Foi executado `npm run build` e o build de produção passou. Vite mostrou aviso de chunk JavaScript acima de 500 kB. Nenhum teste automatizado foi adicionado/executado. A validação de comportamento visual ainda precisa ser feita manualmente nas jornadas listadas acima.

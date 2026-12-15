# Feature: Administração (`/Admin`)

## Origem e destino
`src/pages/Adm/AdmPage.jsx` foi substituída pelo shell `src/features/admin/dashboard/views/AdminDashboardView`. O router aplica `RequireAdmin` antes de renderizar. A feature `admin` não é dona de regras de catálogo, conteúdo ou entrega; compõe suas subfeatures.

## Responsabilidades e ações
- `AdminAccessRepository.verifyPermission(email)` consulta a Edge Function `adminActions` com a ação `verifypermission`.
- `RequireAdmin` aguarda sessão/permissão, permite acesso validado e bloqueia/redireciona usuários não autorizados.
- `useAdminDashboardViewModel` mantém seção ativa e estado recolhido/expandido da navegação.
- `AdminDashboardView` apresenta navegação semântica e compõe formulários/áreas.
- Áreas de destino: `features/admin/admin-catalog`, `features/admin/content-management` e `features/shipping-management`.

## Estado de migração
O shell, catálogo e gestão de entrega estão sob `features/admin`. Catálogo e expedição usam ViewModels/repositories, mas criação/edição ainda reutiliza `AddItemForm`; formulários de configuração continuam componentes legados no dashboard. Removida a referência inválida `addNewProduct` que quebrava a renderização de cadastro.

## Estados e segurança
Verificando sessão/permissão, acesso permitido, negado e falha na Edge Function. O backend mantém a autorização efetiva; esconder a rota ou menu não é controle de acesso suficiente. Revalidar papéis nas mutations das subfeatures.

## UI/UX
Dashboard responsivo com navegação lateral desktop e navegação em grade no mobile; seção atual usa `aria-current`. Ver [admin-design.md](./admin-design.md).

## Próximas subfeatures
- `admin-catalog`: migrar criação/edição, upload, tags e exclusão com contrato de rollback.
- `content-management`: mover formulários de home, sobre, contato, botões e termos.
- `shipping-management`: migrar despacho/rastreamento sem misturar cálculo de frete da compra.

## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

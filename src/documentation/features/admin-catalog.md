# Feature: Catálogo administrativo

**Origens:** `src/pages/Adm/RegisterProductPage` e a aba de `EditProductPage` dentro de `AdmPage`. **Destino:** `src/features/admin/catalog`.

## Escopo
Criar, pesquisar, editar e remover anúncios do brechó, incluindo preço, estoque, atributos, tags e imagens. Separada do `catalog` público: autorização, comandos e formulários administrativos não devem vazar para o cliente.

## Ações e responsabilidades
- `CreateProductView` inicia cadastro e submete estado do formulário.
- `AdminCatalogView` pesquisa, abre item para edição e apresenta confirmação de exclusão.
- ViewModels controlam seleção, validação, pending/error/success e atualização de queries.
- Model valida invariantes de produto e transforma dados de formulário para o contrato persistido.
- `AdminProductRepository` lê catálogo de edição e chama operações autorizadas para create/update/delete e upload.
- Dashboard `features/admin` apenas navega/compõe esta feature.

## Contratos a confirmar
Fonte atual de lista: `storeTest_itens`; remoção via Edge Function `delete_product_id`; formulário `AddItemForm` concentra upload e escrita. Confirmar criação/edição, ordem dos uploads, normalização de tags, forma de rollback parcial, RLS e papel admin antes de mover as chamadas.

## UI/UX
Ver [wireframes de administração](./admin-design.md). Lista/filtro e detalhe de formulário usam painel responsivo; exclusão deve mostrar nome do item e confirmação, estado pending e feedback. Upload mostra progresso e erro por arquivo.

## Migração
A aba “Produtos” de `features/admin/dashboard/views/AdminDashboardView` usa `AdminCatalogView`, `useAdminCatalogViewModel` e `AdminProductRepository` para listar, filtrar, selecionar e remover produtos. A leitura usa React Query; exclusão chama a Edge Function `adminActions` e invalida a consulta apenas após confirmação do servidor. `AddItemForm` é usado para criação e edição e mantém upload, alterações de produto, atributos, tags e looks no legado.

## Observação do código legado
`RegisterProductPage` referenciava `addNewProduct` sem definição; a prop foi removida, pois `AddItemForm` gerencia seu próprio submit. A rota exige `RequireAdmin`. A lista da aba Produtos não importa mais `EditProductPage`; a edição continua no `AddItemForm` legado até o contrato de escrita/upload ser migrado.


## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

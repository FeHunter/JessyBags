# Feature de rota: Termos de uso

**Origem:** `src/pages/User/TermsOfUse`. **Destino:** `src/features/customers/terms-of-use`. **Rota:** `/Termos-de-uso`.

## Responsabilidades e ações
- View apresenta nome da loja, termos em sequência e estado de carregamento/erro/vazio.
- ViewModel combina `home_config` (nome da loja) com `get_terms_of_use`.
- Repository é leitura pública; model pode formatar numeração/ordem, sem alterar texto jurídico.
- `TermCard` passa a componente local da feature; edição vive em `features/admin/content-management` e precisa manter trilha de autorização.

## Estado atual e migração
A rota usa a View, repository, ViewModel e `TermCard` da própria feature. Query keys foram preservadas; definir invalidação compartilhada quando conteúdo for editado no futuro.

## UI/UX
Wireframe da página em [content-design.md](./content-design.md): título/nome e uma coluna legível de cartões numerados. Texto jurídico não deve ser truncado nem escondido em accordion por padrão.

## Aceite
Preservar ordem e conteúdo exato; dados ausentes mostram estado explícito; edição refletida após invalidação de cache.


## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

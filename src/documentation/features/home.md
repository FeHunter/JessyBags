# Feature de rota: Home

**Origem:** `src/pages/User/HomePage`. **Destino:** `src/features/customers/home`. **Rota:** `/`.

## Responsabilidades e ações
- View compõe banner principal, serviços, destaques, promoção secundária e lançamentos.
- ViewModel lê a configuração da home, combina defaults e converte o clique em promoção para navegação de catálogo.
- Repository obtém configuração (`home_config`); model normaliza configurações incompletas e ações de campanha.
- Catálogo continua dono de preço, disponibilidade, favoritos e carrinho; home não deve duplicar essas regras.

## Estado atual e migração
A rota renderiza `features/customers/home/views/HomeView`; repository e ViewModel são próprios. Query key `['content','home-config']` foi preservada. Alguns widgets/cards ainda usam integrações antigas.

## UI/UX
Usar a seção Home do [wireframe de conteúdo](./content-design.md) e os [tokens globais de marca](../design-system.md). A paleta padrão do formulário de configurações deriva de `APP_SETTINGS.theme`; a paleta `color_pallet` publicada continua sendo uma personalização remota explícita. Estados de conteúdo ausente devem cair em defaults seguros; imagens, textos e CTA devem ter descrições/labels acessíveis.

## Aceite da migração
Cada bloco opcional tolera configuração nula; clique da campanha mantém URL de busca/promo; a View não lê SDK; widgets de produto acessam apenas API pública de catálogo.


## Contratos Supabase
Veja [base de dados por feature](../database/feature-data-map.md), [schema](../database/schema.md) e [RLS/funções](../database/security-and-functions.md).

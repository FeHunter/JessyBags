# Dados por feature

Mapa de consumo esperado das features no frontend. As Policies/RPCs podem expor mais do que este mapa por causa dos riscos documentados em [RLS e funções](./security-and-functions.md). Cada linha deve ser consultada pelo repository da feature; Views não devem importar cliente Supabase.

| Feature | Tabelas principais | RPC / Edge Function | Limites e autorização |
|---|---|---|---|
| `customers/auth` | Supabase Auth | `userProfileForm`, `userAddressForm` | Edge Functions exigem JWT; `storeTest_user` usa `user_uid`. Nunca confiar em metadados editáveis para papel admin. |
| `customers/account` | `storeTest_user`, `storeTest_admin` (checagem admin) | `userProfileForm`, `userAddressForm`, `adminActions/verifypermission` | Perfil/endereço por usuário; resposta de permission check não deve revelar lista de admins. |
| `customers/home` | `storeTest_site_options`, catálogo, tags/promoções | `readDb/home_config`, `get_latest_products`, `get_all_actived_sales_tags` | Conteúdo de home público; `readDb` usa credencial privilegiada e tem cache público. |
| `customers/catalog` | `storeTest_itens`, `storeTest_attributes`, tags, promoções | `get_all_products`, `get_latest_products`, `get_all_actived_sales_tags`, `readDb` | Somente produtos publicáveis; verificar escopo da RPC e política pública de catálogo. |
| `customers/product` | `storeTest_itens`, `storeTest_attributes`, `storeTest_sugestion_look`, tags | `get_product_full`, `get_user_product_state`, `userProductActions` | Produto público; favoritos/carrinho devem ser derivados de `auth.uid()`, sem UID arbitrário. |
| `customers/favorites` | `storeTest_favorites`, `storeTest_itens` | `get_favorited_itens` ou leitura direta | Tabela restringe ao owner; RPC `SECURITY DEFINER` aceita UUID externo e o proxy `readDb` é inseguro. |
| `customers/cart` | `storeTest_user_cart`, `storeTest_itens` | `get_user_cart_products`, `add_to_cart_with_stock_check`, `userProductActions` | RLS nas leituras/escritas diretas limita `user_uid`; RPC de leitura não verifica identidade e proxy aceita `params.id`. |
| `customers/checkout` | `storeTest_orders`, `storeTest_order_item`, `storetest_shipping`, `storeTest_itens_sold`, catálogo | `infinitePayCheckOut`, `validate_and_reserve_stock`, `webhook-infinitepay` | Checkout valida/reserva estoque no servidor; status pago deve vir do webhook. `storeTest_orders` possui SELECT permissivo para todo usuário autenticado. |
| `customers/orders` | `storeTest_orders`, `storeTest_order_item`, `storetest_shipping`, `storeTest_itens` | `get_user_orders`, `deleteOrde`, `cancelPaidOrder` | Acesso direto deve filtrar por usuário; policy SELECT ampla e RPC/proxy com user id externo são riscos críticos. |
| `customers/about` | `storeTest_about_me_posts` | `readDb/get_about_me_posts`, `adminActions/about_me_posts` | Tabela sem policies; leitura atual pode depender de proxy service-role. |
| `customers/terms-of-use` | `storeTest_terms` | `readDb/get_terms_of_use`, `adminActions/terms_of_use` | SELECT público e escrita admin. |
| `admin/dashboard` | `storeTest_admin`, `storeTest_site_options` | `adminActions/verifypermission`, `adminActions/sitesettings` | Usar Edge Function para verificação de permissão. Policy pública em admins revela emails. |
| `admin/catalog` | produtos, atributos, tags, promoções, joins | `createProduct`, `adminActions/delete_product_id`, `adminActions/delete_images` | Edge Functions exigem JWT e checagem admin; cadastro legado ainda utiliza fluxo antigo. |
| `admin/shipping-management` | `storeTest_orders`, `storetest_shipping`, itens do pedido e perfil | atualizações em repository/Edge Functions | RLS tem regra admin e owner; duas gravações sequenciais podem divergir. |
| `sales-affiliates/affiliate-registration` | Nenhuma | Nenhuma | Sem tabela ou Edge Function; submissão não persiste e não há rota ativa. |

**Cuidado:** este mapa descreve intenção funcional e chamadas observadas, não autorização garantida. A garantia deve existir no RLS/Edge Function/transaction de backend e ser validada contra o usuário autenticado.

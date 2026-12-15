# RLS, funções e Edge Functions

**Snapshot observado:** 2026-10-26. Este é um inventário de produção somente leitura, não substitui revisão de migration nem de código antes de mudanças.

## RLS e policies por domínio

RLS está habilitado nas 18 tabelas `public` inspecionadas. Em Postgres/Supabase policies permissivas se combinam por OR; uma regra adicional com `USING (true)` pode anular na prática o escopo de uma policy de owner.

| Tabela(s) | Policies observadas |
|---|---|
| `storeTest_itens`, `storeTest_attributes`, `storeTest_itens_tags`, `storeTest_tags`, `storetest_sales_tags`, `storetest_sales_and_tags` | SELECT público; INSERT/UPDATE/DELETE condicionado ao email autenticado existir em `storeTest_admin`. |
| `storeTest_itens_sold` | SELECT público. |
| `storeTest_favorites` | SELECT/UPDATE/DELETE restritos a `user_uid = auth.uid()`; INSERT exige o mesmo. Policies de leitura/alteração algumas estão atribuídas a `public`, mas o predicado ainda exige UID do usuário. |
| `storeTest_user_cart` | SELECT/INSERT/UPDATE/DELETE autenticados com `user_uid = auth.uid()`; UPDATE também confere `WITH CHECK`. |
| `storeTest_user` | usuário pode inserir/ler/atualizar seu próprio `user_uid`; leitura ampla adicional disponível para admin via email. INSERT policy está atribuída a `public`, com check de UID próprio. |
| `storeTest_orders` | INSERT/UPDATE/DELETE e policy `read if owner` verificam `user_id = auth.uid()`. Há também policy SELECT `allow read for ownership checks` com `USING (true)` para todo role `authenticated`, que libera leitura de qualquer linha da tabela. |
| `storeTest_order_item` | operações owner usam `user_id = auth.uid()`. |
| `storetest_shipping` | owner/admin podem ler; policy ALL de escrita exige email admin; a política de owner relaciona `order_id` a pedido com `user_id = auth.uid()`. |
| `storeTest_site_options`, `storeTest_terms` | SELECT público/anon; gravação condicionada a email em `storeTest_admin`. |
| `storeTest_admin` | SELECT `USING (true)` para role `public`; expõe emails cadastrados a clientes da Data API. |
| `storeTest_about_me_posts`, `storeTest_sugestion_look` | RLS habilitado sem policies observadas (advisor `rls_enabled_no_policy`); acesso direto pela Data API não tem regra de linha que permita leitura ou escrita. |
| `storage.objects` | leitura pública no bucket `storeTest_Images`; INSERT/UPDATE/DELETE autenticados com email cadastrado como admin e bucket correto. |

### Grants de tabela e execução de RPC

Consultei `information_schema.role_table_grants`: as roles `anon`, `authenticated` e `service_role` têm `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `REFERENCES`, `TRIGGER` e `TRUNCATE` concedidos nas 18 tabelas de `public`. A RLS continua aplicando os filtros de linha nas tabelas com RLS; esses grants amplos aumentam o impacto de uma policy incorreta e não seguem privilégio mínimo.

A auditoria de `has_function_privilege` constatou `EXECUTE` para `anon` e `authenticated` em todas as 21 assinaturas de função `public` (incluindo sobrecargas). Isso não significa que todas as chamadas consigam efetuar alterações — funções `SECURITY INVOKER` ainda dependem de RLS e grants das tabelas —, mas cada função acessível deve validar identidade/argumentos e ter grants restritos quando for privada. Seis dessas assinaturas são `SECURITY DEFINER` e compõem o achado de alto risco abaixo.

## Achados prioritários

### Crítico — leitura de pedidos e dados pessoais

`storeTest_orders` tem policy `SELECT USING (true)` para `authenticated`. Como policies permissivas são combinadas por OR, ela se soma à regra de owner e remove a proteção por usuário da leitura direta. O cliente não deve presumir que o filtro de UI ou do repository protege a linha.

### Crítico — RPCs de usuário expostas por `readDb`

Edge Function `readDb` está implantada com `verify_jwt=false`, usa secret `SERVICE_ROLE_KEY_SUPABASE` no servidor e não autentica o request antes de executar os recursos. Recursos `get_favorites_products`, `get_cart_products` e `get_user_orders` aceitam `params.id` vindo da URL e repassam como `p_user_uid` para RPCs `SECURITY DEFINER` que não checam `auth.uid()`. Isso permite solicitar dados por UID arbitrário sem login. A função também responde com `Cache-Control: public, s-maxage=3600` para todas as resources, incluindo essas respostas personalizadas, criando risco adicional de cache compartilhado.

A lista de recursos autorizados observada é `home_config`, `get_latest_products`, `get_product_full`, `get_favorites_products`, `get_all_products_list`, `get_all_actived_sales_tags`, `get_cart_products`, `get_user_orders`, `get_about_me_posts` e `get_terms_of_use`. A allowlist de nomes restringe endpoints possíveis, mas não autoriza identidade nem dono dos dados.

### Alto — dados de administrador

`storeTest_admin` permite SELECT público de todos os emails. Policies admin em várias tabelas também consultam essa lista pelo email. Revisar se o frontend precisa de qualquer leitura da lista; preferir função de verificação administrativa que não revele a tabela.

### Alto — funções `SECURITY DEFINER`

O advisor encontrou seis funções do schema `public` executáveis por `anon` e `authenticated`: `get_all_products()`, `get_favorited_itens(uuid)`, `get_product_full(bigint)`, `get_user_cart_products(uuid)`, `get_user_orders(uuid)` e `get_user_product_state()`. `get_all_products`, `get_product_full` e `get_user_product_state` são leituras de catálogo/estado; `get_favorited_itens`, `get_user_cart_products` e `get_user_orders` aceitam identidade fornecida pelo chamador e não referenciam `auth.uid()` em seus corpos observados. Separadamente do RLS, acesso `EXECUTE` precisa ser reduzido ou os corpos precisam derivar e validar usuário autenticado.

### Outros itens do advisor

- 19 ocorrências de funções sem `search_path` fixo; duas funções `SECURITY DEFINER` (`get_user_orders`, `get_user_product_state`) configuram `search_path=public`, as demais funções sinalizadas devem ser revisadas com qualificação de objetos e path seguro.
- Proteção contra senhas vazadas desativada no Auth.
- `storeTest_about_me_posts` e `storeTest_sugestion_look` sem policy, embora RLS esteja ativo.

Remediação exige planejar autorização, comportamento cliente, invalidar cache e aplicar migration controlada. Nenhum desses achados foi alterado durante esta tarefa.

## Funções SQL/RPC observadas

**Catálogo/consulta:** `get_all_products()`, `get_latest_products(limit_count)`, `get_new_products(limit_count)`, `get_new_products_3(limit_count)`, `get_product_full(p_product_id)`, `get_product_active_sales_tags(p_item_id)`, `get_all_actived_sales_tags()`, `get_similar_products(...)` (duas sobrecargas).

**Conta e carrinho:** `get_user_product_state()`, `get_favorited_itens(p_user_uid)`, `get_user_cart_products(p_user_uid)`, `add_to_cart_with_stock_check(...)` (duas sobrecargas).

**Pedidos e estoque:** `create_product(...)` (duas sobrecargas), `validate_and_reserve_stock(p_items)`, `reserve_product_stock(p_product_id,p_quantity)`, `return_product_stock(p_product_id,p_quantity)`, `expire_orders()` e `get_user_orders(p_user_uid)`.

Ajustar sempre à assinatura exata retornada pelo projeto; a lista inclui sobrecargas que não podem ser chamadas apenas pelo nome.

## Edge Functions ativas

Lista e flags de JWT consultadas no projeto conectado. As functions são runtime remoto; mudanças aqui não atualizam deployment.

| Function | JWT obrigatório | Uso observado no projeto |
|---|---:|---|
| `readDb` | Não | Proxy de leitura com allowlist e uso de service role; inclui recursos públicos e de usuário. Ver achado crítico acima. |
| `webhook-infinitepay` | Não | Webhook que atualiza pagamento/itens vendidos/envio. Deve validar autenticidade conforme o contrato do provedor, pois não usa JWT de usuário. |
| `userProfileForm` | Sim | Atualiza perfil e imagem do usuário autenticado. |
| `userAddressForm` | Sim | Valida e salva endereço do usuário autenticado. |
| `infinitePayCheckOut` | Sim | Valida e reserva estoque, calcula preço/frete e solicita checkout InfinitePay. |
| `calculateShippingFee` | Sim | Calcula opções de envio via serviços integrados. |
| `userProductActions` | Sim | Ações de favorito e carrinho, incluindo quantidade, com usuário autenticado. |
| `createProduct` | Sim | Upload e criação de produto; código obtém usuário e consulta permissão admin. |
| `adminActions` | Sim | Settings e conteúdo admin, exclusão de produto/imagens e verificação de permissão. |
| `deleteOrde` | Sim | Cancela/exclui pedido e atualiza estoque. |
| `cancelPaidOrder` | Sim | Marca cancelamento de pedido pago e expedição. |

As Edge Functions usam secrets de runtime, incluindo service-role e integrações externas; secrets não devem ser copiados para cliente ou documentação.

## Snapshot de plataforma

Projeto `ACTIVE_HEALTHY`, PostgreSQL 17.6. A consulta não encontrou views ou triggers de aplicação em `public`. Extensões instaladas relevantes: `uuid-ossp`, `pgcrypto`, `pg_stat_statements`, `supabase_vault` e `pg_cron`. Migration registrada pelo MCP: `20260425184708 fix_expire_orders_paid_amount_check`.

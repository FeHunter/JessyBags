# Schema do projeto

Inventário de `public` observado em 2026-10-26. Todas as 18 tabelas listadas têm RLS habilitado. Os nomes mistos (`storeTest_*`) são case-sensitive no SQL e devem manter aspas quando usados como identificador SQL. `?` indica coluna anulável nos metadados; JSONB representa estrutura/documento, não um schema tipado pelo banco.

## Catálogo e merchandising

| Tabela | Colunas relevantes | Relações/uso |
|---|---|---|
| `storeTest_itens` | `id`, `name`, `about`, `price`, `status`, `stock`, `insertion_date`, `cover_img`, `segund_img`, `images` JSONB, `similar_to_look` JSONB, `look_image` JSONB, `shipping_height/width/length/weight` text, `shipping_isFragile` | Produto principal; `status` aceita `disponivel` ou `sem estoque`; estoque default 0. |
| `storeTest_attributes` | `id`, `item_id`, `size` JSONB, `colors` JSONB | FK para produto; `item_id` unique. |
| `storeTest_tags` | `id`, `name` | Tags editoriais. |
| `storeTest_itens_tags` | `id`, `item_id`, `tag_id` | Associação de produto e tag; FKs para ambas. |
| `storetest_sales_tags` | `id`, `tag_name`, `active`, `sales_off`, `created_at`, `updated_at`, `created_by_uid` | Descontos promocionais; criador referencia `storeTest_user.user_uid`. |
| `storetest_sales_and_tags` | `id`, `item_id`, `sales_tag_id` | Associação promoções/produtos. |
| `storeTest_itens_sold` | `id`, `item_id`, `status`, `order_id` | Reserva/venda de produto; status `order` ou `sold`. |
| `storeTest_sugestion_look` | `id`, `main_item_id`, `recommendation_item_id`, `look_img` | Relação N:N entre peças para sugestão de look; RLS sem policies observadas. |

## Cliente e conteúdo

| Tabela | Colunas relevantes | Relações/uso |
|---|---|---|
| `storeTest_user` | `id`, `user_uid`, `address` JSONB, `profile` JSONB | Perfil/endereço; `user_uid` UUID unique. `profile` guarda nome, telefone e `photo_url` segundo comentário da coluna. |
| `storeTest_user_cart` | `id`, `user_uid`, `item_id`, `quantity` | Carrinho; FK para produto. Owner é `user_uid`. |
| `storeTest_favorites` | `id`, `user_uid`, `item_id` | Favoritos; FK para produto. |
| `storeTest_about_me_posts` | `id`, `title`, `text`, `files` JSONB, `intern_id`, `config_id` | Conteúdo “Sobre”; RLS sem policies observadas. |
| `storeTest_terms` | `id`, `title`, `text`, `intern_id`, `updated_at`, `config_id`, `files` JSONB | Termos públicos e edição admin. |
| `storeTest_site_options` | `id`, `color_pallet` JSONB, `site_name`, `config_id`, `home_page` JSONB, `social_networks` JSONB, `additional_buttons` JSONB, `owner_uid`, `admins` JSONB, `address_store` JSONB, `version` | Configurações globais e conteúdo da home; `config_id` default 1 e unique. |
| `storeTest_admin` | `id`, `email` | Allowlist administrativa referenciada por policies e funções. Policy observada permite leitura pública do conteúdo da tabela. |

## Pedidos e expedição

| Tabela | Colunas relevantes | Relações/uso |
|---|---|---|
| `storeTest_orders` | `id`, `user_id`, `order_nsu`, `paymente_status`, `created_at`, `updated_at`, `total_price`, `shipping_status`, `invoice_slug`, `amount`, `paid_amount`, `installments`, `capture_method`, `transaction_nsu`, `receipt_url`, `delivery_address` JSONB, `payment_url`, `expires_at` | Pedido pertence a `user_id`; NSU é unique; status pagamento `processing/paid/failed`; status envio `pending/ready_to_ship/in_transit/delivered/canceled`. |
| `storeTest_order_item` | `id`, `order_id`, `product_id`, `product_name`, `unit_price`, `quantity`, `user_id` | Snapshot de produto no momento da compra; FKs para pedido e produto. |
| `storetest_shipping` | `id`, `order_id`, `order_nsu`, `status`, `ready_for_label`, `label_generated`, `frenet_shipment_id`, `tracking_code`, `label_url`, `shipping_service_code`, `carrier_name`, `shipping_price`, `estimated_delivery_days`, `created_at`, `updated_at`, `tracking_url`, `estimated_delivery_date` | Expedição vinculada ao pedido; uma FK para `storeTest_orders.id`. |

## Storage, RPC e integridade

`storage.buckets` contém o bucket `storeTest_Images`, com `public=true`, sem limite de tamanho nem lista de MIME types configurados. `storage.objects` guarda os arquivos; as policies deste app permitem leitura pública no bucket e exigem admin para upload/update/delete.

FKs ligam carrinho/favoritos/atributos/tags/promoções/itens vendidos a produtos; pedidos a linhas e envio; itens do pedido também guardam `user_id`. As funções transacionais de estoque são `validate_and_reserve_stock`, `reserve_product_stock`, `return_product_stock`, `add_to_cart_with_stock_check` e `expire_orders`.

Há índices únicos redundantes observados: favoritos têm dois índices iguais em `(user_uid, item_id)`, carrinho também tem dois índices iguais na mesma combinação, `storeTest_user.user_uid` tem dois únicos e `storeTest_attributes.item_id` tem dois únicos. Eles preservam unicidade, mas duplicam custo de escrita e armazenamento; revisar em migration futura com cuidado para não remover o único índice usado por `ON CONFLICT`.

No schema `public`, a consulta não encontrou views nem triggers de aplicação. O Supabase listou como instalada `uuid-ossp`, `pg_stat_statements`, `supabase_vault`, `pgcrypto` e `pg_cron`, além do `plpgsql` padrão; o projeto também disponibiliza extensões adicionais não instaladas.

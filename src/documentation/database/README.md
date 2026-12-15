# Supabase — Virtual_Store

**Projeto:** `Virtual_Store` (`jrxdgxvgbwkzclwryzmn`), região `sa-east-1`, estado `ACTIVE_HEALTHY`, PostgreSQL 17.6. **Inspeção:** 2026-10-26 via Supabase MCP em modo somente leitura.

Este inventário descreve o estado remoto observado. Não é migration nem garantia de que políticas e funções não mudaram desde a data acima. As tabelas do schema `public` foram inventariadas; tabelas internas de schemas `auth`, `storage`, `vault` e extensões só aparecem quando necessárias ao contrato do app. Nenhum dado de clientes, credencial ou secret foi copiado para os documentos.

## Documentação

- [Schema, tabelas e relações](./schema.md)
- [RLS, funções e Edge Functions](./security-and-functions.md)
- [Mapa por feature](./feature-data-map.md)

## Configuração cliente

- `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` são lidos em `src/shared/lib/supabaseClient.js`.
- O frontend ainda usa a chave legacy `anon`. A documentação de migração informa que `anon`/`service_role` permanecem operantes até o fim de 2026; planejar migração coordenada para publishable/secret e variáveis correspondentes nas Edge Functions antes do prazo, sem trocar chaves isoladamente ([guia oficial](https://supabase.com/docs/guides/getting-started/migrating-to-new-api-keys)).
- `service_role` e demais secrets existem somente no ambiente de Edge Functions; nunca inserir em `src`, `AppSettings.js` ou variáveis `VITE_*`.
- `src/shared/config/AppSettings.js` é fonte única para configurações públicas do produto, como nome de exibição, Firebase Web config, bucket público de imagens e chave/texto de consentimento local. Nomes de tabelas, RPCs e payloads permanecem nos repositories/contratos de dados.
- O bucket de imagem `storeTest_Images` está público para leitura. O banco observou políticas que restringem upload/alteração/exclusão a administradores.

## Snapshot de saúde e segurança

O advisor Supabase de segurança, consultado em 2026-10-26, apontou: duas tabelas com RLS habilitado sem policies; 19 ocorrências de `search_path` mutável em funções; 6 funções `SECURITY DEFINER` executáveis por `anon` e por `authenticated`; proteção contra senha vazada desativada. A inspeção de grants observou privilégios de tabela amplos para `anon` e `authenticated` nas 18 tabelas públicas e `EXECUTE` para `anon` nas 21 funções públicas. Além desses avisos automáticos, a revisão de policies e do código implantado encontrou leitura ampla em `storeTest_orders` para qualquer usuário autenticado e um endpoint público `readDb` que executa RPCs de usuário com `service_role` usando um UUID recebido do cliente sem autenticar o chamador. Ver detalhes e prioridade em [RLS e funções](./security-and-functions.md).

Não alterei políticas, funções, dados nem configurações do Supabase. Trate os itens como riscos a corrigir em trabalho próprio com revisão e migration segura.

## Mudança próxima da Data API

Na inspeção, a Supabase anunciou que tabelas novas deixarão de ser expostas automaticamente à Data API em todos os projetos a partir de **2026-10-30**. Ao criar tabelas, confirmar a exposição no dashboard e conceder apenas os privilégios necessários; RLS continua sendo controle separado por linha. Ver [changelog sobre exposição de tabelas](https://supabase.com/changelog/45329-breaking-change-tables-not-exposed-to-data-and-graphql-api-automatically).

## Estado de migrations

O MCP retornou uma migration registrada: `20260425184708 — fix_expire_orders_paid_amount_check`. O repositório local não apresentou pasta `supabase/migrations` na busca desta inspeção; antes de qualquer mudança de banco, deve-se estabelecer versionamento local e conciliar o estado remoto.

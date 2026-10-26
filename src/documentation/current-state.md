# Estado atual e diagnóstico

## Visão geral

O código está organizado por tipo técnico: `pages`, `components`, `services`, `contexts`, `utils` e `assets`. Isso deixa uma feature distribuída entre diversos diretórios. Exemplo: carrinho em `pages/User/CartPage`, componentes de item em `components/Cart` e `components/user/cart_page`, persistência em `services/supabase` e cálculo/frete em `services/frenet`.

## O que existe

- **Páginas públicas e de compra:** início, lista e detalhe de produto, carrinho, confirmação, favoritos, conta, pedidos, sobre e termos.
- **Administração:** painel, cadastro/edição de produto e gestão de entregas.
- **Afiliados:** cadastro, embora a rota esteja comentada em `App.jsx`.
- **UI compartilhada:** header, footer, layout, cartões de produto, banners, formulários, botões, loaders, tabs e modais.
- **Dados e integrações:** Supabase (auth, consultas, RPC, Edge Functions, Storage), Firebase RTDB/Storage, React Query, Frenet via Supabase e InfinitePay via Edge Function.
- **Estado compartilhado:** contexto de sugestão de looks e cache de servidor do TanStack Query.

## Problemas de organização observáveis

1. Páginas executam busca, transformação, validação, navegação e efeitos de UI no mesmo componente. `CartPage` concentra carrinho, cálculo de total, cálculo de frete, validação para checkout e navegação.
2. Serviços Supabase são genéricos e também contêm operações de domínio (`supabaseActions.jsx`), enquanto outros acessos são feitos diretamente nas páginas (`OrdersPage`).
3. Componentes da mesma responsabilidade estão duplicados ou em caminhos distintos, por exemplo `components/Buttons` e `components/default/buttons`; carrinho em `components/Cart` e `components/user/cart_page`.
4. Convenções inconsistentes: maiúsculas/minúsculas, pluralização, grafias e nomes (por exemplo `ProdcutCard`, `ShippintOptionSelector`, `LookSugestContext`).
5. Há mistura de componentes de feature em `components` globais, e páginas aninhadas possuem seus próprios widgets locais.
6. Rotas e referências ficam em `assets/PagesRoutes.js`, que é uma pasta genérica, e existem caminhos escritos diretamente nos componentes.
7. Há mais de uma fonte de dados (Supabase e Firebase) sem uma camada de domínio que explicite a fonte responsável por cada entidade.
8. Operações retornam `null` ou registram erro no console em vez de um contrato previsível de erro; isso dificulta estados de erro nas Views.
9. `CartPage` mantém estado derivado (total) sincronizado por effects, atualiza o array de itens por mutação e não aplica claramente a atualização de quantidade persistida. Requer teste e decisão funcional ao migrar.
10. `ProductPage` assume estruturas de resposta como `item.similar`; os estados vazio, erro e carregamento precisam ser definidos por contrato.
11. Existem configurações Firebase e credenciais Supabase escritas no código-fonte (`services/firebase/Firebase.js`, `services/supabase/supabaseClient.js`). Antes de reorganizar, migrar configuração para variáveis de ambiente e revisar/rotacionar valores publicados. Chaves públicas de cliente continuam exigindo políticas RLS corretas; segredo privilegiado jamais deve ir para o frontend.
12. Scripts e lint atuais não provam integridade funcional. `package.json` oferece `lint` e `build`; validar regras de negócio e integrações requer testes de feature e revisão manual.

## Limites desta análise

Esta é uma leitura estática dos arquivos. Não foram confirmados contratos do banco, políticas RLS, payloads de Edge Functions, regras comerciais com responsáveis de produto nem fluxos ponta a ponta. Antes de mover cada integração, confirmar os contratos existentes e manter compatibilidade.

## Decisões propostas

- Direção: feature-first, com MVVM dentro de cada feature.
- TanStack Query fica responsável por estado remoto/cache; ViewModels adaptam consultas e mutations para a View. Evitar duplicar dados remotos em `useState`.
- Repositórios agrupam acesso aos provedores, não lógica visual.
- `shared/ui` hospeda apenas UI realmente genérica; componentes de domínio continuam dentro da feature.
- Migração incremental com aliases/re-exports temporários somente quando reduz risco e tem data de remoção.

## Atualização da migração

Desde a análise inicial, auth, catálogo (listagem/filtros) e leitura do detalhe do produto foram conectados ao router novo. Os diagnósticos e os caminhos de origem abaixo descrevem o baseline pré-migração; detalhes do código atual e fronteiras remanescentes estão em cada README da feature.

## Reanálise de `src/pages`

A árvore possui três grupos históricos (`User`, `Adm`, `SalesAfiliates`) e 16 destinos de View/área mapeados no inventário de páginas. O grupo `User` contém 11 diretórios de rota; produto inclui `Details`, `Images` e `EvaluationComments`, e carrinho inclui `OptionSelector`. Esses filhos são componentes internos da feature, não módulos de página separados. `AdmPage` é shell; cadastro/edição de produto, conteúdo administrativo e entregas são subfeatures. `SalesAfiliates/Register` é uma página sem rota ativa e com formulário sem persistência.

Consulte [pages-feature-inventory.md](./pages-feature-inventory.md) para o mapeamento direto e [migration-plan.md](./migration-plan.md) para status e pendências. A migração física está concluída: `src/pages` foi removida, com módulos sob `features/customers`, `features/admin` e `features/sales-affiliates`. Algumas ações/widgets de cards e formulários administrativos ainda retêm integrações legadas.


# Plano completo: agrupamento e migração MVVM das páginas

## Objetivo e decisão de nomes

Este documento substitui a ideia de colocar todas as features diretamente em `src/features`. A camada externa agrupa módulos por público:

- `src/features/customers`: experiência de compra e conta do cliente.
- `src/features/admin`: ferramentas da equipe da loja.
- `src/features/sales-affiliates`: candidatura e operações do programa de afiliados.

Usaremos `customers` (grafia correta de “costumers”), `admin` (grafia correta de “admim”) e `sales-affiliates` (kebab-case e grafia correta de “salesAfiliates”). Esses diretórios são agrupadores; não são camadas MVVM nem devem concentrar lógica de negócio. Cada módulo abaixo deles é uma feature autônoma, com API pública e documentação.

O trabalho executou a migração física das rotas de `src/pages` e criou fatias MVVM para carrinho, pedidos, confirmação de pagamento e gestão de entregas. A movimentação está concluída; contratos/formulários legados e a feature de afiliados ainda têm pendências funcionais descritas no inventário abaixo.

## Estrutura final proposta

```text
src/
  app/
    router/                 # paths e composição; imports só de APIs públicas
    providers/
  features/
    customers/
      auth/
      account/
      home/
      catalog/
      product/
      favorites/
      cart/
      checkout/
        confirmation/
      orders/
      about/
      terms-of-use/
    admin/
      dashboard/
      catalog/
      content-management/
      shipping-management/
    sales-affiliates/
      affiliate-registration/
  shared/
    ui/                      # primitives sem regra de feature
    layout/
    lib/                     # clients de SDK/infra
    hooks/
    assets/
```

Cada feature mantém, conforme necessário, `model/`, `data/`, `viewmodels/`, `views/`, `index.js` e `README.md`. `model` contém regras puras e schemas; `data` implementa repositories/adaptadores e mapeia DTOs; ViewModels são hooks que expõem estado e ações; Views renderizam esse contrato. `index.js` oferece apenas os exports consumidos pelo router ou por outra feature. Documentação de responsabilidade, contratos, estados, wireframes e acessibilidade fica em `src/documentation/features/` e aponta para o módulo correspondente.

Os nomes `admin/catalog` e `admin/shipping-management` são os destinos preferidos para as atuais subfeatures `admin/admin-catalog` e `shipping-management`. Isso alinha a árvore com o agrupador sem criar aliases permanentes. A cotação de frete da compra permanece sob `customers/checkout` ou um módulo compartilhado após confirmação do contrato; ela não deve ser acoplada ao painel de expedição.

## Inventário completo de `src/pages`

| Origem | Rota/uso | Feature destino | Responsabilidade e ações | Estado real atual |
|---|---|---|---|---|
| `pages/User/HomePage` | `/` | `customers/home` | Compor campanhas, serviços, destaques e lançamentos; navegar para busca/catálogo. | View, VM e repository conectados; widgets/cards ainda têm integrações legadas. |
| `pages/User/ProductsList` | `/Lista-De-Produtos/:search` | `customers/catalog` | Buscar, filtrar, ordenar e paginar produtos; encaminhar ações do card. | Leitura, filtros e ViewModel migrados; cards e mutations continuam legados. |
| `pages/User/ProductPage` (`Details`, `Images`, `EvaluationComments`) | `/ProductPage/:id` | `customers/product` | Exibir detalhe, galeria, atributos, avaliações e similares; iniciar ações de compra. | Consulta e ações estão em ViewModels/repositories; avaliações aguardam backend e exibem estado vazio, sem dados fictícios. |
| `pages/User/CartPage` (`OptionSelector`) | `/Carrinho` | `customers/cart` | Ler carrinho persistido, alterar/remover linhas, calcular resumo, escolher frete e iniciar checkout. | View, model, repository e ViewModel criados; cotação/checkout delegados à feature checkout. |
| `pages/User/FavoritesList` | `/Favoritos` | `customers/favorites` | Listar e buscar favoritos; adicionar/remover favorito. | View, filtro e consulta migrados; mutations no cartão legado. Rota autenticada. |
| `pages/User/LoginPage` | `/Login` | `customers/auth` | Login, cadastro, OAuth e recuperação de senha. | Login/cadastro/session atual migrados; recuperação pendente. |
| `pages/User/OrdersPage` | `/Minhas-Compras` | `customers/orders` | Consultar, ordenar e apresentar pedidos/status; suporte ao cliente. | View, model, repository e ViewModel migrados; ação de contato externo não incluída. |
| `pages/User/PaymentConfirmed` | `/Pagamento-Confirmado` | `customers/checkout/confirmation` | Consultar status de pagamento no servidor e apresentar recibo/resultado. | Repository e ViewModel consultam pedido autenticado; confirma apenas status pago retornado pelo backend. |
| `pages/User/UserPage` | `/Minha-Conta` | `customers/account` | Editar perfil/endereço, sair e navegar para pedidos/favoritos. | MVVM conectado e rota protegida; `useCurrentUser` pertence a `customers/auth`. |
| `pages/User/AboutMe` | `/Sobre` | `customers/about` | Exibir conteúdo editorial. | View/VM/repository conectados; componente antigo de apresentação ainda precisa ser incorporado/removido. |
| `pages/User/TermsOfUse` | `/Termos-de-uso` | `customers/terms-of-use` | Exibir termos publicados. | View/VM/repository conectados; `TermCard` antigo ainda precisa ser incorporado/removido. |
| `pages/Adm/AdmPage` | `/Admin` | `admin/dashboard` | Navegar entre áreas administrativas e compor subfeatures. | Shell MVVM e `RequireAdmin` conectados; formulários internos ainda legados. |
| `pages/Adm/RegisterProductPage` | `/Adicionar-Novo-Produto` | `admin/catalog` | Criar produto, atributos, tags, imagens e estoque. | Guard ativo; `AddItemForm` ainda concentra validação, upload e escrita. Prop `addNewProduct` não definida foi removida. |
| `pages/Adm/EditProductPage` | Aba Produtos em `/Admin` | `admin/catalog` | Buscar, abrir para edição e remover anúncios. | Leitura, busca e confirmação/exclusão com MVVM parcial; edição ainda reaproveita `AddItemForm`. |
| `pages/Adm/Shipping` | `/Entregas` e aba Admin | `admin/shipping-management` | Acompanhar/despachar pedidos e manter estado/tracking. | View, ViewModel e repository migrados. Atualização de envio e pedido são duas gravações; sincronização parcial é possível se a segunda falhar. Rota protegida. |
| `pages/SalesAfiliates/Register` | Rota atualmente desativada | `sales-affiliates/affiliate-registration` | Apresentar programa e coletar candidatura. | Sem rota ativa e sem persistência; claims de comissão/benefícios precisam ser aprovadas antes de publicar. |

### Cobertura das features em relação às páginas

Árvore atual: `customers/{about,account,auth,cart,catalog,checkout, favorites,home,orders,product,terms-of-use}`, `admin/{dashboard,catalog,shipping-management}` e `sales-affiliates/affiliate-registration`. `src/pages` foi removida. Permanecem integrações legadas em widgets e formulários de conteúdo/admin, formulários AddItemForm no catálogo admin, recuperação de senha e persistência/ativação de afiliados. O módulo de avaliações ainda não tem fonte de dados e mostra estado vazio.

“Feature existe” só será considerado concluído quando a View conectada não acessar SDK/repository diretamente, os estados principais e ações estiverem cobertos pelo ViewModel, o contrato de dados e autorização forem documentados, e não houver dependência legada dentro da fatia declarada como concluída.

## Páginas e componentes que não são features independentes

- `ProductPage/Details`, `Images` e `EvaluationComments` são componentes privados de `customers/product`.
- `CartPage/OptionSelector` e os cartões de linha pertencem a `customers/cart`; cotação de frete é uma dependência por contrato.
- `EditProductPage` e `RegisterProductPage` são fluxos da feature `admin/catalog`, não novas features por tela.
- `HomePageForm`, `AboutMeForm`, `SocialMediaForm`, `TermsForm`, `SiteOptionForm`, `AdditionalButtons` e `SalesForm` são subáreas de `admin/content-management` ou `admin/catalog` conforme o contrato; não são páginas públicas.
- `Header`, `Footer`, botões, campos, modais genéricos e loaders só vão para `shared` se não carregarem regra ou consulta de uma feature.

## Ordem completa de execução

### Fase 0 — Inventário e contratos

1. Congelar a matriz de URL, guardas, query keys, fontes de dados e chamadas de Edge Function observadas.
2. Listar todos os imports que entram/saem de `pages`, componentes reutilizados e adaptadores de compatibilidade.
3. Registrar os limites externos já conhecidos: verificação de pagamento no backend, autorização administrativa em mutations, frete/estoque no servidor e claims do programa de afiliados.
4. Tratar uma fatia por PR/commit lógico e preservar URLs/contratos atuais.

### Fase 1 — Reagrupamento físico das features existentes

1. Mover os nove diretórios atuais para `customers/{about,account,auth,catalog,favorites,home,product,terms-of-use}` e `admin/dashboard`.
2. Mover `admin/admin-catalog` para `admin/catalog`.
3. Atualizar imports internos relativos, imports do router e paths de documentação na mesma fatia; manter APIs públicas via `index.js`.
4. Fazer busca de referências antigas e gerar build após cada grupo, começando por conteúdo, depois catálogo/produto, auth/conta e admin.
5. Não adicionar barrel global que reexporte toda feature: grupos não devem produzir dependência circular.

Esta fase muda caminhos, não regra de negócio. A entrada `/` e URLs públicas permanecem idênticas.

### Fase 2 — Completar features já conectadas

1. **`customers/home`:** extrair widgets/cards de produto para APIs públicas; parar consultas/mutations próprias dos widgets; manter defaults para conteúdo opcional.
2. **`customers/about` e `customers/terms-of-use`:** incorporar os componentes de conteúdo/termos, remover cópias antigas após busca de imports e alinhar acessibilidade/responsividade.
3. **`customers/catalog`:** mover ProductCard/ListView e suas ações para o domínio correto; mutations chamam as APIs de favorites/cart; definir paginação/degradação de falha das tags.
4. **`customers/product`:** separar detalhes, avaliações, galeria e produtos similares; remover SDK, frete, auth, carrinho, favoritos e checkout da View; delegar ações para APIs públicas.
5. **`customers/auth`:** manter sessão como fonte única; completar recuperação de senha, confirmação de email e redirecionamento validado. Remover `GetUser`/adaptadores antigos só após todos os consumidores migrarem.
6. **`customers/account`:** encerrar compatibilidade com UserPage/forms antigos; verificar comportamento de upload e atualizações de endereço contra contratos existentes.
7. **`customers/favorites`:** mover ações do cartão e invalidar query após mutação; fechar dependência em `GetUser` legado.

### Fase 3 — Pedidos e retorno de pagamento

1. **`customers/orders`:** migrar consulta/ordenação/estados sem reintroduzir o compartilhamento externo bloqueado; mapear identificadores exibidos e autorização do owner.
2. **`customers/checkout/confirmation`:** só apresentar confirmação depois de obter status autorizado do servidor; tratar aguardando, aprovado, recusado e falha. Não confiar em parâmetros de retorno do navegador.
3. Confirmar contrato de recibo e idempotência com backend antes de alterar integração de pagamento.

### Fase 4 — Carrinho e checkout

1. **`customers/cart`:** centralizar query/mutations do carrinho; quantidade e remoção persistidas; totais derivados do estado mais recente.
2. Separar cálculo/seleção de frete do painel administrativo; documentar provedor, payload, CEP, timeout, validade de cotações e tratamento de falha.
3. **`customers/checkout`:** validar preço, estoque, frete e total no servidor; idempotência; caminho de erro; retorno pós-pagamento ligado ao order/payment id confiável.
4. Ligar confirmação autenticada somente depois que o backend permitir consulta segura da transação.

Não migrar apenas o layout do checkout como se a jornada estivesse pronta: a consistência financeira e o contrato de pagamento são parte da feature.

### Fase 5 — Administração

1. Mover o shell para `admin/dashboard`; `RequireAdmin` é uma barreira de UX e o backend continua sendo a autoridade.
2. **`admin/catalog`:** migrar criação/edição, imagens, atributos/tags/looks e exclusão. Usar mutations/repository; documentar rollback de uploads parciais, invariantes e autorização server-side.
3. **`admin/content-management`:** migrar cada formulário de conteúdo para operações tipadas; definir quais campos/configs edita e validar autorização em cada comando.
4. **`admin/shipping-management`:** confirmar schema/statuses, tracking, operações e auditoria; migrar separadamente da cotação de frete do cliente.
5. Remover os formulários/pages antigos depois de busca de imports e verificação das operações suportadas.

### Fase 6 — Afiliados

1. Manter `sales-affiliates/affiliate-registration` fora de rotas ativas enquanto não houver contrato de candidatura, persistência, elegibilidade, comissão e claims aprovadas.
2. Quando autorizado, definir model/schema, repository, ViewModel e estados; validar acesso e persistência no backend antes de ativar URL.

### Fase 7 — Limpeza e encerramento

1. Confirmar que `src/app/router` importa apenas exports públicos das features.
2. Buscar referências a `src/pages`, `src/components` de domínio e serviços Supabase/Firebase antigos.
3. Remover `src/pages` e adapters temporários apenas quando nenhum consumidor legítimo restar.
4. Atualizar a matriz de rotas, README de cada feature, design/UI-UX e componente global reutilizável.
5. Validar build, navegação, acessibilidade e fluxos aprovados; manter pendências externas claramente fora do status “concluído”.

## Contrato mínimo de cada feature

Cada feature deve documentar: público/objetivo; rota e guard; ações; ownership de dados; model/invariantes; método e query keys do repository; ações e estados do ViewModel; states da View; dependências públicas de outras features; autorização e privacidade; erros/retry; wireframe/layout responsivo/UX acessível; legado reutilizado; critérios para remoção do legado.

## Critério de aceite para a reorganização

- A árvore segue o layout final e nomes padronizados.
- Todas as 16 origens de rota/tela acima têm destino explícito e nenhuma rota fica sem dono.
- URLs continuam iguais; rotas privadas têm guards e mutations têm autorização no servidor.
- Features declaradas MVVM concluídas não consultam SDK na View, não mantêm regras de domínio em componentes e cobrem carregando/vazio/erro/sucesso.
- Não há imports para os caminhos antigos depois da limpeza; build passa.
- README, wireframe e inventário refletem o código real, distinguindo fatias parciais de concluídas.

## Decisões ainda dependentes de contrato

- Forma segura de consultar status/recibo e confirmar transações no backend.
- Contratos de criação/edição/upload de produto e ações de shipping.
- Cálculo e persistência de frete no checkout.
- Elegibilidade, promessas e persistência do programa de afiliados.
- Compartilhamento externo de dados do pedido: ação permanece fora da migração até autorização apropriada, conforme revisão automática anterior.

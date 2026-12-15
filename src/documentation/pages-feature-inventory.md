# Inventário de páginas migradas para features

`src/pages` foi removida. Este documento preserva o mapa de responsabilidades das páginas de origem e registra os destinos atuais. Todas as rotas citadas são compostas em `src/app/router/AppRouter.jsx`.

## Cliente

| Origem anterior | Rota | Feature atual | Responsabilidades e ações | Estado/pendências |
|---|---|---|---|---|
| `User/HomePage` | `/` | `customers/home` | Compor campanhas, coleções e conteúdo inicial. | View/VM/repository; alguns widgets e cards mantêm integração legada. |
| `User/ProductsList` | `/Lista-De-Produtos/:search` | `customers/catalog` | Buscar, filtrar e ordenar produtos; abrir detalhe. | Consulta e filtros em VM; ações dos cards ainda legadas. |
| `User/ProductPage` | `/ProductPage/:id` | `customers/product` | Detalhe, galeria, atributos, ações e similares. | ViewModels/repositories para consulta e ações; avaliações sem backend mostram estado vazio; cards similares legados. |
| `User/CartPage` | `/Carrinho` | `customers/cart` | Ver itens, ajustar/remover, totalizar, escolher frete e iniciar checkout. | View, model, repository e VM implementados; backend segue autoridade de preço/estoque. |
| `User/FavoritesList` | `/Favoritos` | `customers/favorites` | Listar e filtrar favoritos. | Consulta/filtro em MVVM; ações de alguns cards ainda legadas. Rota autenticada. |
| `User/LoginPage` | `/Login` | `customers/auth` | Login, cadastro e sessão. | Fluxo migrado; recuperação de senha pendente. |
| `User/OrdersPage` | `/Minhas-Compras` | `customers/orders` | Ler, ordenar e cancelar pedidos; apresentar status. | View/model/VM/repository; leitura por usuário autenticado; sem ação externa de compartilhamento. |
| `User/PaymentConfirmed` | `/Pagamento-Confirmado` | `customers/checkout/confirmation` | Consultar resultado do pagamento. | Só confirma `paid` retornado pelo backend; rota autenticada. |
| `User/UserPage` | `/Minha-Conta` | `customers/account` | Atualizar perfil/endereço, sair e navegar. | MVVM e guard ativos. |
| `User/AboutMe` | `/Sobre` | `customers/about` | Apresentar conteúdo editorial. | MVVM e componentes internos migrados. |
| `User/TermsOfUse` | `/Termos-de-uso` | `customers/terms-of-use` | Apresentar termos publicados. | MVVM e componentes internos migrados. |

## Administração

| Origem anterior | Rota/uso | Feature atual | Responsabilidades e ações | Estado/pendências |
|---|---|---|---|---|
| `Adm/AdmPage` | `/Admin` | `admin/dashboard` | Navegar e compor ferramentas admin. | Shell MVVM, guard admin. Formulários de configuração ainda legados. |
| Formulários `HomePageForm`, `AboutMeForm`, `SocialMediaForm`, `SiteOptionForm`, `AdditionalButtons`, `TermsForm` | Aba Dashboard | **Destino planejado:** `admin/content-management` | Editar conteúdo e configurações da loja. | Ainda componentes antigos; não há feature independente criada nesta migração. |
| `Adm/RegisterProductPage`, `Adm/EditProductPage` | `/Adicionar-Novo-Produto` e aba | `admin/catalog` | Criar, pesquisar, editar e remover anúncios. | Lista/filtro/exclusão MVVM; criação e edição ainda usam `AddItemForm` com lógica de upload/escrita. |
| `Adm/Shipping` | `/Entregas` e aba | `admin/shipping-management` | Consultar pedidos e atualizar expedição. | MVVM; duas gravações podem ficar parcialmente sincronizadas se uma falhar. |

## Afiliados

| Origem anterior | Uso | Feature atual | Responsabilidade | Estado/pendências |
|---|---|---|---|---|
| `SalesAfiliates/Register` | Rota desativada | `sales-affiliates/affiliate-registration` | Explicar programa e coletar candidatura. | View movida; não persiste formulário. Claims comerciais precisam validação antes de ativar. |

## Critério de leitura

“Migrada” neste inventário significa que a tela saiu de `src/pages` e está em uma feature com rota/composição atual. Pendências de formulário, contrato, backend e integrações estão listadas na coluna de estado. Consulte os documentos individuais em `features/` para layout, wireframes e responsabilidades MVVM.

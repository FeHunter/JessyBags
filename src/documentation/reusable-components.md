# Componentes reutilizáveis

## Critério para ser global

Um componente vai para `shared/ui` quando pode ser usado em mais de uma feature, recebe dados por props, não conhece entidades/rotas de negócio e não acessa stores, SDKs ou repositórios. Um componente que renderiza um produto, pedido, frete ou perfil continua dentro da feature, mesmo que seja reutilizado em várias telas daquela feature.

## Candidatos observados

| Candidato | Destino | Condição/limite |
|---|---|---|
| `Buttons/*`, `default/buttons/*` | `shared/ui/Button` | Unificar duplicatas após comparar variantes e acessibilidade; não carregar regra de compra. |
| `Forms/FormInputField`, `FormInputImage`, `FormSection` | `shared/ui/form/*` | Inputs controlados genéricos; validação/schema pertence à feature. |
| `LoadIndicator/*`, `LoadingProductCard` | `shared/ui/feedback/*` | Indicadores genéricos; skeleton de produto pode ser propriedade de `catalog`. |
| `Windows/PopUp`, `LoginPopUpWindow` | `shared/ui/overlay/*` e `features/auth` | Shell/modal genérico em shared; conteúdo e fluxo de login dentro de auth. |
| `default_page_layout/DefaultPageLayout` | `shared/layout/PageLayout` | Estrutura visual; header/footer entram por composição. |
| `Logo`, `PageTitle`, `LinkToPage` | `shared/ui/brand/*` | Genéricos de marca e navegação, sem dependência de domínio. |
| `Header`, `Footer` | `shared/layout/*` | Componentes de composição global; Header pode consumir uma API pública/props para contagem de carrinho e busca, sem ler internamente serviços. |
| `Avatar` | `shared/ui/avatar` se genérico | Se representa uma feature interativa de sugestão, separar o launcher visual compartilhado da feature `look-suggestions`. |
| `BannerCache`, banners promocionais | `shared/ui/consent` ou `features/home` | Consentimento e campanha possuem comportamentos distintos; não tornar um único componente genérico artificial. |
| `SliderShow`, `Tabs`, `Dropdown`, `QuantitySelect` | `shared/ui` | Primitivos genéricos, com teclado/foco documentados. |
| `SearchInput` | `shared/ui/form` | Campo genérico; busca e filtros ficam no ViewModel da feature. |

## Mantidos dentro de feature

`ProductCard`, `FavoriteCard`, `OrderCard`, `CartItem/CardItem`, `ShippingCard`, `AttributeBox`, `TermCard`, `LookCard`, cards de opção de conta e formulários de produto. São UI de domínio e podem ser reutilizados pelas Views irmãs de sua feature.

## Inventário de duplicações para revisar

- `components/Buttons` versus `components/default/buttons`.
- `components/Cart/CartItem` versus `components/user/cart_page/CardItem`.
- `components/SliderShow` versus `components/default/slider_show`.
- `components/Forms/AdressForm` versus `userAddressForm` e `Forms/userForms`.
- `components/ProductList` versus `ListView` e `ProdcutCard`.

Antes de consolidar: comparar uso, props, CSS, breakpoints, comportamento mobile e acessibilidade; definir uma API comum; migrar consumidores; eliminar o duplicado quando não houver referências.

## Contrato recomendado

- Props explícitas, nomeadas em inglês consistente com a base já usada; textos localizados podem continuar em português.
- `className`/slots limitados e previsíveis; evitar `customStyle` como escape para regras visuais arbitrárias.
- Botões usam `button` semântico, tipo explícito e estado `disabled`/`aria-busy` quando aplicável.
- Não acessar URL/rota global internamente; receber `href` ou callback.
- Não importar `features/*` de `shared/*`.
- CSS Modules podem continuar; tokens globais devem estar em `shared/styles`.

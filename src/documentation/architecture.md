# Arquitetura alvo MVVM

## Estrutura proposta

```text
src/
  app/
    App.jsx
    router/
    providers/
    config/
  features/
    customers/
      auth/
      account/
      home/
      catalog/
      product/
      cart/
      checkout/
        confirmation/
      orders/
      favorites/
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
    ui/
    layout/
    hooks/
    lib/
    config/
    styles/
    assets/
```

Cada feature mantém esta estrutura interna:

```text
<feature>/
  model/          # entidades, schemas e regras de domínio
  data/           # DTOs, mappers e repositories
  viewmodels/     # hooks de estado e ações da tela
  views/          # páginas e componentes privados da feature
  index.js        # API pública mínima da feature
  README.md
```

`src/pages` é o inventário de telas legado, não uma camada que deve continuar no destino. Cada diretório de página vira uma View dentro de um módulo em `features/customers`, `features/admin` ou `features/sales-affiliates`, de acordo com o público e o domínio. `customers` agrupa features da experiência do comprador; não é uma feature MVVM nem lugar para regras compartilhadas. `admin` contém shell e subfeatures administrativas. `sales-affiliates` contém candidatura e gestão do programa. Usamos inglês correto e kebab-case; os nomes pretendidos são `admin`, `customers` e `sales-affiliates`.

O agrupamento é apenas organizacional: não muda contratos, ownership, autorização ou dependências. Cada feature mantém suas camadas MVVM e documentação. Rotas em `app/router` importam os exports públicos dos módulos, nunca as pastas de grupo.

Home, sobre e termos estão em `features/customers/home`, `features/customers/about` e `features/customers/terms-of-use`. As demais rotas de cliente, admin e afiliados também estão organizadas pelos agrupadores descritos acima.

O inventário de origem/destino e as pendências por domínio estão em [feature-reorganization-plan.md](./feature-reorganization-plan.md). A árvore foi movida para os caminhos finais; a conclusão funcional ainda depende das pendências documentadas por feature.

Configuração pública compartilhada do produto fica em `src/shared/config/AppSettings.js` (`APP_SETTINGS`): nome, bucket de imagens e chave/texto do consentimento. URL e chave publicável Supabase são lidas apenas em `src/shared/lib/supabaseClient.js`; URLs de Functions usam essa mesma URL exportada. Nomes de tabela, RPC e contratos de payload pertencem aos repositories, não à configuração global.

## Responsabilidades

| Camada | Faz | Evita |
|---|---|---|
| View | Renderiza props/estado; encaminha eventos do usuário | Consultas diretas, regras de negócio, acesso a SDK |
| ViewModel | Hook React que combina estado local, queries/mutations, validações de apresentação e comandos de navegação expostos | JSX extenso, SQL/RPC, acesso direto a SDKs |
| Model | Tipos/entidades, regras puras, schemas e cálculos de domínio | Dependência de React, DOM ou provedores |
| Repository | Contrato e implementação de leitura/escrita da feature; traduz erros e dados externos | Lógica de apresentação ou dependência de componentes |
| Infra/shared | Cliente SDK e adaptadores comuns de baixo nível | Regras que pertencem a uma feature |

No JavaScript atual, os tipos podem ser documentados via JSDoc/PropTypes até haver uma decisão explícita de adotar TypeScript. Não migrar a linguagem como parte automática desta reorganização.

## Fluxo de dependência

```text
View -> ViewModel -> Model / Repository interface
                          ^
                 Repository implementation -> Supabase/Firebase/HTTP
```

A View não importa `supabase`, Firebase nem fetchers. A implementação de repositório pode importar o cliente em `shared/lib` ou o adaptador do provedor. Dependências sempre apontam para dentro da feature/domínio.

## MVVM no React

O ViewModel é um hook, não uma classe obrigatória: `useCartViewModel()`. Retorna estado pronto para a View (`items`, `total`, `shippingOptions`, `isLoading`, `error`) e comandos (`changeQuantity`, `removeItem`, `selectShipping`, `checkout`). Regras puras e transformações importantes permanecem em `model`, para poderem ser verificadas sem renderizar componentes.

## Estado

- Servidor: TanStack Query com query keys estáveis, invalidação e mutations.
- Efêmero de tela: `useState` dentro do ViewModel quando a tela precisa sobreviver a re-renderes.
- Compartilhado entre rotas: context/store apenas quando há necessidade real; definir dono, escopo e persistência.
- Valores derivados (subtotal/total) são calculados a partir da origem de verdade, sem sincronizá-los em efeitos.
- Carrinho, estoque, frete e preço devem ser recalculados/validados no servidor no ato da compra.

## Roteamento

`app/router` declara rotas e importa somente a API pública das features, por exemplo `CartView`. Centralizar caminhos em `app/router/paths.js`; preservar os caminhos existentes da loja nesta fase. Layouts compartilhados ficam em `shared/layout` e providers globais em `app/providers`.

## Erros e carregamento

Repositórios devem lançar/retornar erros com significado estável, sem escondê-los como `null`. ViewModels traduzem erro em estado/ação adequado. Views cobrem carregando, sucesso, vazio e erro; erros técnicos não são exibidos crus ao cliente.

## Segurança e configuração

Clientes e URLs são configurados em `app/config` a partir de `import.meta.env`; segredos privilegiados ficam no servidor. Autorizações são verificadas por policies/RPC/Edge Functions. Não colocar token, segredo ou regra sensível em View/ViewModel.

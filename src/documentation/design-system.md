# Design system da loja

**Referência visual:** [deploy La Lune Brechó](https://lalunejessybags.web.app/)  
**Inspeção:** 2026-10-26. A amostra remota foi mobile; consulte [limites e diferenças](./design-recovery-plan.md).

## Fonte de tokens

Os defaults públicos de produto vivem em `src/shared/config/AppSettings.js`, em `APP_SETTINGS.theme`. `src/main.jsx` aplica esses valores como CSS custom properties antes de montar React; folhas de estilo e CSS Modules usam as variáveis abaixo. `src/App.css` repete defaults CSS apenas como fallback sem JavaScript. A configuração dinâmica da paleta da Home continua podendo substituir os tokens compatíveis quando existe `color_pallet` no conteúdo remoto.

| Token CSS | Default | Uso |
|---|---|---|
| `--background-color` | `#F5F3F0` | Fundo marfim do storefront |
| `--header-color` | `#F5F3F0` | Cabeçalho integrado ao fundo |
| `--surface-color` | `#FBFAF8` | Cards e painéis |
| `--button-color` | `#583365` | Roxo principal, CTAs, ícones e títulos |
| `--button-border` | `#D1BDD6` | Bordas e contornos de marca |
| `--text-color` | `#583365` | Texto editorial da identidade |
| `--button-text-color` | `#FFFFFF` | Texto em ação primária |
| `--box-shadow-color` | `#EAE8E6` | Sombras suaves |
| `--font-family` | `Cinzel, serif` | Tipografia editorial observada |
| `--font-family-body` | `Arial, sans-serif` | Texto longo/formulários de leitura |

## Padrões de composição

- **Store shell:** Header compacto de marca com busca, favoritos, sacola e conta; conteúdo da rota; Footer agrupado em atendimento, empresa e pagamento. Todos os fluxos customer preservam `StorePageLayout`.
- **Superfícies:** fundo marfim, painéis claros, borda lavanda sutil, raio médio/amplo e sombra de baixo contraste.
- **Ações:** CTA primária roxa com texto branco; ação secundária pode usar superfície clara com borda de marca. `:focus-visible` precisa permanecer claro.
- **Conteúdo:** Cinzel para a assinatura visual/títulos e corpo legível para formulários e texto corrido. Imagens de campanha mantêm proporção e crop definido pela composição.
- **Cards de produto:** foto é dominante; nome/preço ficam na base; favoritos e adicionar ficam sobre a foto. Reusar o card compartilhado entre Home, catálogo, favoritos e recomendações.
- **Responsividade:** home, grids, detalhe e formulários refluem em telas estreitas; ações mantêm área de toque; interações hover não são requisito touch.

## Repartição por feature

- Home: campanha diagonal, mensagem/serviços, mosaico de looks, destaques, promoções e lançamentos.
- Catálogo/favoritos: filtros e ordenação junto à grade de cards.
- Produto: galeria e opções em duas colunas no desktop, empilhadas no mobile; zoom de hover preservado apenas em ponteiro fino.
- Conteúdo: Sobre usa blocos editoriais; Termos usa largura controlada e hierarquia de leitura.
- Conta, carrinho, pedidos e confirmação: cards/superfícies da marca e estados financeiros explicitamente diferenciados.
- Administração: mantém shell operacional/estrutura própria, mas usa os mesmos tokens, estados de foco e componentes base.

## Reutilização

`src/shared/ui/Button` e `TextField` são primitives; `src/shared/layout/StorePageLayout` compõe navegação e rodapé. Os componentes legados de card, banner e navegação continuam usados por várias features; antes de removê-los, migrar todos os consumidores para uma API pública de `src/shared/ui`.

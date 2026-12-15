# Produto — layout, UI/UX e wireframe

## Objetivo
Dar informação suficiente para avaliar a peça e escolher uma ação de compra, sem esconder disponibilidade, preço ou entrega.

## Desktop (a partir de 900 px)

```text
┌──────────────────────── Header / busca ──────────────────────────────────────┐
│ Logo                 Busca                       Conta  Favoritos  Sacola    │
└──────────────────────────────────────────────────────────────────────────────┘
│ ┌───────────────────────────────┬──────────────────────────────────────────┐ │
│ │                               │ Nome do produto                          │ │
│ │       Imagem principal        │ Preço / preço anterior / promoção        │ │
│ │                               │ Cores e tamanhos                          │ │
│ │ [miniatura] [miniatura] [...] │ Quantidade  ♡ Favoritar                  │ │
│ │                               │ [Adicionar ao carrinho]                  │ │
│ │                               │ [Comprar]                                │ │
│ │                               │ Calcular frete / opções                   │ │
│ └───────────────────────────────┴──────────────────────────────────────────┘ │
│ Descrição                                                                    │
│ Você pode gostar       [card] [card] [card]                                  │
│ Avaliações / comentários                                                     │
└──────────────────────────────────────────────────────────────────────────────┘
```

## Mobile

```text
┌──────────────────── Header compacto ─────────────────────┐
│ Logo                                   ♡  Sacola  Conta  │
└───────────────────────────────────────────────────────────┘
│ [             Imagem principal                         ]  │
│ [miniatura] [miniatura] [miniatura]                       │
│ Nome da peça                                              │
│ Preço atual   preço anterior / promoção                   │
│ Cores / tamanho                                           │
│ Quantidade                                                │
│ [♡ Favoritar]                                             │
│ [Adicionar ao carrinho]                                   │
│ [Comprar]                                                 │
│ Calcular frete                                            │
│ Descrição                                                 │
│ Você pode gostar  →                                       │
│ Avaliações                                                │
└───────────────────────────────────────────────────────────┘
```

## Interação, estados e acessibilidade

- Imagem selecionada e miniaturas devem ser navegáveis por teclado, não só `onMouseEnter`.
- Botões de ação precisam anunciar estado favoritado/no carrinho e indisponibilidade com texto, não apenas ícones.
- Loading/error/not-found bloqueiam controles até haver produto; sem imagens deve aparecer fallback de marca.
- Estoque indisponível não pode apresentar CTA de compra ativo.
- O preço promocional deve indicar preço anterior e desconto com semântica acessível.
- Frete deve distinguir cálculo pendente, opção selecionada e falha.
- Em dispositivos com hover/ponteiro fino, passar o cursor na imagem principal amplia o conteúdo em 2× e acompanha a região apontada. Em telas touch o zoom hover não é ativado; miniaturas continuam selecionáveis.

## Layout
Desktop usa 60/40 para galeria/detalhes; mobile empilha os blocos. Descrição e recomendações têm separação clara e carrossel horizontal quando a largura for curta. Revisar altura de 70vh da galeria mobile e controles de modal com foco/escape.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

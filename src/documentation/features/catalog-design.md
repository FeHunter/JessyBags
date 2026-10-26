# Catálogo — layout, UI/UX e wireframes

## Objetivo
Ajudar a explorar achados disponíveis com busca, filtro promocional e ordenação antes de abrir o detalhe do produto.

## Desktop

```text
┌────────────────────────────── Header / busca ─────────────────────────────────┐
│ Logo                 O que procura?                  Conta  Favoritos  Sacola │
└────────────────────────────────────────────────────────────────────────────────┘
│ Explorar Produtos                                        [Ordenar: Padrão ▼]   │
│                                                                                │
│ ┌────────────┐   ┌────────────┐   ┌────────────┐   ┌────────────┐              │
│ │ Tag promo  │   │ Tag promo  │   │ Tag promo  │   │ Tag promo  │              │
│ └────────────┘   └────────────┘   └────────────┘   └────────────┘              │
│                                                                                │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│   │ Foto         │  │ Foto         │  │ Foto         │  │ Foto         │      │
│   │ Nome         │  │ Nome         │  │ Nome         │  │ Nome         │      │
│   │ Preço        │  │ Preço        │  │ Preço        │  │ Preço        │      │
│   │ ♡     +      │  │ ♡     +      │  │ ♡     +      │  │ ♡     +      │      │
│   └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘      │
└────────────────────────────────────────────────────────────────────────────────┘
```

## Mobile

```text
┌───────────────────────────────┐
│ Logo             ♡   Sacola   │
│ [Buscar produtos__________ 🔍] │
└───────────────────────────────┘
│ Explorar produtos              │
│ [Ordenar produtos          ▼]  │
│ [Promo] [Promo] [Promo]   →    │
│ ┌──────────────┐ ┌────────────┐│
│ │ Foto         │ │ Foto       ││
│ │ Nome / preço │ │ Nome/preço ││
│ │ ♡       +    │ │ ♡      +   ││
│ └──────────────┘ └────────────┘│
└───────────────────────────────┘
```

## Regras visuais e interação

- Preservar grade/lista e CSS legados na primeira migração; evitar regressão enquanto a lógica muda.
- Tags promocionais permanecem em faixa horizontal rolável no mobile e painel lateral no desktop.
- Estado selecionado deve ser comunicado com `aria-pressed`; ordenação tem label acessível.
- Loading, erro e vazio ocupam a área de resultados e não deixam lista antiga parecer atual.
- A busca do Header deve chegar à rota com encoding de URL na migração de layout compartilhado.
- Cartões, preço promocional, favorito e adicionar ao carrinho pertencem ao domínio; migrar ações para ViewModels próprios.

## Responsividade e acessibilidade pendentes
O CSS legado usa largura mínima de 200px para tags e fixa o painel desktop; validar overflow e sticky behavior em viewport tablet. Cards precisam de alt real para imagem de fundo e botões com estado/labels acessíveis.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

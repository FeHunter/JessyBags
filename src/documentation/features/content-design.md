# Conteúdo da loja — layouts e wireframes

## Home desktop

```text
┌──────────────────────────── Header / busca ─────────────────────────────────┐
│ Logo                 Busca                       Conta  Favoritos  Sacola    │
└──────────────────────────────────────────────────────────────────────────────┘
│ ┌──────────────────── Banner da campanha / CTA ────────────────────────────┐ │
│ │ Texto da campanha                                     [Ver mais]         │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│             Serviço 1             Serviço 2             Serviço 3              │
│                         Produtos em destaque                                  │
│                    [card]       [mensagem]       [card]                       │
│ ┌──────────────────────── Promoção secundária ─────────────────────────────┐ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│ Lançamentos                              [Explorar opções]                    │
│ [card] [card] [card]                                                          │
└────────────────────────────── Footer ────────────────────────────────────────┘
```

## Home mobile

```text
┌──────────────── Header compacto ────────────────┐
│ Logo                               ♡  Sacola    │
└─────────────────────────────────────────────────┘
│ ┌──────── Banner / título / CTA ──────────────┐ │
│ └─────────────────────────────────────────────┘ │
│ Serviço 1                                        │
│ Serviço 2                                        │
│ Serviço 3                                        │
│ Destaques  →  [card] [card]                      │
│ Banner promocional                               │
│ Lançamentos  →  [card] [card]                   │
└──────────────────── Footer ──────────────────────┘
```

## Sobre e termos

```text
Sobre:  Header → título acessível → blocos editoriais alternados imagem/texto → Footer
Termos: Header → título + nome da loja → cartões numerados de texto → Footer
```

## Regras UI/UX

- Conteúdo de campanha pode faltar; defaults devem manter o layout sem quebrar.
- Serviços empilham no mobile; imagens devem preservar proporção e ter texto alternativo real.
- Sobre alterna blocos para ritmo visual; em mobile todos os blocos ficam em uma coluna.
- Termos priorizam largura de leitura, títulos/numeração e espaçamento entre cláusulas.
- Skeleton/erro de conteúdo não deve cobrir controles de navegação nem fingir que o conteúdo é vigente.
- Lançamentos/destaques reutilizam cards de produto; estados e ações ainda precisam migrar para catálogo.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

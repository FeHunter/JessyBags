# Favoritos — layout e wireframe

## Desktop

```text
┌──────────────────────────── Header / navegação ──────────────────────────────┐
│ Logo                         Busca                Conta   Favoritos  Sacola  │
└───────────────────────────────────────────────────────────────────────────────┘
│ Lista de favoritos                                                           │
│ [Buscar nos favoritos___________________________________________ 🔍]         │
│ ┌────────────────┐  ┌────────────────┐  ┌────────────────┐                 │
│ │ Foto           │  │ Foto           │  │ Foto           │                 │
│ │ Nome e preço   │  │ Nome e preço   │  │ Nome e preço   │                 │
│ │ ♡   Sacola     │  │ ♡   Sacola     │  │ ♡   Sacola     │                 │
│ └────────────────┘  └────────────────┘  └────────────────┘                 │
└───────────────────────────────────────────────────────────────────────────────┘
```

## Mobile

```text
┌───────────────────────────────┐
│ Logo                   ♡  Sacola│
└───────────────────────────────┘
│ Lista de favoritos              │
│ [Buscar___________________ 🔍]  │
│ ┌────────────────┐              │
│ │ Foto           │              │
│ │ Nome / preço   │              │
│ │ ♡      Sacola  │              │
│ └────────────────┘              │
│ ┌────────────────┐              │
│ │ Foto / nome…   │              │
│ └────────────────┘              │
└─────────────────────────────────┘
```

## UX
Exibir uma mensagem específica para usuário sem sessão, lista vazia e busca sem resultados. Não deixar a página parecer travada: mostrar status de carregamento. Busca é local e não deve disparar consulta a cada caractere. Botões dos cards precisam expor estado favorito e resultado das mutations; essa acessibilidade está pendente na implementação legada.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

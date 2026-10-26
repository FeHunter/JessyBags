# Jornadas de compra e conta — layouts/UI/UX/wireframes

## Conta (`/Minha-Conta`)

```text
┌──────────────────────── Header ───────────────────────┐
│ Minha conta                                           │
│ ┌────────────── Perfil / avatar ────────────────────┐ │
│ │ Nome                         [Editar] [Sair]       │ │
│ └────────────────────────────────────────────────────┘ │
│ ┌───────────┐ ┌──────────────┐ ┌───────────────────┐ │
│ │ Endereço  │ │ Favoritos    │ │ Meus pedidos      │ │
│ │ Editar    │ │ Abrir lista  │ │ Acompanhar        │ │
│ └───────────┘ └──────────────┘ └───────────────────┘ │
└──────────────────────── Footer ───────────────────────┘
```

Mobile empilha perfil, endereço e opções em uma coluna; edição abre dialog com foco preso, fechar por Escape, labels e erros junto aos campos. Estados: sessão inicializando, sem sessão, perfil incompleto, salvando, salvo e falha. Endereço/telefone nunca entram em URL ou logs.

O formulário de endereço aceita preenchimento manual; o CEP não é enviado a um serviço externo automaticamente.

## Carrinho (`/Carrinho`)

```text
┌────────────────────────── Header ───────────────────────────────────────────┐
│ Carrinho                                                                     │
│ ┌──────────────────── Itens ──────────────────────┐  ┌── Resumo ──────────┐ │
│ │ [foto] Nome / preço  [− qtd +]  [remover]       │  │ Produto   R$       │ │
│ │ [foto] Nome / preço  [− qtd +]  [remover]       │  │ Frete     R$       │ │
│ └─────────────────────────────────────────────────┘  │ Total     R$       │ │
│                                                     │ Opção de frete     │ │
│                                                     │ [Ir ao checkout]   │ │
│                                                     └─────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile mostra itens em cartões, depois seletor de entrega e resumo/CTA. Quantidade deve persistir ao alterar; remoção tem confirmação/undo se apropriado. Resumo sempre distingue subtotal, frete e total; estoque/preço final revalidado no servidor. Estados vazios, sem endereço, frete carregando/erro e item indisponível são explícitos.

## Pedidos (`/Minhas-Compras`)

```text
┌────────────────────────── Header ───────────────────────────────────────────┐
│ Meus pedidos                                                               │
│ ┌ Pedido · data · status ─────────────────────────────────────────────────┐ │
│ │ Itens / total / entrega                     [Ver detalhes] [Suporte]    │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────────┘
```

Status visual usa texto e ícone/forma além de cor. Não incluir nome/NSU do pedido em links externos por padrão. A ação de suporte precisa de decisão explícita sobre quais dados são compartilhados e para onde.

## Confirmação (`/Pagamento-Confirmado`)

```text
┌──────────────────────────────────────────────────────────────┐
│ [ícone + status verificado: aprovado / em processamento]     │
│ Próximos passos / informação segura do pedido                 │
│ [Ver meus pedidos]      [Ver recibo, apenas se confirmado]   │
└──────────────────────────────────────────────────────────────┘
```

Nunca mostrar aprovado só porque a página abriu. Para pendente, orientar retorno posterior; para erro, não perder acesso aos pedidos.

## Princípios comuns

- Layout responsivo de coluna única em telas estreitas; desktop pode usar duas colunas quando reduz deslocamento e mantém hierarquia.
- Cálculos derivados não piscam nem divergem por estado paralelo; campos financeiros têm rótulos/valores claros.
- Loading, vazio, erro e sucesso são estados distintos e acessíveis (`role=status`/`alert` quando apropriado).
- Botões têm nomes acessíveis, áreas de toque confortáveis e foco visível; modais anunciam título e mantêm foco.
- Conteúdo financeiro e dados de pedido vêm do backend; interface é apresentação/solicitação.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

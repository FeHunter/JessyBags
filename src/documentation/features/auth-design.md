# Autenticação — especificação visual, layout e UX

## Objetivo visual
Manter a identidade editorial elegante da loja, tornando entrar/cadastrar uma tarefa clara. O formulário é a área principal; controles têm foco visível, contraste e labels independentes de placeholder.

## Wireframe desktop (a partir de 900 px)

```text
┌──────────────────────── Header / navegação da loja ─────────────────────────┐
│ Logo             Busca                  Conta   Favoritos   Sacola          │
└─────────────────────────────────────────────────────────────────────────────┘
│                                                                             │
│                       ┌──────────────────────────────┐                      │
│                       │ La Lune Brechó               │                      │
│                       │ Boas-vindas de volta         │                      │
│                       │ Entre para acompanhar...     │                      │
│                       │ E-mail                       │                      │
│                       │ [__________________________] │                      │
│                       │ Senha                        │                      │
│                       │ [__________________________] │                      │
│                       │ [          Entrar          ] │                      │
│                       │ ─────────── ou ──────────── │                      │
│                       │ [    Continuar com Google  ] │                      │
│                       │ Ainda não tem conta? Criar   │                      │
│                       └──────────────────────────────┘                      │
│                                                                             │
└────────────────────────────── Footer ──────────────────────────────────────┘
```

## Wireframe mobile (até 480 px)

```text
┌──────────────────────── Header compacto ─────────────────────┐
│ Logo                              Favoritos  Sacola  Conta    │
└───────────────────────────────────────────────────────────────┘
│  ┌─────────────────────────────────────────────────────────┐  │
│  │ La Lune Brechó                                          │  │
│  │ Boas-vindas de volta                                    │  │
│  │ Entre para acompanhar pedidos e favoritos.              │  │
│  │ E-mail                                                  │  │
│  │ [___________________________________________________]   │  │
│  │ Senha                                                   │  │
│  │ [___________________________________________________]   │  │
│  │ [                       Entrar                       ]   │  │
│  │                          ou                             │  │
│  │ [                Continuar com Google                ]   │  │
│  │ Ainda não tem conta? Criar conta                       │  │
│  └─────────────────────────────────────────────────────────┘  │
└────────────────────────── Footer ─────────────────────────────┘
```

## Comportamentos e acessibilidade

- Alternar cadastro mantém a rota e altera título, descrição, campos e CTA; feedback anterior é limpo.
- Inputs têm labels, largura total e autocomplete apropriado (`current-password`/`new-password`).
- Erros por campo são associados via `aria-describedby`; falha de envio usa `role=alert`; confirmação usa `role=status`.
- Submit bloqueia repetição e mostra “Aguarde…”. Google aparece no login.
- Teclado, foco visível e mensagens que não dependem só de cor são suportados.

## Layout e tokens

- Cartão `min(100%, 440px)`, centralizado; respiro vertical amplo em desktop e margem lateral de 0,85rem em mobile.
- Fundo branco, borda suave, radius 16px (12px mobile) e sombra via token.
- Primária via `--button-color`; texto via `--button-text-color`; erros e sucesso em superfícies semânticas.
- Títulos preservam Cinzel do tema; instruções e formulários usam Arial para legibilidade. Revisar tipografia no design system global.

## Arquivos de interface

`views/LoginView.jsx` hierarquia; `LoginView.module.css` layout responsivo; `shared/ui/TextField` label/input/erro; `shared/ui/Button` ações; `shared/layout/StorePageLayout` preserva temporariamente Header/Footer antigos.

## Decisões futuras
Adicionar recuperação de senha após definir o contrato. Especificar retorno OAuth/erro e proteger a conta via fluxo de sessão. Não adicionar consentimento de marketing sem requisito de produto.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

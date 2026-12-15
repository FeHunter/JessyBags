# Administração e gestão de entregas — layouts/UI/UX/wireframes

## Dashboard `/Admin`

```text
┌────────────────────── Header da administração ─────────────────────────────┐
│ Navegação: Visão geral | Catálogo | Conteúdo | Entregas                    │
├─────────────────────────────────────────────────────────────────────────────┤
│ Título da seção ativa                                                       │
│ ┌──────────────────────── Conteúdo da subfeature ─────────────────────────┐ │
│ │ Tabela, formulário ou estado da seção                                   │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

Desktop pode usar sidebar persistente; mobile troca por navegação recolhível com foco acessível. `features/admin` seleciona a seção e verifica estado de acesso; cada subfeature é dona do seu ViewModel e repository.

## Catálogo administrativo

```text
┌──────────────────────────── Produtos ───────────────────────────────────────┐
│ [Buscar produto________________] [Novo produto]                             │
│ ┌ Produto / estoque / status ────────────────────┐ ┌── Editar ───────────┐ │
│ │ nome · preço · status                 [Editar] │ │ Básico / fotos      │ │
│ │                                         [Excluir]│ │ preço / estoque     │ │
│ └─────────────────────────────────────────────────┘ │ [Salvar]            │ │
│                                                     └───────────────────────┘
└─────────────────────────────────────────────────────────────────────────────┘
```

Mobile lista e edição ocupam telas/etapas separadas. Salvar precisa indicar validação, upload, erro e sucesso; excluir sempre confirma a peça pelo nome e oferece cancelamento. Upload informa progresso por imagem e não deixa estado parcial invisível.

## Conteúdo e configurações

```text
┌──────── Navegação da subfeature ────────┐  ┌ Formulário ───────────────────┐
│ Home | Sobre | Contato | Termos         │  │ Campos agrupados por seção    │
└─────────────────────────────────────────┘  │ [Salvar alterações]           │
                                             └───────────────────────────────┘
```

Avisar sobre alterações não salvas, validar campos e preview quando há conteúdo visual. Campos que alteram paleta não devem surpreender o administrador sem preview.

## Gestão de entregas

```text
┌──────────────────────── Entregas ───────────────────────────────────────────┐
│ [Buscar pedido/rastreio] [Status ▼]                                        │
│ Pedido | destinatário* | serviço | rastreio | status | [Abrir]              │
└─────────────────────────────────────────────────────────────────────────────┘
* Exibir apenas os dados necessários ao operador autorizado.
```

Diferenciar operação administrativa da cotação no carrinho. Estados: carregando, sem entregas, falha do provedor, atualização pendente, despacho e entregue. Alterações devem vir de operação autorizada no backend e registrar erro de forma acionável.

## Segurança e acessibilidade

- Acesso negado nunca deve renderizar controles admin parcialmente antes da verificação.
- Sidebar/abas são navegação semântica e indicam seção selecionada; teclado percorre controles na ordem visual.
- Dados de clientes devem ser minimizados e não aparecer em telemetria/URL.
- Permissão é aplicada no backend; frontend só reflete o resultado.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

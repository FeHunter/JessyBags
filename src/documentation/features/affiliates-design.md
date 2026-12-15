# Afiliados — layout, UI/UX e wireframe

## Estado do produto
A rota atual está desabilitada e o formulário é apenas visual: `onSubmit` cancela envio. O conteúdo promete taxas/comissões, pagamentos, curadoria e benefícios sem integração ou contrato visível. Não ativar nem tratar esses textos como política comercial definitiva antes de validação do responsável.

## Wireframe desktop

```text
┌──────────────────────── Header da loja ─────────────────────────────────────┐
│ HERO: Programa de afiliados            [Quero participar →]                │
├──────────────────────────────────────────────────────────────────────────────┤
│ Benefícios: [vitrine] [alcance] [gestão] [suporte]                          │
│ Como funciona: 01 Cadastro → 02 Análise → 03 Publicação → 04 Repasse        │
│ FAQ (itens expansíveis)                                                      │
│ Termos (texto integral)                                                      │
│ Formulário de candidatura: nome, email, contato, localização, acervo        │
│ [ ] Li e concordo com os termos                   [Enviar candidatura]      │
└──────────────────────── Footer ─────────────────────────────────────────────┘
```

## Mobile

```text
┌──────────────── Header compacto ────────────────┐
│ Programa de afiliados                           │
│ [Quero participar]                              │
│ Benefícios  → cards empilhados                  │
│ Passo 01 → 02 → 03 → 04                         │
│ FAQ (accordion)                                 │
│ Termos completos                                │
│ Formulário em uma coluna                        │
│ [Enviar candidatura]                            │
└─────────────────────────────────────────────────┘
```

## Interações e acessibilidade

- CTA leva ao formulário com foco no título do formulário.
- FAQ usa button com `aria-expanded` e conteúdo ligado via `aria-controls`.
- Checkbox de termos é obrigatório antes de habilitar envio; links dos termos permanecem acessíveis.
- Erros de campo, upload opcional de acervo, envio pendente, sucesso/revisão e duplicidade precisam de estados reais antes de ativar rota.
- Benefícios e comissões devem vir de conteúdo validado/contrato, não de constantes na View.

## Próxima etapa
Confirmar endpoint, dados pessoais necessários, elegibilidade, promessa de comissão/repasse, política de privacidade e responsável por análise. Então criar model/repository/ViewModel e persistência real; sem isso a tela deve continuar fora do router.

## Identidade compartilhada

Aplicar os tokens e padrões responsivos definidos em [Design system global](../design-system.md); não manter paletas locais divergentes.

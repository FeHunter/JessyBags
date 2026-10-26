# Documentação técnica — La Lune JessyBags

Esta pasta descreve a arquitetura MVVM, a migração concluída das rotas de `src/pages` para `src/features` e as pendências funcionais restantes.

## Leitura recomendada

1. [Estado atual e diagnóstico](./current-state.md)
2. [Arquitetura alvo MVVM](./architecture.md)
3. [Plano de migração e mapa de arquivos](./migration-plan.md)
4. [Inventário das páginas como features e destinos fora de `pages`](./pages-feature-inventory.md)
5. [Componentes reutilizáveis](./reusable-components.md)
6. [Padrões para novas features](./feature-standard.md)
7. [Documentação por feature e wireframes](./features/README.md)
8. [Referência de autenticação](./auth-reference.md)
9. [Plano completo de reagrupamento e migração das features](./feature-reorganization-plan.md)
10. [Projeto Supabase, schema, RLS e contratos por feature](./database/README.md)

## Escopo observado

Aplicação React 18 + Vite, React Router, TanStack Query, Supabase, Firebase e integrações de frete e checkout. As telas antes em `src/pages` foram movidas para `src/features/{customers,admin,sales-affiliates}`; o roteamento é composto em `src/app/router`. Consulte o inventário para limitações ainda existentes dentro dos módulos migrados.

## Limite da referência anexada

O arquivo informado como `C:/dev/week_end_app/src/features/auth.zip` não estava disponível nesse caminho quando a análise foi feita. O diretório `C:/dev/week_end_app` existe, mas não contém esse ZIP. Assim, `auth-reference.md` registra um contrato provisório de documentação MVVM para autenticação; os detalhes específicos da feature de referência precisam ser conferidos quando o ZIP estiver disponível.

## Princípios

- Migrar uma feature por vez, sem reescrita ampla.
- Cada feature é dona de suas Views, ViewModels, modelos de domínio e repositórios.
- ViewModels coordenam estado e ações da tela; repositórios lidam com fontes externas.
- Componentes globais não importam features nem executam regras de negócio.
- Preservar URLs e contratos de dados durante a migração, salvo mudança aprovada e documentada.
- Nenhuma lógica de credenciais, autorização ou preço pode depender apenas da interface.


## Design

- [Design system global](./design-system.md) — tokens, shell compartilhado e padrões responsivos.
- [Plano de recuperação visual](./design-recovery-plan.md) — análise do deploy, comparação e plano aplicado.


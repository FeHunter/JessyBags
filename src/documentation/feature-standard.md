# Padrão de documentação por feature

Cada feature mantém `README.md` em sua raiz e pode ter `docs/` para decisões ou diagramas adicionais. Não criar pastas `doc` e `docs` em paralelo: usar somente `docs/` se o material ultrapassar o README.

## Conteúdo obrigatório do README

1. **Objetivo e escopo:** o que a feature resolve e o que fica fora.
2. **Rotas e entradas:** URL, parâmetros, proteção e View raiz.
3. **Estrutura:** Views, ViewModels, Model e Data/Repository com responsabilidades.
4. **Fluxos:** sequência de leitura/escrita, dependências e efeitos externos.
5. **Contratos:** entidade/dados, query keys, RPC/Edge Functions, políticas/permissões, erros e invalidações.
6. **Estados de UI:** loading, vazio, sucesso, erro, validação e indisponibilidade.
7. **Regras de domínio:** regras puras, cálculos e validações, sempre distinguindo cliente e servidor.
8. **Componentes:** privados da feature e compartilhados utilizados.
9. **Integrações e segurança:** provedor, dados pessoais, autorização e configuração sem registrar segredos.
10. **Testes e critérios de aceite:** cenários observáveis e pendências conhecidas.
11. **Migração:** arquivos legados relacionados e etapa atual.
12. **Design/frontend:** hierarquia visual, responsividade, interações e acessibilidade; wireframes textuais em `docs/<feature>-design.md` quando útil.

## Modelo inicial

```md
# Feature: <nome>

## Objetivo e limites
## Rotas e entradas
## Estrutura MVVM
## Fluxos principais
## Modelos e regras
## Repositórios e integrações
## Estado da interface
## Componentes
## Segurança e privacidade
## Testes e critérios de aceite
## Migração e pendências
```

Atualizar o documento junto com a mudança de contrato/rota; registrar decisões não óbvias, não cada detalhe de implementação. Marcar explicitamente `A confirmar` quando a análise estática não permite afirmar um contrato.


